import { UserService } from "./users.service.js";
import bcrypt from "bcrypt";
import type { RoleEnum } from "../types/users.type.js";
import { AppError, NotFoundError, UserAlreadyExistsError } from "../middlewares/error.middleware.js";
import { generateToken } from "../utils/jwt.utils.js";


const userService = new UserService();

export class AuthService {
    async registerUser({ email, password, name, role }: { email: string, password: string, name: string, role: RoleEnum }) {

        const existingUser = await userService.findUserByEmail(email);

        if (existingUser)
            throw new UserAlreadyExistsError(email);

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await userService.createUser({ email, password: hashedPassword, name, role });

        return user;
    }

    async loginUser({ email, password }: { email: string, password: string }) {
        const user = await userService.findUserByEmail(email);

        if (!user)
            throw new NotFoundError("User", email);

        const isPasswordValid = await bcrypt.compare(password, user.password);

        if (!isPasswordValid)
            throw new AppError(401, "INVALID_CREDENTIALS", "Invalid credentials");

        const token = generateToken({ sub: user.id, email: user.email, role: user.role });
        return { user, token };
    }

}