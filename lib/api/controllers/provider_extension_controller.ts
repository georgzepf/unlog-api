import BaseController from "./base/base_controller.ts";
import ProviderExtensionService from "../../services/provider_extension_service.ts";
import { RouterContext } from "../../../deps.ts";
import EmailAddressRequestBody from "../../../types/requests/email_address_request_body_interface.ts";
import EmailAddressRecord from "../../../types/email_address/email_address_record_interface.ts";

export default class ProviderExtensionController extends BaseController {
  private readonly providerExtensionService: ProviderExtensionService;

  constructor() {
    super();
    this.providerExtensionService = new ProviderExtensionService();
  }

  public async getEmailAddressRecord(context: RouterContext): Promise<void> {
    try {
      const requestBody: EmailAddressRequestBody = await context.request.body({ type: "json" }).value;
      const emailAddressRecord: EmailAddressRecord = await this.providerExtensionService.buildEmailAddressRecord(requestBody);
      super.send(context, 200, emailAddressRecord);
    } catch (error) {
      super.error(context, 500, error);
    }
  }
}
