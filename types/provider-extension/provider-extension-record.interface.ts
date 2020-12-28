import ProviderExtensionRecordModel from '../../lib/models/provider-extension-record.model.ts';

export default interface ProviderExtensionRecord extends ProviderExtensionRecordModel {
  readonly _id: number;
  readonly providerIdentifier: string;
  readonly providerDomains: string;
  readonly domainBlacklist: string;
  readonly createdAt: Date;
  readonly updatedAt: Date;
}
