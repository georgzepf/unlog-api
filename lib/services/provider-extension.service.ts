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
    const { data: { currentDomain, failedEmailAddressRecords } }: EmailAddressRequestBody = emailAddressRequestBody;
    await this.selectProviderDomain(currentDomain, failedEmailAddressRecords);
    const emailAddressIdentifier: string = ProviderExtensionService.generateEmailAddressIdentifier();
    const emailAddress: EmailAddress = {
      identifier: emailAddressIdentifier,
      providerDomain: this.providerDomainRecord!.providerDomain
    };
    return { providerIdentifier: this.providerDomainRecord!.providerIdentifier, emailAddress };
  }

  private async selectProviderDomain(currentDomain: string, failedEmailAddressRecords: EmailAddressRecord[]): Promise<void> {
    // ProviderExtensionRecord -> PER
    const pERCount: number = await ProviderExtensionRepository.count();
    const randomPERIndex: number = Math.floor(Math.random() * pERCount);
    if (this.excludedProviderExtensionRecordIndices.includes(randomPERIndex)) {
      await this.selectProviderDomain(currentDomain, failedEmailAddressRecords);
    }

    const randomPER: ProviderExtensionRecord = await ProviderExtensionRepository.findByIndex(randomPERIndex);
    const randomPERProviderIdentifier: string = randomPER.providerIdentifier;
    const randomPERProviderDomains: string[] = JSON.parse(randomPER.providerDomains);
    const randomPERDomainBlacklist: DomainBlacklistEntry[] = JSON.parse(randomPER.domainBlacklist);

    let excludedPERProviderDomains: string[] = [];
    for (const failedEmailAddressRecord of failedEmailAddressRecords) {
      excludedPERProviderDomains.push(failedEmailAddressRecord.emailAddress.providerDomain);

      const outdatedPERIdentifier: string = failedEmailAddressRecord.providerIdentifier;
      const outdatedPER: ProviderExtensionRecord = await ProviderExtensionRepository.findByIdentifier(outdatedPERIdentifier);
      const outdatedPERDomainBlacklist: DomainBlacklistEntry[] = JSON.parse(outdatedPER.domainBlacklist);

      let isOutdatedPERDomainBlacklistModified: boolean = false;
      outdatedPERDomainBlacklist.forEach((outdatedPERDomainBlacklistEntry: DomainBlacklistEntry): void => {
        if (outdatedPERDomainBlacklistEntry.domain === currentDomain) {
          outdatedPERDomainBlacklistEntry.providerDomains.push(failedEmailAddressRecord.emailAddress.providerDomain);
          isOutdatedPERDomainBlacklistModified = true;
        }
      });

      if (!isOutdatedPERDomainBlacklistModified) {
        const newOutdatedPERDomainBlacklistEntry: DomainBlacklistEntry = {
          domain: currentDomain,
          providerDomains: [ failedEmailAddressRecord.emailAddress.providerDomain ]
        };
        outdatedPERDomainBlacklist.push(newOutdatedPERDomainBlacklistEntry);
        isOutdatedPERDomainBlacklistModified = true;
      }

      if (isOutdatedPERDomainBlacklistModified) {
        outdatedPER.domainBlacklist = JSON.stringify(outdatedPERDomainBlacklist);
        await ProviderExtensionRepository.updateModified(outdatedPER);
      }
    }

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
      await this.selectProviderDomain(currentDomain, failedEmailAddressRecords);
    }
  }

  private static generateEmailAddressIdentifier(): string {
    return Math.round(Date.now() * Math.random()).toString(36);
  }
}
