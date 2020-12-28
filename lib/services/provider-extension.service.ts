import ProviderDomainRecord from '../../types/provider-extension/provider-domain-record.interface.ts';
import EmailAddressRequestBody from '../../types/requests/email-address-request-body.interface.ts';
import EmailAddressRecord from '../../types/email-address/email-address-record.interface.ts';
import EmailAddress from '../../types/email-address/email-address.interface.ts';
import ProviderExtensionRepository from '../repositories/provider-extension.repository.ts';
import ProviderExtensionRecord from '../../types/provider-extension/provider-extension-record.interface.ts';
import DomainBlacklistEntry from '../../types/provider-extension/domain-blacklist-entry.interface.ts';

export default class ProviderExtensionService {
  private providerDomainRecord?: ProviderDomainRecord;
  private excludedProviderExtensionRecordIndices: number[];

  constructor() {
    this.excludedProviderExtensionRecordIndices = [];
  }

  public async buildEmailAddressRecord(emailAddressRequestBody: EmailAddressRequestBody): Promise<EmailAddressRecord> {
    const { data: { currentDomain, failedProviderDomains } }: EmailAddressRequestBody = emailAddressRequestBody;
    await this.selectProviderDomain(currentDomain, failedProviderDomains);
    const emailAddressIdentifier: string = ProviderExtensionService.generateEmailAddressIdentifier();
    const emailAddress: EmailAddress = {
      identifier: emailAddressIdentifier,
      providerDomain: this.providerDomainRecord!.providerDomain
    };
    return { providerIdentifier: this.providerDomainRecord!.providerIdentifier, emailAddress };
  }

  private async selectProviderDomain(currentDomain: string, failedProviderDomains: string[]): Promise<void> {
    // ProviderExtensionRecord -> PER
    const pERCount: number = await ProviderExtensionRepository.count();
    const randomPERIndex: number = Math.floor(Math.random() * pERCount);
    if (this.excludedProviderExtensionRecordIndices.includes(randomPERIndex)) {
      await this.selectProviderDomain(currentDomain, failedProviderDomains);
    }

    const randomPER: ProviderExtensionRecord = await ProviderExtensionRepository.find(randomPERIndex);
    const randomPERProviderIdentifier: string = randomPER.providerIdentifier;
    const randomPERProviderDomains: string[] = JSON.parse(randomPER.providerDomains);
    const randomPERDomainBlacklist: DomainBlacklistEntry[] = JSON.parse(randomPER.domainBlacklist);

    let excludedPERProviderDomains: string[] = failedProviderDomains;
    randomPERDomainBlacklist.forEach((randomPERDomainBlacklistEntry: DomainBlacklistEntry): void => {
      if (randomPERDomainBlacklistEntry.domain === currentDomain) {
        excludedPERProviderDomains = excludedPERProviderDomains.concat(randomPERDomainBlacklistEntry.providerDomains);
      }
    });

    let availablePERProviderDomains: string[] = [];
    randomPERProviderDomains.forEach((randomPERProviderDomain: string): void => {
      if (!excludedPERProviderDomains.includes(randomPERProviderDomain)) {
        availablePERProviderDomains.push(randomPERProviderDomain);
      }
    });

    const randomAvailablePERProviderDomainsIndex: number = Math.floor(Math.random() * availablePERProviderDomains.length);
    const selectedPERProviderDomain: string = availablePERProviderDomains[randomAvailablePERProviderDomainsIndex];
    this.providerDomainRecord = {
      providerIdentifier: randomPERProviderIdentifier,
      providerDomain: selectedPERProviderDomain
    };

    if (!this.providerDomainRecord) {
      this.excludedProviderExtensionRecordIndices.push(randomPERIndex);
      await this.selectProviderDomain(currentDomain, failedProviderDomains);
    }
  }

  private static generateEmailAddressIdentifier(): string {
    return Math.round(Date.now() * Math.random()).toString(36);
  }
}
