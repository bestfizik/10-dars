import { Teacher } from '../entities/teacher.entity';
export declare class TeachersService {
    private repo;
    findAll(): Promise<Teacher[]>;
    findOne(id: number): Promise<Teacher | null>;
    create(data: Partial<Teacher>): Promise<Teacher>;
    update(id: number, data: Partial<Teacher>): Promise<import("typeorm").UpdateResult>;
    remove(id: number): Promise<import("typeorm").DeleteResult>;
}
