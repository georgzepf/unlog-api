export default interface EmailAddressRequestBody {
  readonly data: {
    readonly currentDomain: string;
    readonly failedProviderDomains: string[];
  };
}
