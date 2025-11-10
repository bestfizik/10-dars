import { Group } from '../entities/group.entity';
export declare class GroupsService {
    private repo;
    findAll(): Promise<Group[]>;
    findOne(id: number): Promise<Group | null>;
    create(data: Partial<Group>): Promise<Group>;
    update(id: number, data: Partial<Group>): Promise<import("typeorm").UpdateResult>;
    remove(id: number): Promise<import("typeorm").DeleteResult>;
    assignTeacher(groupId: number, teacherId: number): Promise<import("typeorm").UpdateResult>;
}
