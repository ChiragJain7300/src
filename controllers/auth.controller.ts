import type { Request, Response } from "express";
import { UserService } from "../services/users.service.js";
import bcrypt from "bcrypt";
import { generateToken } from "../utils/jwt.utils.js";

const userService = new UserService();

export const registerUser = async (req: Request, res: Response) => {
    const { email, password, name, role } = req.body;

}

export const loginUser = async (req: Request, res: Response) => {
    try {
        const { email, password } = req.body;

        const existingUser = await userService.findUserByEmail(email);
        if (!existingUser) {
            return res.status(401).json({ message: "Invalid credentials" });
        }

        const isPasswordValid = await bcrypt.compare(password, existingUser.password);
        if (!isPasswordValid) {
            return res.status(401).json({ message: "Invalid credentials" });
        }

        const token = generateToken({ sub: existingUser.id.toString(), email: existingUser.email, role: existingUser.role });

        return res.status(200).json({ message: "User logged in successfully", token });
    } catch (error) {
        return res.status(500).json({ message: "Failed to login user" });
    }
}