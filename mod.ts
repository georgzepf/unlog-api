import Database from "./lib/database.ts";
import Server from "./lib/server.ts";

const database: Database = new Database();
await database.connect();
database.configureDatabaseModels();

const server: Server = new Server();
await server.start();
