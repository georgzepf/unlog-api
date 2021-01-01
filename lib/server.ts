import { Application } from '../deps.ts';
import RootRouter from './api/routes/index.ts';
import { port } from '../config/config.ts';

export default class Server {
  protected readonly app: Application;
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

  public async start(signal: AbortSignal): Promise<void> {
    await this.app.listen({ port, signal });
  }
}
