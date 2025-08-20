import { z } from 'zod';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

const configSchema = z.object({
  // Server configuration
  nodeEnv: z.enum(['development', 'production', 'test']).default('development'),
  port: z.coerce.number().default(3000),
  logLevel: z.enum(['fatal', 'error', 'warn', 'info', 'debug', 'trace']).default('info'),

  // Database configuration
  databaseUrl: z.string().url(),

  // Redis configuration
  redisUrl: z.string().url().default('redis://localhost:6379'),

  // Transcription configuration
  defaultTranscriptionEngine: z.enum(['local', 'openai']).default('local'),
  whisperModel: z.enum(['tiny', 'base', 'small', 'medium', 'large-v2']).default('base'),
  whisperLanguage: z.string().default('auto'),

  // OpenAI configuration
  openaiApiKey: z.string().optional(),
  openaiModel: z.enum(['whisper-1', 'gpt-4o-transcribe', 'gpt-4o-mini-transcribe']).default('whisper-1'),

  // Storage configuration
  storageProvider: z.enum(['local', 's3']).default('local'),
  downloadsDir: z.string().default('./downloads'),
  uploadsDir: z.string().default('./uploads'),

  // AWS S3 configuration
  awsRegion: z.string().default('us-east-1'),
  awsAccessKeyId: z.string().optional(),
  awsSecretAccessKey: z.string().optional(),
  awsS3Bucket: z.string().optional(),

  // External tools configuration
  ytdlpPath: z.string().default('yt-dlp'),
  ffmpegPath: z.string().default('ffmpeg'),
  ffprobePath: z.string().default('ffprobe'),

  // API configuration
  apiRateLimit: z.coerce.number().default(100),
  apiRateLimitWindow: z.coerce.number().default(900000), // 15 minutes
  corsOrigin: z.string().default('*'),

  // File processing limits
  downloadTimeout: z.coerce.number().default(300000), // 5 minutes
  maxDownloadSize: z.coerce.number().default(1073741824), // 1GB
});

export type Config = z.infer<typeof configSchema>;

export function loadConfig(): Config {
  const rawConfig = {
    nodeEnv: process.env['NODE_ENV'],
    port: process.env['PORT'],
    logLevel: process.env['LOG_LEVEL'],
    databaseUrl: process.env['DATABASE_URL'],
    redisUrl: process.env['REDIS_URL'],
    defaultTranscriptionEngine: process.env['DEFAULT_TRANSCRIPTION_ENGINE'],
    whisperModel: process.env['WHISPER_MODEL'],
    whisperLanguage: process.env['WHISPER_LANGUAGE'],
    openaiApiKey: process.env['OPENAI_API_KEY'],
    openaiModel: process.env['OPENAI_MODEL'],
    storageProvider: process.env['STORAGE_PROVIDER'],
    downloadsDir: process.env['DOWNLOADS_DIR'],
    uploadsDir: process.env['UPLOADS_DIR'],
    awsRegion: process.env['AWS_REGION'],
    awsAccessKeyId: process.env['AWS_ACCESS_KEY_ID'],
    awsSecretAccessKey: process.env['AWS_SECRET_ACCESS_KEY'],
    awsS3Bucket: process.env['AWS_S3_BUCKET'],
    ytdlpPath: process.env['YTDLP_PATH'],
    ffmpegPath: process.env['FFMPEG_PATH'],
    ffprobePath: process.env['FFPROBE_PATH'],
    apiRateLimit: process.env['API_RATE_LIMIT'],
    apiRateLimitWindow: process.env['API_RATE_LIMIT_WINDOW'],
    corsOrigin: process.env['CORS_ORIGIN'],
    downloadTimeout: process.env['DOWNLOAD_TIMEOUT'],
    maxDownloadSize: process.env['MAX_DOWNLOAD_SIZE'],
  };

  try {
    return configSchema.parse(rawConfig);
  } catch (error) {
    if (error instanceof z.ZodError) {
      const errorMessage = error.errors
        .map((err) => `${err.path.join('.')}: ${err.message}`)
        .join('\n');
      throw new Error(`Configuration validation failed:\n${errorMessage}`);
    }
    throw error;
  }
}