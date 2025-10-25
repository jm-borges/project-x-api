import express, { Application, Request, Response, NextFunction } from 'express';
import cors from 'cors';
import morgan from 'morgan';
import { initDynamo } from './utils/dynamoClient';
import userRoutes from './routes/userRoutes';

const app: Application = express();

/**
 * Configures global middlewares for the Express app.
 */
const setupMiddleware = (app: Application) => {
    app.use(cors());
    app.use(express.json());
    app.use(morgan('dev'));
};

/**
 * Sets up the health check endpoint.
 * Tries to initialize DynamoDB to ensure connectivity.
 */
const setupHealthCheck = (app: Application) => {
    app.get('/health', async (_req: Request, res: Response) => {
        try {
            await initDynamo();
            res.status(200).json({ status: 'ok', service: 'project-x-api' });
        } catch (err) {
            res.status(500).json({ status: 'error', message: 'DynamoDB connection failed' });
        }
    });
};

/**
 * Registers application routes.
 */
const setupRoutes = (app: Application) => {
    app.use('/users', userRoutes);
};

/**
 * Sets up a basic error handler.
 */
const setupErrorHandler = (app: Application) => {
    app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
        console.error(err);
        res.status(500).json({ error: err.message || 'Internal server error' });
    });
};

// --- Apply setup functions ---
setupMiddleware(app);
setupHealthCheck(app);
setupRoutes(app);
setupErrorHandler(app);

export default app;
