import { app } from "./app.js";
import { config } from "./config/configuration.js"
import "reflect-metadata"
import { AppDataSource } from "./config/data-source.js";


const port = config.port;


async function bootstrap() {
    try {
        const conn = await AppDataSource.initialize()
        console.log(`Database connected`);
        app.listen(port, () => {
            console.log(`Server is running on port ${port}`);
        });
    } catch (error) {
        console.log(`Database connection failed ${error}`);
    }
}
bootstrap()
