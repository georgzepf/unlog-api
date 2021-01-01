import Server from '../../lib/server.ts';
import { Application } from '../../deps.ts';

export default class TestingServer extends Server {
  private readonly abortController: AbortController;

  constructor() {
    super();
    this.abortController = new AbortController();
  }

  public get server(): Application {
    return this.app;
  }

  public async start(): Promise<void> {
    const { signal }: { signal: AbortSignal; } = this.abortController;
    await super.start(signal);
  }

  public abort(): void {
    this.abortController.abort();
  }
}
