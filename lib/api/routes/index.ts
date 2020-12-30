import { Router } from 'https://deno.land/x/oak/mod.ts';
import ProviderExtensionRouter from './provider-extension.router.ts';

export default class RootRouter {
  private readonly router: Router;
  private readonly providerExtensionRouter: ProviderExtensionRouter;

  constructor() {
    this.router = new Router();
    this.providerExtensionRouter = new ProviderExtensionRouter(this.router);
  }

  public get rootRouter(): Router {
    return this.router;
  }
}
