import app from './app';
import { config } from './config';
import { initDynamo } from './utils/dynamoClient';

const PORT = config.port || 3000;

/**
 * Initializes the DynamoDB connection and starts the Express server.
 */
const startServer = async () => {
    try {
        await initDynamo();

        app.listen(PORT, () => {
            console.log(`🚀 project-x-api running on port ${PORT}`);
        });
    } catch (err) {
        console.error('❌ Failed to start server:', err);
        process.exit(1);
    }
};

startServer();
