import { GroupsService } from './group.service';
export declare class GroupsController {
    private service;
    constructor(service: GroupsService);
    getAll(): Promise<import("../entities/group.entity").Group[]>;
    getOne(id: number): Promise<import("../entities/group.entity").Group | null>;
    create(body: any): Promise<import("../entities/group.entity").Group>;
    update(id: number, body: any): Promise<import("typeorm").UpdateResult>;
    remove(id: number): Promise<import("typeorm").DeleteResult>;
    assignTeacher(id: number, teacherId: number): Promise<import("typeorm").UpdateResult>;
}
