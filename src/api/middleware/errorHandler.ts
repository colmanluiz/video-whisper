import { FastifyPluginAsync } from 'fastify';
import { ZodError } from 'zod/v4';

export const errorHandler: FastifyPluginAsync = async (fastify) => {
  fastify.setErrorHandler((error, request, reply) => {
    if (error instanceof ZodError) {
      reply.status(400).send({
        error: 'Validation Error',
        message: 'Request validation failed',
        statusCode: 400,
        timestamp: new Date().toISOString(),
      });
      return;
    }

    const statusCode = error.statusCode ?? 500;
    reply.status(statusCode).send({
      error: error.name || 'Internal Server Error',
      message: error.message || 'An unexpected error occurred',
      statusCode,
      timestamp: new Date().toISOString(),
    });
  });
};
