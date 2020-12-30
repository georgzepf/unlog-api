import { Application } from 'https://deno.land/x/oak/mod.ts';
import { port } from '../config/config.ts';
import Database from './database.ts';
import RootRouter from './api/routes/index.ts';

export default class Server {
  private readonly app: Application;
  private readonly database: Database;
  private readonly rootRouter: RootRouter;

  constructor() {
    this.app = new Application();
    this.database = new Database();
    this.rootRouter = new RootRouter();
  }

  private async configure(): Promise<void> {
    await this.database.linkDatabaseModels();

    this.app.use(this.rootRouter.rootRouter.routes());
    this.app.use(this.rootRouter.rootRouter.allowedMethods());
  }

  public async start(): Promise<void> {
    await this.configure();
    await this.app.listen({ port });
  }
}
