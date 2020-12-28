export default interface DomainBlacklistEntry {
  readonly domain: string;
  readonly providerDomains: string[];
}
