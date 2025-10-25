import { jest } from '@jest/globals';
import * as userService from '../services/userService';

type UserData = { id: string; name: string; email: string; role: string };

jest.mock('../src/models/User', () => {
    return {
        UserModel: class {
            id: string;
            name: string;
            email: string;
            role: string;

            constructor({ id, name, email, role }: UserData) {
                this.id = id;
                this.name = name;
                this.email = email;
                this.role = role;
            }

            save = jest.fn(async () => this as UserData);

            static scan = jest.fn().mockReturnThis();
            static exec = jest.fn() as unknown as () => Promise<UserData[]>;
            static get = jest.fn() as unknown as (id: string) => Promise<UserData | undefined>;
            static delete = jest.fn() as unknown as (id: string) => Promise<boolean>;
        },
    };
});

const makeUserData = (overrides?: Partial<UserData>): UserData => ({
    id: '1',
    name: 'Alice',
    email: 'alice@example.com',
    role: 'user',
    ...overrides,
});

const makeMockUserWithSave = (overrides?: Partial<UserData>): UserData & { save: jest.Mock<() => Promise<UserData>> } => {
    const user = makeUserData(overrides);
    return {
        ...user,
        save: jest.fn(async () => ({ ...user, ...overrides })),
    };
};

const mockStaticMethod = <T extends (...args: any) => any>(method: any, impl: T) =>
    (method as unknown as jest.MockedFunction<T>).mockImplementation(impl);

const mockExecResolvedValue = (value: UserData[]) => {
    (UserModel.exec as jest.MockedFunction<() => Promise<UserData[]>>).mockResolvedValue(value);
};

jest.mock('uuid', () => ({
    v4: jest.fn(() => 'mocked-uuid'),
}));

import { UserModel } from '../models/User';

describe('UserService', () => {
    afterEach(() => {
        jest.clearAllMocks();
    });

    it('should create a new user', async () => {
        const user = await userService.createUser({
            name: 'John Doe',
            email: 'john@example.com',
        });

        expect(user.id).toBe('mocked-uuid');
        expect(user.name).toBe('John Doe');
        expect(user.save).toHaveBeenCalled();
    });

    it('should return all users', async () => {
        const mockUsers = [makeUserData({ id: '1', name: 'Alice' })];
        mockExecResolvedValue(mockUsers);

        const users = await userService.getAllUsers();
        expect(users).toEqual(mockUsers);
        expect(UserModel.scan).toHaveBeenCalled();
        expect(UserModel.exec).toHaveBeenCalled();
    });

    it('should get user by id', async () => {
        const mockUser = makeUserData();
        mockStaticMethod(UserModel.get, async () => mockUser);

        const user = await userService.getUserById('1');
        expect(user).toEqual(mockUser);
        expect(UserModel.get).toHaveBeenCalledWith('1');
    });

    it('should update user', async () => {
        const mockUser = makeMockUserWithSave({ name: 'Bob' });
        mockStaticMethod(UserModel.get, async () => mockUser);

        const updated = await userService.updateUser('1', { name: 'Bob' });
        expect(updated?.name).toBe('Bob');
        expect(mockUser.save).toHaveBeenCalled();
    });

    it('should delete user', async () => {
        const mockUser = makeUserData();
        mockStaticMethod(UserModel.get, async () => mockUser);
        mockStaticMethod(UserModel.delete, async () => true);

        const result = await userService.deleteUser('1');
        expect(result).toBe(true);
        expect(UserModel.delete).toHaveBeenCalledWith('1');
    });

});
