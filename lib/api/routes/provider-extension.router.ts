import { Router } from 'https://deno.land/x/oak/mod.ts';
import { providerExtensionRoutes } from '../../../config/config.ts';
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
    const { path: providerExtensionPath, subRoutes: { emailAddress } } = providerExtensionRoutes;

    this.router.get(providerExtensionPath + emailAddress?.path, this.providerExtensionController.requestEmailAddress);
  }
}
