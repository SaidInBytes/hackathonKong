import express from 'express';

import dotenv from 'dotenv';
import cors, { CorsOptions } from 'cors';
import { logger } from '@utils';
import routes from './routes';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 9999;

// Configure CORS to allow requests from http://localhost:3000
const corsOptions: CorsOptions = {
  origin: (origin, callback) => {
    const allowedOrigins = [
      "http://localhost:3000",
      "http://localhost:8000",
    ];

    // Allow any ngrok subdomain (for dev only)
    if (origin && (allowedOrigins.includes(origin) || origin.includes('ngrok-free.app'))) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  methods: '*',
  allowedHeaders: 'Content-Type,Authorization',
};

app.use(cors(corsOptions));  // Use the CORS middleware

app.use(express.json());

app.get('/health', (_req, res) => {
  res.send('👋 The backend is running!');
});

// Subscribe to system events
// eventBus.on('status', (status: string) => {
//   logger.info(`[EVENT] Status update received: ${status}`);
//   if (status.startsWith('ERROR')) {
//     handleErrorStatus(status);  // This handles the AI response and ticket creation
//   }
// });

app.use('/', routes);

app.listen(PORT, () => {
  logger.info(`🚀 Server running at http://localhost:${PORT}`);
});
