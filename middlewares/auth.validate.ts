import type { NextFunction, Request, Response } from "express";
import z from "zod";
export const RegisterUserSchema = z.object({
    email: z.email("Invalid email address"), // Note: Use z.string().email() if on Zod v3
    password: z.string().min(6, "Password must be at least 6 characters long"),
    name: z.string().min(3, "Name must be at least 3 characters long"),
    role: z.enum(["USER", "ADMIN"]),
});

export const LoginUserSchema = z.object({
    email: z.email("Invalid email address"),
    password: z.string().min(6, "Password must be at least 6 characters long"),
});
export const validateRequest = (schema: z.ZodType) => {
    return async (req: Request, res: Response, next: NextFunction) => {

        const result = await schema.safeParseAsync(req.body);

        if (!result.success) {
            return res.status(400).json({
                message: "Validation failed",
                errors: result.error.issues,
            });
        }
        req.body = result.data;
        next();
    }
}