import ProviderDomainRecord from "../../types/provider_extension/provider_domain_record_interface.ts";
import ProviderExtensionRepository from "../repositories/provider_extension_repository.ts";
import Repository from "../../types/repository_interface.ts";
import ProviderExtensionRecord from "../../types/provider_extension/provider_extension_record_interface.ts";
import EmailAddressRequestBody from "../../types/requests/email_address_request_body_interface.ts";
import EmailAddressRecord from "../../types/email_address/email_address_record_interface.ts";
import EmailAddress from "../../types/email_address/email_address_interface.ts";
import DomainBlacklistEntry from "../../types/provider_extension/domain_blacklist_entry_interface.ts";

export default class ProviderExtensionService {
  private providerDomainRecord?: ProviderDomainRecord;
  private excludedProviderExtensionRecordIndices: number[];
  private readonly providerExtensionRepository: ProviderExtensionRepository;

  constructor() {
    this.excludedProviderExtensionRecordIndices = [];
    this.providerExtensionRepository = new ProviderExtensionRepository();
  }

  public async buildEmailAddressRecord<CustomProviderExtensionRepositoryType extends Repository<ProviderExtensionRecord>>(
    emailAddressRequestBody: EmailAddressRequestBody,
    customProviderExtensionRepository?: CustomProviderExtensionRepositoryType
  ): Promise<EmailAddressRecord> {
    const { data: { currentDomain, failedEmailAddressRecords } }: EmailAddressRequestBody = emailAddressRequestBody;
    await this.selectProviderDomain<CustomProviderExtensionRepositoryType>(currentDomain, failedEmailAddressRecords, customProviderExtensionRepository);
    const emailAddressIdentifier: string = ProviderExtensionService.generateEmailAddressIdentifier();
    const emailAddress: EmailAddress = {
      identifier: emailAddressIdentifier,
      providerDomain: this.providerDomainRecord!.providerDomain
    };
    return { providerIdentifier: this.providerDomainRecord!.providerIdentifier, emailAddress };
  }

  private async selectProviderDomain<CustomProviderExtensionRepositoryType extends Repository<ProviderExtensionRecord>>(
    currentDomain: string,
    failedEmailAddressRecords: EmailAddressRecord[],
    customProviderExtensionRepository?: CustomProviderExtensionRepositoryType
  ): Promise<void> {
    const pERCount: number = customProviderExtensionRepository ?
      await customProviderExtensionRepository.count() :
      await this.providerExtensionRepository.count();
    const randomPERIndex: number = Math.floor(Math.random() * pERCount);
    if (this.excludedProviderExtensionRecordIndices.includes(randomPERIndex)) {
      await this.selectProviderDomain<CustomProviderExtensionRepositoryType>(currentDomain, failedEmailAddressRecords, customProviderExtensionRepository);
      return;
    }

    const randomPER: ProviderExtensionRecord = customProviderExtensionRepository ?
      await customProviderExtensionRepository.findByIndex(randomPERIndex) :
      await this.providerExtensionRepository.findByIndex(randomPERIndex);
    const randomPERProviderIdentifier: string = randomPER.providerIdentifier;
    const randomPERProviderDomains: string[] = JSON.parse(randomPER.providerDomains);
    const randomPERDomainBlacklist: DomainBlacklistEntry[] = JSON.parse(randomPER.domainBlacklist);

    let excludedPERProviderDomains: string[] = [];
    for (const failedEmailAddressRecord of failedEmailAddressRecords) {
      excludedPERProviderDomains.push(failedEmailAddressRecord.emailAddress.providerDomain);

      /** DomainBlacklist auto-build implementation: */
      const outdatedPERIdentifier: string = failedEmailAddressRecord.providerIdentifier;
      const outdatedPER: ProviderExtensionRecord = customProviderExtensionRepository ?
        await customProviderExtensionRepository.findByIdentifier(outdatedPERIdentifier) :
        await this.providerExtensionRepository.findByIdentifier(outdatedPERIdentifier);
      const outdatedPERDomainBlacklist: DomainBlacklistEntry[] = JSON.parse(outdatedPER.domainBlacklist);

      /** Complement an already existing blacklist entry. */
      let isOutdatedPERDomainBlacklistModified = false;
      outdatedPERDomainBlacklist.forEach((outdatedPERDomainBlacklistEntry: DomainBlacklistEntry): void => {
        if (outdatedPERDomainBlacklistEntry.domain === currentDomain) {
          outdatedPERDomainBlacklistEntry.providerDomains.push(failedEmailAddressRecord.emailAddress.providerDomain);
          isOutdatedPERDomainBlacklistModified = true;
        }
      });

      /** Create a new blacklist entry from the failed EmailAddressRecord and the current domain. */
      if (!isOutdatedPERDomainBlacklistModified) {
        const newOutdatedPERDomainBlacklistEntry: DomainBlacklistEntry = {
          domain: currentDomain,
          providerDomains: [ failedEmailAddressRecord.emailAddress.providerDomain ]
        };
        outdatedPERDomainBlacklist.push(newOutdatedPERDomainBlacklistEntry);
        isOutdatedPERDomainBlacklistModified = true;
      }

      /** Update the corresponding ProviderExtensionRecord. */
      if (isOutdatedPERDomainBlacklistModified) {
        outdatedPER.domainBlacklist = JSON.stringify(outdatedPERDomainBlacklist);
        customProviderExtensionRepository ?
          await customProviderExtensionRepository.updateModified(outdatedPER) :
          await this.providerExtensionRepository.updateModified(outdatedPER);
      }
    }

    randomPERDomainBlacklist.forEach((randomPERDomainBlacklistEntry: DomainBlacklistEntry): void => {
      if (randomPERDomainBlacklistEntry.domain === currentDomain) {
        excludedPERProviderDomains = excludedPERProviderDomains.concat(randomPERDomainBlacklistEntry.providerDomains);
      }
    });

    const availablePERProviderDomains: string[] = [];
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
      await this.selectProviderDomain<CustomProviderExtensionRepositoryType>(currentDomain, failedEmailAddressRecords, customProviderExtensionRepository);
      return;
    }
  }

  private static generateEmailAddressIdentifier(): string {
    return Math.round(Date.now() * Math.random()).toString(36);
  }
}
