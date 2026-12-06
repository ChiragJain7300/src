export const Roles = {
    USER: "USER",
    ADMIN: "ADMIN",
} as const;

export type RoleEnum = (typeof Roles)[keyof typeof Roles];