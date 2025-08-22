import { z } from 'zod/v4';

// Base schemas
export const TranscriptionEngineSchema = z.enum(['local', 'openai']);
export const TranscriptionStatusSchema = z.enum(['queued', 'processing', 'completed', 'failed']);

// Request schemas
export const CreateTranscriptionRequestSchema = z.object({
  youtubeUrl: z.string().url('Must be a valid URL'),
  engine: TranscriptionEngineSchema.optional().default('local'),
  options: z
    .object({
      language: z.string().optional(),
      model: z.enum(['tiny', 'base', 'small', 'medium', 'large-v2']).optional(),
      s3Upload: z.boolean().optional().default(false),
    })
    .optional(),
});

// Response schemas
export const TranscriptionJobSchema = z.object({
  id: z.string().uuid(),
  status: TranscriptionStatusSchema,
  engine: TranscriptionEngineSchema,
  sourceUrl: z.string().url(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
  outputs: z
    .object({
      textUrl: z.string().url().optional(),
      srtUrl: z.string().url().optional(),
      vttUrl: z.string().url().optional(),
      jsonUrl: z.string().url().optional(),
    })
    .optional(),
  error: z.string().optional(),
});

export const TranscriptionListSchema = z.object({
  transcriptions: z.array(TranscriptionJobSchema),
  total: z.number(),
  page: z.number(),
  limit: z.number(),
});

// Error schemas
export const ErrorResponseSchema = z.object({
  error: z.string(),
  message: z.string(),
  statusCode: z.number(),
  timestamp: z.string().datetime(),
});

// Health check schemas
export const HealthResponseSchema = z.object({
  status: z.string(),
  timestamp: z.string(),
  version: z.string(),
});

export const ReadyResponseSchema = z.object({
  status: z.string(),
  timestamp: z.string(),
});

// Export types
export type CreateTranscriptionRequest = z.infer<typeof CreateTranscriptionRequestSchema>;
export type TranscriptionJob = z.infer<typeof TranscriptionJobSchema>;
export type TranscriptionList = z.infer<typeof TranscriptionListSchema>;
export type ErrorResponse = z.infer<typeof ErrorResponseSchema>;
export type HealthResponse = z.infer<typeof HealthResponseSchema>;
export type ReadyResponse = z.infer<typeof ReadyResponseSchema>;
