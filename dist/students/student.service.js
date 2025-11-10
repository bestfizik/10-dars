"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.StudentsService = void 0;
const common_1 = require("@nestjs/common");
const postgres_providers_1 = require("../database/postgres.providers");
const student_entity_1 = require("../entities/student.entity");
let StudentsService = class StudentsService {
    repo = postgres_providers_1.postgresDataSource.getRepository(student_entity_1.Student);
    findAll() {
        return this.repo.find({ relations: ['group'] });
    }
    findOne(id) {
        return this.repo.findOne({ where: { id }, relations: ['group'] });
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
};
exports.StudentsService = StudentsService;
exports.StudentsService = StudentsService = __decorate([
    (0, common_1.Injectable)()
], StudentsService);
//# sourceMappingURL=student.service.js.map