import ProviderExtensionRecord from '../../types/provider-extension/provider-extension-record.interface.ts';
import DomainBlacklistEntry from '../../types/provider-extension/domain-blacklist-entry.interface.ts';

export const testingPERs: Pick<ProviderExtensionRecord, 'providerIdentifier' | 'providerDomains' | 'domainBlacklist'>[] = [
  {
    providerIdentifier: 'Provider1Com',
    providerDomains: JSON.stringify([
      'provider1-domain1.com',
      'provider1-domain2.com',
      'provider1-domain3.com',
      'provider1-domain4.com'
    ]),
    domainBlacklist: JSON.stringify([
      {
        domain: 'blacklisted-domain1.com',
        providerDomains: [ 'provider1-domain1.com', 'provider1-domain4.com' ]
      },
      {
        domain: 'blacklisted-domain2.com',
        providerDomains: [ 'provider1-domain1.com', 'provider1-domain2.com' ]
      }
    ])
  },
  {
    providerIdentifier: 'Provider2Com',
    providerDomains: JSON.stringify([
      'provider2-domain1.com',
      'provider2-domain2.com',
      'provider2-domain3.com',
      'provider2-domain4.com',
      'provider2-domain5.com',
      'provider2-domain6.com'
    ]),
    domainBlacklist: JSON.stringify([
      {
        domain: 'blacklisted-domain1.com',
        providerDomains: [ 'provider2-domain4.com', 'provider2-domain5.com', 'provider2-domain6.com' ]
      },
      {
        domain: 'blacklisted-domain3.com',
        providerDomains: [ 'provider2-domain2.com' ]
      }
    ])
  }
];

export const newTestingPERDomainBlacklistEntry: DomainBlacklistEntry = {
  domain: 'blacklisted-domain4.com',
  providerDomains: [ 'provider1-domain1.com' ]
};
