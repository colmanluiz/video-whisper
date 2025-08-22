import Fastify, { type FastifyInstance } from 'fastify';
import helmet from '@fastify/helmet';
import cors from '@fastify/cors';
import rateLimit from '@fastify/rate-limit';
import swagger from '@fastify/swagger';
import swaggerUi from '@fastify/swagger-ui';

import {
  jsonSchemaTransform,
  serializerCompiler,
  validatorCompiler,
  type ZodTypeProvider,
} from 'fastify-type-provider-zod';

import { type Config } from './config.js';
import { HealthResponseSchema, ReadyResponseSchema } from './types/schema.js';
import transcriptionRoutes from '@/api/routes/transcription.js';
import { errorHandler } from '@/api/middleware/errorHandler.js';

export async function createServer(config: Config): Promise<FastifyInstance> {
  const server = Fastify({
    logger: true,
    trustProxy: true,
  }).withTypeProvider<ZodTypeProvider>();

  // Set up Zod validation
  server.setValidatorCompiler(validatorCompiler);
  server.setSerializerCompiler(serializerCompiler);

  // Register error handler
  await server.register(errorHandler);

  // Security middleware
  await server.register(helmet, {
    contentSecurityPolicy: false,
  });

  // CORS configuration
  await server.register(cors, {
    origin: config.corsOrigin === '*' ? true : config.corsOrigin,
    credentials: true,
  });

  // Rate limiting
  await server.register(rateLimit, {
    max: config.apiRateLimit,
    timeWindow: config.apiRateLimitWindow,
  });

  // API documentation
  await server.register(swagger, {
    openapi: {
      info: {
        title: 'Video Whisper API',
        description: 'YouTube to transcript pipeline API',
        version: '1.0.0',
      },
      servers: [
        {
          url: `http://localhost:${config.port}`,
          description: 'Development server',
        },
      ],
      tags: [
        { name: 'Health', description: 'Health check endpoints' },
        { name: 'Transcriptions', description: 'Video transcription endpoints' },
      ],
    },
    transform: jsonSchemaTransform,
  });

  await server.register(swaggerUi, {
    routePrefix: '/docs',
    uiConfig: {
      docExpansion: 'list',
      deepLinking: false,
    },
  });

  // Health check endpoint
  server.get(
    '/health',
    {
      schema: {
        tags: ['Health'],
        summary: 'Health check',
        response: {
          200: HealthResponseSchema,
        },
      },
    },
    async () => {
      return {
        status: 'healthy',
        timestamp: new Date().toISOString(),
        version: '1.0.0',
      };
    }
  );

  // Ready check endpoint (for Kubernetes)
  server.get(
    '/ready',
    {
      schema: {
        tags: ['Health'],
        summary: 'Readiness check',
        response: {
          200: ReadyResponseSchema,
        },
      },
    },
    async () => {
      return {
        status: 'ready',
        timestamp: new Date().toISOString(),
      };
    }
  );

  // Default route
  server.get('/', async () => {
    return {
      name: 'Video Whisper API',
      version: '1.0.0',
      description: 'YouTube to transcript pipeline',
      docs: '/docs',
      health: '/health',
    };
  });

  await server.register(transcriptionRoutes, { prefix: '/transcriptions' });

  return server;
}
