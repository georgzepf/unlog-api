import { Application } from 'https://deno.land/x/oak/mod.ts';
import { port } from '../config/config.ts';
import RootRouter from './api/routes/index.ts';

export default class Server {
  private readonly app: Application;
  private readonly rootRouter: RootRouter;

  constructor() {
    this.app = new Application();
    this.rootRouter = new RootRouter();

    this.configure();
  }

  private configure(): void {
    this.app.use(this.rootRouter.rootRouter.routes());
    this.app.use(this.rootRouter.rootRouter.allowedMethods());
  }

  public async start(): Promise<void> {
    await this.app.listen({ port });
  }
}
