import { Request, Response } from 'express';
import * as userService from '../services/userService';

/**
 * Creates a new user.
 * Expects user data in the request body.
 * Returns the created user object with status 201 on success.
 */
export const createUser = async (req: Request, res: Response) => {
    try {
        const user = await userService.createUser(req.body);
        res.status(201).json(user);
    } catch (err: any) {
        console.error(err);
        res.status(500).json({ error: err.message || 'Failed to create user' });
    }
};

/**
 * Retrieves all users.
 * Returns a list of users with status 200 on success.
 */
export const getAllUsers = async (_req: Request, res: Response) => {
    try {
        const users = await userService.getAllUsers();
        res.status(200).json(users);
    } catch (err: any) {
        console.error(err);
        res.status(500).json({ error: err.message || 'Failed to fetch users' });
    }
};

/**
 * Retrieves a user by their ID.
 * Expects the user ID in the request parameters.
 * Returns the user object with status 200 if found, or 404 if not found.
 */
export const getUserById = async (req: Request, res: Response) => {
    try {
        const user = await userService.getUserById(req.params.id);
        if (!user) return res.status(404).json({ error: 'User not found' });
        res.status(200).json(user);
    } catch (err: any) {
        console.error(err);
        res.status(500).json({ error: err.message || 'Failed to fetch user' });
    }
};

/**
 * Updates a user by their ID.
 * Expects the user ID in the request parameters and updated data in the request body.
 * Returns the updated user object with status 200 if found, or 404 if not found.
 */
export const updateUser = async (req: Request, res: Response) => {
    try {
        const updatedUser = await userService.updateUser(req.params.id, req.body);
        if (!updatedUser) return res.status(404).json({ error: 'User not found' });
        res.status(200).json(updatedUser);
    } catch (err: any) {
        console.error(err);
        res.status(500).json({ error: err.message || 'Failed to update user' });
    }
};

/**
 * Deletes a user by their ID.
 * Expects the user ID in the request parameters.
 * Returns a success message with status 200 if deleted, or 404 if the user was not found.
 */
export const deleteUser = async (req: Request, res: Response) => {
    try {
        const deleted = await userService.deleteUser(req.params.id);
        if (!deleted) return res.status(404).json({ error: 'User not found' });
        res.status(200).json({ message: 'User deleted successfully' });
    } catch (err: any) {
        console.error(err);
        res.status(500).json({ error: err.message || 'Failed to delete user' });
    }
};
