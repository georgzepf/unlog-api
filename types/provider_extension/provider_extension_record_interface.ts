import ProviderExtensionRecordModel from "../../lib/models/provider_extension_record_model.ts";

export default interface ProviderExtensionRecord extends ProviderExtensionRecordModel {
  readonly _id: number;
  readonly providerIdentifier: string;
  readonly providerDomains: string;
  domainBlacklist: string;
  readonly createdAt: Date;
  readonly updatedAt: Date;
}
