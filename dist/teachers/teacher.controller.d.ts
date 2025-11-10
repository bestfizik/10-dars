import { TeachersService } from './teacher.service';
export declare class TeachersController {
    private service;
    constructor(service: TeachersService);
    getAll(): Promise<import("../entities/teacher.entity").Teacher[]>;
    getOne(id: number): Promise<import("../entities/teacher.entity").Teacher | null>;
    create(body: any): Promise<import("../entities/teacher.entity").Teacher>;
    update(id: number, body: any): Promise<import("typeorm").UpdateResult>;
    remove(id: number): Promise<import("typeorm").DeleteResult>;
}
