import { User } from '../entities/user.entity';
export declare class UsersService {
    private repo;
    findAll(): Promise<User[]>;
    findOne(id: number): Promise<User | null>;
    create(data: Partial<User>): Promise<User>;
    update(id: number, data: Partial<User>): Promise<import("typeorm").UpdateResult>;
    remove(id: number): Promise<import("typeorm").DeleteResult>;
    findByEmail(email: string): Promise<User | null>;
}
