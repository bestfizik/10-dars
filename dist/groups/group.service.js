"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.GroupsService = void 0;
const common_1 = require("@nestjs/common");
const postgres_providers_1 = require("../database/postgres.providers");
const group_entity_1 = require("../entities/group.entity");
let GroupsService = class GroupsService {
    repo = postgres_providers_1.postgresDataSource.getRepository(group_entity_1.Group);
    findAll() {
        return this.repo.find({ relations: ['teacher', 'students'] });
    }
    findOne(id) {
        return this.repo.findOne({ where: { id }, relations: ['teacher', 'students'] });
    }
    create(data) {
        return this.repo.save(this.repo.create(data));
    }
    update(id, data) {
        return this.repo.update(id, data);
    }
    remove(id) {
        return this.repo.delete(id);
    }
    assignTeacher(groupId, teacherId) {
        return this.repo.update(groupId, { teacher: { id: teacherId } });
    }
};
exports.GroupsService = GroupsService;
exports.GroupsService = GroupsService = __decorate([
    (0, common_1.Injectable)()
], GroupsService);
//# sourceMappingURL=group.service.js.map