import type { Request, Response, NextFunction } from 'express'
export class AppError extends Error {
    constructor(
        public readonly statusCode: number,
        public readonly code: string,
        message: string,
    ) {
        super(message);
    }
}

export class NotFoundError extends AppError {
    constructor(resource: string, id?: string) {
        super(
            404,
            "NOT_FOUND",
            id
                ? `${resource} with id ${id} was not found`
                : `${resource} was not found`,
        );
    }
}

export class UserAlreadyExistsError extends AppError {
    constructor(email: string) {
        super(
            400,
            "USER_ALREADY_EXISTS",
            `User with email ${email} already exists`,
        );
    }
}


export function errorMiddleware(error: Error, req: Request, res: Response, next: NextFunction) {

    if (error instanceof AppError) {
        return res.status(error.statusCode).json({
            error: error.code,
            message: error.message,
        });
    }
    else {
        return res.status(500).json({
            error: "INTERNAL_ERROR",
            message: "Something went wrong",
        })
    }
}