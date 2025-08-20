import { createServer } from './core/server.js';
import { createLogger } from './core/logger.js';
import { loadConfig } from './core/config.js';

const logger = createLogger();

async function startServer(): Promise<void> {
  try {
    const config = loadConfig();
    const server = await createServer(config);
    
    await server.listen({ 
      port: config.port, 
      host: '0.0.0.0' 
    });
    
    logger.info(`🚀 Video-Whisper server started on port ${config.port}`);
  } catch (error: unknown) {
    logger.error({ error }, 'Failed to start server');
    process.exit(1);
  }
}

// Graceful shutdown
process.on('SIGTERM', () => {
  logger.info('SIGTERM received, shutting down gracefully');
  process.exit(0);
});

process.on('SIGINT', () => {
  logger.info('SIGINT received, shutting down gracefully');
  process.exit(0);
});

startServer().catch((error: unknown) => {
  logger.error({ error }, 'Unhandled error');
  process.exit(1);
});