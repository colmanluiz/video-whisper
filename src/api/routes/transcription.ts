import {
  CreateTranscriptionRequestSchema,
  ErrorResponseSchema,
  TranscriptionJobSchema,
  TranscriptionListSchema,
  TranscriptionStatusSchema,
} from '@/core/types/schema.js';
import { FastifyPluginAsync } from 'fastify';
import { ZodTypeProvider } from 'fastify-type-provider-zod';
import { z } from 'zod/v4';
import { randomUUID } from 'crypto';

const transcriptionRoutes: FastifyPluginAsync = async (fastify) => {
  const server = fastify.withTypeProvider<ZodTypeProvider>();

  // POST /transcriptions - Create new transcription
  server.post(
    '/',
    {
      schema: {
        tags: ['Transcriptions'],
        summary: 'Create new transcription job',
        body: CreateTranscriptionRequestSchema,
        response: {
          201: TranscriptionJobSchema,
          400: ErrorResponseSchema,
          500: ErrorResponseSchema,
        },
      },
    },
    async (request, reply) => {
      const { youtubeUrl, engine, options } = request.body;

      // TODO: Implement transcription job creation
      const job = {
        id: randomUUID(),
        status: 'queued' as const,
        engine: engine ?? 'local',
        sourceUrl: youtubeUrl,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      reply.status(201);
      return job;
    }
  );

  // GET /transcriptions/:id - Get transcription status
  server.get(
    '/:id',
    {
      schema: {
        tags: ['Transcriptions'],
        summary: 'Get transcription job status',
        params: z.object({
          id: z.string().uuid('Must be a valid UUID'),
        }),
        response: {
          200: TranscriptionJobSchema,
          404: ErrorResponseSchema,
          500: ErrorResponseSchema,
        },
      },
    },
    async (request, reply) => {
      const { id } = request.params;

      // TODO: Implement job lookup
      throw new Error('Not implemented yet');
    }
  );

  // GET /transcriptions - List transcriptions
  server.get(
    '/',
    {
      schema: {
        tags: ['Transcriptions'],
        summary: 'List transcription jobs',
        querystring: z.object({
          page: z.coerce.number().min(1).default(1),
          limit: z.coerce.number().min(1).max(100).default(10),
          // status: TranscriptionStatusSchema.optional(),
        }),
        response: {
          200: TranscriptionListSchema,
          500: ErrorResponseSchema,
        },
      },
    },
    async (request, reply) => {
      const { page, limit } = request.query;

      // TODO: Implement job listing
      return {
        transcriptions: [],
        total: 0,
        page,
        limit,
      };
    }
  );
};

export default transcriptionRoutes;
