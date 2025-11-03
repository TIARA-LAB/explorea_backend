import app from './app.js';
import { config } from './config/index.js';
import { logInfo, logError } from './utils/logger.js';

// Start the server
const startServer = async () => {
  try {
    const server = app.listen(config.port, () => {
      logInfo(`Server running on port ${config.port} in ${config.nodeEnv} mode`);
    });

    // Graceful shutdown
    process.on('SIGTERM', () => {
      logInfo('SIGTERM received, shutting down gracefully');
      server.close(() => {
        logInfo('Process terminated');
        process.exit(0);
      });
    });

    process.on('SIGINT', () => {
      logInfo('SIGINT received, shutting down gracefully');
      server.close(() => {
        logInfo('Process terminated');
        process.exit(0);
      });
    });
  } catch (error) {
    logError('Failed to start server:', error);
    process.exit(1);
  }
};

startServer();
