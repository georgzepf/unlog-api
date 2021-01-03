import ProviderExtensionRecord from "../../types/provider_extension/provider_extension_record_interface.ts";
import DomainBlacklistEntry from "../../types/provider_extension/domain_blacklist_entry_interface.ts";
import EmailAddressRequestBody from "../../types/requests/email_address_request_body_interface.ts";

export const testingPERs: Pick<ProviderExtensionRecord, "providerIdentifier" | "providerDomains" | "domainBlacklist">[] = [
  {
    providerIdentifier: "Provider1Com",
    providerDomains: JSON.stringify([
      "provider1-domain1.com",
      "provider1-domain2.com",
      "provider1-domain3.com",
      "provider1-domain4.com"
    ]),
    domainBlacklist: JSON.stringify([
      {
        domain: "blacklisted-domain1.com",
        providerDomains: [ "provider1-domain1.com", "provider1-domain4.com" ]
      },
      {
        domain: "blacklisted-domain2.com",
        providerDomains: [ "provider1-domain1.com", "provider1-domain2.com", "provider1-domain3.com" ]
      }
    ])
  },
  {
    providerIdentifier: "Provider2Com",
    providerDomains: JSON.stringify([
      "provider2-domain1.com",
      "provider2-domain2.com",
      "provider2-domain3.com",
      "provider2-domain4.com",
      "provider2-domain5.com",
      "provider2-domain6.com"
    ]),
    domainBlacklist: JSON.stringify([
      {
        domain: "blacklisted-domain1.com",
        providerDomains: [ "provider2-domain4.com", "provider2-domain5.com", "provider2-domain6.com" ]
      },
      {
        domain: "blacklisted-domain3.com",
        providerDomains: [ "provider2-domain2.com" ]
      }
    ])
  }
];

export const newTestingPERDomainBlacklistEntry: DomainBlacklistEntry = {
  domain: "blacklisted-domain4.com",
  providerDomains: [ "provider1-domain1.com" ]
};

export const plainTestingEmailAddressRequestBody: EmailAddressRequestBody = {
  data: {
    currentDomain: "domain.com",
    failedEmailAddressRecords: []
  }
};

export const blacklistedTestingEmailAddressRequestBody: EmailAddressRequestBody = {
  data: {
    currentDomain: "blacklisted-domain2.com",
    failedEmailAddressRecords: []
  }
};

export const knownFailedTestingEmailAddressRequestBody: EmailAddressRequestBody = {
  data: {
    currentDomain: "blacklisted-domain3.com",
    failedEmailAddressRecords: [
      {
        providerIdentifier: "Provider2Com",
        emailAddress: {
          identifier: "4cvv6xav",
          providerDomain: "provider2-domain4.com"
        }
      }
    ]
  }
};

export const unknownFailedTestingEmailAddressRequestBody: EmailAddressRequestBody = {
  data: {
    currentDomain: "blacklisted-domain5.com",
    failedEmailAddressRecords: [
      {
        providerIdentifier: "Provider2Com",
        emailAddress: {
          identifier: "79yqh87a",
          providerDomain: "provider2-domain6.com"
        }
      }
    ]
  }
};
