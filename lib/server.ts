import { Application } from 'https://deno.land/x/oak/mod.ts';
import { port } from '../config/config.ts';

export default class Server {
  private readonly app: Application;

  constructor() {
    this.app = new Application();

    this.configure();
  }

  private configure(): void {
    //
  }

  public async start(): Promise<void> {
    await this.app.listen({ port });
  }
}
