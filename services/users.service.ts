import AppDataSource from "../config/data-source.js";
import { Users } from "../models/users.model.js";
import type { RoleEnum } from "../types/users.type.js";

export class UserService {
    private get userRepo() {
        return AppDataSource.getRepository(Users);
    }

    async createUser({ email, password, name, role }: { email: string, password: string, name: string, role: RoleEnum }) {
        try {
            return await this.userRepo.save({ email, password, name, role });
        } catch (error) {
            throw error;
        }
    }


    async findUserByEmail(email: string): Promise<Users | null> {
        try {
            return await this.userRepo.findOne({ where: { email } });
        } catch (error) {
            throw error;
        }
    }
}