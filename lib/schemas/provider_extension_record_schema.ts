import DomainBlacklistEntry from "../../types/provider_extension/domain_blacklist_entry_interface.ts";

export default interface ProviderExtensionRecordSchema {
  _id: { $oid: string; };
  providerIdentifier: string;
  providerDomains: string[];
  domainBlacklist: DomainBlacklistEntry[];
}
