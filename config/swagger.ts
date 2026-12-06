import path from "node:path";
import { fileURLToPath } from "node:url";
import swaggerJsdoc from "swagger-jsdoc";
import type { Options } from "swagger-jsdoc";
import { config } from "./configuration.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const swaggerOptions: Options = {
    definition: {
        openapi: "3.0.0",
        info: {
            title: "Ticket System API",
            version: "1.0.0",
            description: "API documentation for the Ticket System backend service",
        },
        servers: [
            {
                url: "/api/v1",
                description: "Current server (v1)",
            },
            {
                url: `http://localhost:${config.port}/api/v1`,
                description: "Local development server (v1)",
            },
        ],
        tags: [
            {
                name: "Health",
                description: "Service and database health checks",
            },
            {
                name: "Auth",
                description: "User registration and authentication",
            },
        ],
        components: {
            securitySchemes: {
                bearerAuth: {
                    type: "http",
                    scheme: "bearer",
                    bearerFormat: "JWT",
                    description: "Enter your JWT token",
                },
            },
            schemas: {
                RegisterRequest: {
                    type: "object",
                    required: ["email", "password", "name", "role"],
                    properties: {
                        email: {
                            type: "string",
                            format: "email",
                            example: "user@example.com",
                        },
                        password: {
                            type: "string",
                            minLength: 6,
                            example: "secret123",
                        },
                        name: {
                            type: "string",
                            minLength: 3,
                            example: "Jane Doe",
                        },
                        role: {
                            type: "string",
                            enum: ["USER", "ADMIN"],
                            default: "USER",
                            example: "USER",
                        },
                    },
                },
                LoginRequest: {
                    type: "object",
                    required: ["email", "password"],
                    properties: {
                        email: {
                            type: "string",
                            format: "email",
                            example: "user@example.com",
                        },
                        password: {
                            type: "string",
                            minLength: 6,
                            example: "secret123",
                        },
                    },
                },
                LoginResponse: {
                    type: "object",
                    properties: {
                        message: {
                            type: "string",
                            example: "User logged in successfully",
                        },
                        token: {
                            type: "string",
                            example: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
                        },
                    },
                },
                UserResponse: {
                    type: "object",
                    properties: {
                        id: {
                            type: "string",
                            format: "uuid",
                        },
                        email: {
                            type: "string",
                            format: "email",
                        },
                        name: {
                            type: "string",
                            nullable: true,
                        },
                        role: {
                            type: "string",
                            enum: ["USER", "ADMIN"],
                        },
                    },
                },
                HealthResponse: {
                    type: "object",
                    properties: {
                        message: {
                            type: "string",
                            example: "Ticket System API is running",
                        },
                        time: {
                            type: "string",
                            format: "date-time",
                        },
                    },
                },
                ValidationErrorResponse: {
                    type: "object",
                    properties: {
                        message: {
                            type: "string",
                            example: "Validation failed",
                        },
                        errors: {
                            type: "array",
                            items: {
                                type: "object",
                            },
                        },
                    },
                },
                ErrorResponse: {
                    type: "object",
                    properties: {
                        message: {
                            type: "string",
                            example: "Invalid credentials",
                        },
                    },
                },
            },
        },
    },
    apis: [
        path.resolve(__dirname, "../routes/*.ts"),
        path.resolve(__dirname, "../routes/*.js"),
    ],
};

export const swaggerSpec = swaggerJsdoc(swaggerOptions);
