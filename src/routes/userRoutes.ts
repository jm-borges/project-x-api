import { Router } from 'express';
import * as userController from '../controllers/userController';

const router = Router();

/**
 * POST /users
 * Create a new user.
 * Expects a JSON body with { name, email, role? }.
 */
router.post('/', userController.createUser);

/**
 * GET /users
 * Retrieve a list of all users.
 */
router.get('/', userController.getAllUsers);

/**
 * GET /users/:id
 * Retrieve a single user by ID.
 */
router.get('/:id', userController.getUserById);

/**
 * PUT /users/:id
 * Update an existing user by ID.
 * Expects a JSON body with fields to update.
 */
router.put('/:id', userController.updateUser);

/**
 * DELETE /users/:id
 * Delete a user by ID.
 */
router.delete('/:id', userController.deleteUser);

export default router;
