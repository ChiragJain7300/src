import dotenv from 'dotenv';

// Load .env file into process.env
dotenv.config();

interface Config {
    env: string;
    port: number;
    db: {
        db_host: string;
        db_port: number;
        db_username: string;
        db_password: string;
        db_database: string
    };
    jwt: {
        secret: string;
        expiresIn: string;
    };
}

// Helper to ensure critical variables exist at startup
function getEnvVar(key: string, fallback?: string): string {
    const value = process.env[key] || fallback;
    if (!value) {
        throw new Error(`Missing required environment variable: ${key}`);
    }
    return value;
}

export const config: Config = {
    env: getEnvVar('NODE_ENV', 'development'),
    port: parseInt(getEnvVar('PORT', '3000'), 10),
    db: {
        db_host: getEnvVar('DB_HOST'),
        db_port: parseInt(getEnvVar('DB_PORT', '5432'), 10),
        db_username: getEnvVar('DB_USERNAME'),
        db_password: getEnvVar('DB_PASSWORD'),
        db_database: getEnvVar('DB_DATABASE')
    },
    jwt: {
        secret: getEnvVar('JWT_SECRET'),
        expiresIn: '1d', // Non-sensitive defaults can live directly in code
    },
};
