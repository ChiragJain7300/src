import jwt from "jsonwebtoken";
import { config } from "../config/configuration.js";

export interface TokenPayload {
    sub: string;
    role: string;
    email: string;
}

export const generateToken = (payload: TokenPayload): string => {
    const secret = config.jwt.secret as string;
    return jwt.sign(payload, secret, { expiresIn: "1h", algorithm: "HS256" });
}

export const verifyToken = (token: string) => {
    return jwt.verify(token, config.jwt.secret);
}