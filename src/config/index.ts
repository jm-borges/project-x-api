import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve(__dirname, '../../.env') });

/**
 * Application configuration object.
 * 
 * Properties:
 *  - env: Node environment ('development', 'production', etc.)
 *  - port: Port on which the server runs
 *  - aws: AWS credentials and region
 *      - region: AWS region
 *      - accessKeyId: AWS access key ID
 *      - secretAccessKey: AWS secret access key
 *  - dynamoDB: DynamoDB configuration
 *      - tablePrefix: Prefix for DynamoDB tables
 *      - localEndpoint: Local DynamoDB endpoint for development
 *  - jwtSecret: Secret key used for signing JWT tokens
 */
export const config = {
    env: process.env.NODE_ENV || 'local',
    port: process.env.PORT || 3000,
    aws: {
        region: process.env.AWS_REGION || 'us-east-1',
        accessKeyId: process.env.AWS_ACCESS_KEY_ID || '',
        secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY || '',
    },
    dynamoDB: {
        tablePrefix: process.env.DYNAMODB_TABLE_PREFIX || 'projectx_',
        localEndpoint: process.env.DYNAMO_LOCAL_ENDPOINT || 'http://localhost:8000',
    },
    jwtSecret: process.env.JWT_SECRET || 'supersecret',
};
