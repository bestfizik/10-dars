import { StudentsService } from './student.service';
export declare class StudentsController {
    private service;
    constructor(service: StudentsService);
    getAll(): Promise<import("../entities/student.entity").Student[]>;
    getOne(id: number): Promise<import("../entities/student.entity").Student | null>;
    create(body: any): Promise<import("../entities/student.entity").Student>;
    update(id: number, body: any): Promise<import("typeorm").UpdateResult>;
    remove(id: number): Promise<import("typeorm").DeleteResult>;
}
