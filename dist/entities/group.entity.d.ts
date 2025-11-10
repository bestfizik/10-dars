import { Teacher } from '../entities/teacher.entity';
import { Student } from '../entities/student.entity';
export declare class Group {
    id: number;
    name: string;
    teacher: Teacher;
    students: Student[];
}
