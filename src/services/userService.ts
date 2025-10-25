import { UserModel } from '../models/User';
import { v4 as uuidv4 } from 'uuid';

/**
 * Retrieves all users from the database.
 * @returns An array of user instances.
 */
export const getAllUsers = async () => {
    return UserModel.scan().exec();
};

/**
 * Retrieves a user by their ID.
 * @param id - The ID of the user to retrieve.
 * @returns The user instance if found, or undefined if not found.
 */
export const getUserById = async (id: string) => {
    return UserModel.get(id);
};

/**
 * Creates a new user.
 * @param data - Object containing the user's name, email, and optional role.
 * @returns The created user instance.
 */
export const createUser = async (
    data: { name: string; email: string; role?: 'admin' | 'user' }
): Promise<InstanceType<typeof UserModel>> => {
    const user = new UserModel({
        id: uuidv4(),
        name: data.name,
        email: data.email,
        role: data.role || 'user',
    });
    return user.save();
};

/**
 * Updates an existing user by ID.
 * @param id - The ID of the user to update.
 * @param data - Partial object containing fields to update.
 * @returns The updated user instance, or null if the user was not found.
 */
export const updateUser = async (
    id: string,
    data: Partial<{ name: string; email: string; role: 'admin' | 'user' }>
): Promise<InstanceType<typeof UserModel> | null> => {
    const user = (await UserModel.get(id)) as InstanceType<typeof UserModel> | undefined;
    if (!user) return null;

    Object.assign(user, data);
    return user.save();
};

/**
 * Deletes a user by their ID.
 * @param id - The ID of the user to delete.
 * @returns True if the user was successfully deleted, or null if not found.
 */
export const deleteUser = async (id: string) => {
    const user = await UserModel.get(id);
    if (!user) return null;

    await UserModel.delete(id);
    return true;
};
