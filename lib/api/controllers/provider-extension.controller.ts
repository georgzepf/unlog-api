import BaseController from './base/base.controller.ts';
import { RouterContext } from 'https://deno.land/x/oak/mod.ts';
import ProviderExtensionService from '../../services/provider-extension.service.ts';
import EmailAddressRequestBody from '../../../types/requests/email-address-request-body.interface.ts';
import EmailAddressRecord from '../../../types/email-address/email-address-record.interface.ts';

export default class ProviderExtensionController extends BaseController {
  private readonly providerExtensionService: ProviderExtensionService;

  constructor() {
    super();
    this.providerExtensionService = new ProviderExtensionService();
  }

  public async getEmailAddressRecord(context: RouterContext): Promise<void> {
    try {
      const requestBody: EmailAddressRequestBody = await context.request.body({ type: 'json' }).value;
      const emailAddressRecord: EmailAddressRecord = await this.providerExtensionService.buildEmailAddressRecord(requestBody);
      super.send(context, 200, emailAddressRecord);
    } catch (error) {
      super.error(context, 500, error);
    }
  }
}
