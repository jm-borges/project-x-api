import dynamoose from 'dynamoose';
import { config } from '../config';

let initialized = false;

/**
 * Initializes Dynamoose based on the current environment.
 * Must be called before using `getDynamoose`.
 */
export const initDynamo = async (): Promise<void> => {
    if (initialized) return;

    if (isLocalEnv()) {
        initLocalDynamo();
    } else {
        initAwsDynamo();
    }

    initialized = true;
    console.log(`✅ DynamoDB initialized [mode=${isLocalEnv() ? 'local' : 'aws'}]`);
};

/**
 * Returns the Dynamoose instance.
 * Throws an error if `initDynamo` has not been called.
 */
export const getDynamoose = (): typeof dynamoose => {
    if (!initialized) {
        throw new Error('Dynamoose not initialized. Call initDynamo() first.');
    }
    return dynamoose;
};

/**
 * Checks if the current environment is local or development.
 */
const isLocalEnv = (): boolean => {
    return config.env === 'local' || config.env === 'development';
};

/**
 * Configures Dynamoose to use a local DynamoDB endpoint.
 */
const initLocalDynamo = (): void => {
    const localEndpoint = config.dynamoDB.localEndpoint;
    dynamoose.aws.ddb.local(localEndpoint);
};

/**
 * Configures Dynamoose to use AWS DynamoDB with credentials from config.
 */
const initAwsDynamo = (): void => {
    const ddb = new dynamoose.aws.ddb.DynamoDB({
        region: config.aws.region,
        credentials: {
            accessKeyId: config.aws.accessKeyId,
            secretAccessKey: config.aws.secretAccessKey,
        },
    });
    dynamoose.aws.ddb.set(ddb);
};
