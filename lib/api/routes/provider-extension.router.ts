import { Router, RouterContext } from 'https://deno.land/x/oak/mod.ts';
import { Routes } from '../../../types/routes.interface.ts';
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
    const { path: providerExtensionPath, subRoutes: { EMAIL_ADDRESS: emailAddress } }: Routes = providerExtensionRoutes;

    this.router.get(providerExtensionPath + emailAddress?.path, async (context: RouterContext): Promise<void> => {
      await this.providerExtensionController.getEmailAddressRecord(context);
    });
  }
}
