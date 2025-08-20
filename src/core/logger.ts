import pino from 'pino';
import { loadConfig } from './config.js';

export function createLogger(): pino.Logger {
  const config = loadConfig();

  const isDevelopment = config.nodeEnv === 'development';

  const loggerOptions: pino.LoggerOptions = {
    level: config.logLevel,
    formatters: {
      level: (label) => {
        return { level: label };
      },
    },
    timestamp: pino.stdTimeFunctions.isoTime,
    redact: {
      paths: [
        'req.headers.authorization',
        'req.headers["x-api-key"]',
        'password',
        'secret',
        'token',
        'key',
        'openaiApiKey',
        'awsAccessKeyId',
        'awsSecretAccessKey',
      ],
      censor: '[REDACTED]',
    },
  };

  if (isDevelopment) {
    loggerOptions.transport = {
      target: 'pino-pretty',
      options: {
        colorize: true,
        translateTime: 'SYS:standard',
        ignore: 'pid,hostname',
      },
    };
  }

  return pino(loggerOptions);
}