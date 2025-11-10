import { UsersService } from './user.service';
export declare class UsersController {
    private service;
    constructor(service: UsersService);
    getAll(): Promise<import("../entities/user.entity").User[]>;
    getOne(id: number): Promise<import("../entities/user.entity").User | null>;
    create(body: any): Promise<import("../entities/user.entity").User>;
    update(id: number, body: any): Promise<import("typeorm").UpdateResult>;
    remove(id: number): Promise<import("typeorm").DeleteResult>;
}
