import { Student } from '../entities/student.entity';
export declare class StudentsService {
    private repo;
    findAll(): Promise<Student[]>;
    findOne(id: number): Promise<Student | null>;
    create(data: Partial<Student>): Promise<Student>;
    update(id: number, data: Partial<Student>): Promise<import("typeorm").UpdateResult>;
    remove(id: number): Promise<import("typeorm").DeleteResult>;
}
