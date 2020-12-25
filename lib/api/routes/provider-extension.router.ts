import { Router } from 'https://deno.land/x/oak/mod.ts';
import { routes } from '../../../config/config.ts';
import ProviderExtensionController from '../controllers/provider-extension.controller.ts';

export default class ProviderExtensionRouter {
  private readonly router: Router;
  private readonly providerExtensionController: ProviderExtensionController;

  constructor(router: Router) {
    this.router = router;
    this.providerExtensionController = new ProviderExtensionController();

    this.configure();
  }

  private configure(): void {
    const { prefix, subRoutes } = routes.providerExtension;

    this.router.get((prefix as string) + (subRoutes?.emailAddress.get as string), this.providerExtensionController.requestEmailAddress);
  }
}
