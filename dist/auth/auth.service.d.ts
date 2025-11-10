import { UsersService } from '../users/user.service';
export declare class AuthService {
    private usersService;
    constructor(usersService: UsersService);
    register(userData: any): Promise<import("../entities/user.entity").User>;
    login(email: string, password: string): Promise<{
        id: number;
        name: string;
        email: string;
    } | null>;
}
