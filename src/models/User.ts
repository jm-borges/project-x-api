import { getDynamoose } from '../utils/dynamoClient';
import { config } from '../config';

const dynamoose = getDynamoose();

/**
 * User schema for DynamoDB using Dynamoose.
 * 
 * Fields:
 *  - id: string, primary key (hash key)
 *  - name: string, required
 *  - email: string, required, global secondary index
 *  - role: string, enum ['admin', 'user'], default 'user'
 * 
 * Options:
 *  - timestamps: automatically add createdAt and updatedAt
 */
const userSchema = new dynamoose.Schema(
    {
        id: {
            type: String,
            hashKey: true,
        },
        name: {
            type: String,
            required: true,
        },
        email: {
            type: String,
            required: true,
            index: {
                name: 'email-index',
                type: 'global',
                rangeKey: 'id',
                project: true,
            },
        },
        role: {
            type: String,
            enum: ['admin', 'user'],
            default: 'user',
        },
    },
    {
        timestamps: true,
    }
);

/**
 * Dynamoose model for User.
 * Uses the table name based on the configured prefix.
 */
export const UserModel = dynamoose.model(
    `${config.dynamoDB.tablePrefix}users`,
    userSchema,
    { create: true, waitForActive: false }
);
