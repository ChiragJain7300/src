import { DataSource } from "typeorm";
import { config } from "./configuration.js";
import { Users } from "../models/users.model.js";
export const AppDataSource = new DataSource({
    type: "postgres",
    host: config.db.db_host,
    port: config.db.db_port,
    username: config.db.db_username,
    password: config.db.db_password,
    database: config.db.db_database,
    synchronize: true,
    logging: false,
    entities: [Users],
    subscribers: [],
    migrations: [],
})

export const checkHealth = async () => {
    return await AppDataSource.query('SELECT NOW()')
}

export default AppDataSource;