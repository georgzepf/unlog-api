export default interface DomainBlacklistEntry {
  readonly domain: string;
  providerDomains: string[];
}
