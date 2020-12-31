import TestingPERepository from '../../tests/helpers/repositories/testing-pe.repository.ts';
import ProviderExtensionService from './provider-extension.service.ts';
import EmailAddressRecord from '../../types/email-address/email-address-record.interface.ts';
import {
  testingPERs,
  plainTestingEmailAddressRequestBody,
  blacklistedTestingEmailAddressRequestBody,
  knownFailedTestingEmailAddressRequestBody,
  unknownFailedTestingEmailAddressRequestBody
} from '../../tests/data/testing-per.data.ts';
import ProviderExtensionRecord from '../../types/provider-extension/provider-extension-record.interface.ts';
import { assert, assertEquals, assertNotEquals, assertArrayIncludes, assertMatch } from 'https://deno.land/std/testing/asserts.ts';
import DomainBlacklistEntry from '../../types/provider-extension/domain-blacklist-entry.interface.ts';

Deno.test({
  name: 'ProviderExtensionService buildEmailAddressRecord method with no body parameters',
  fn: async (): Promise<void> => {
    const testingPERepository: TestingPERepository = new TestingPERepository();
    const providerExtensionService: ProviderExtensionService = new ProviderExtensionService();

    const builtEmailAddressRecord: EmailAddressRecord =
      await providerExtensionService.buildEmailAddressRecord(plainTestingEmailAddressRequestBody, testingPERepository);

    const associatedTestingPER: Pick<ProviderExtensionRecord, 'providerIdentifier' | 'providerDomains' | 'domainBlacklist'> =
      testingPERs.filter(testingPER => testingPER.providerIdentifier === builtEmailAddressRecord.providerIdentifier)[0];
    const associatedTestingPERProviderDomains: string[] = JSON.parse(associatedTestingPER.providerDomains);

    assert(associatedTestingPER);
    assertMatch(builtEmailAddressRecord.emailAddress.identifier, new RegExp('^[a-z0-9]{1,13}$'));
    assertArrayIncludes(associatedTestingPERProviderDomains, [ builtEmailAddressRecord.emailAddress.providerDomain ]);
  }
});

Deno.test({
  name: 'ProviderExtensionService buildEmailAddressRecord method with blacklisted domain as currentUrl',
  fn: async function test(): Promise<void> {
    const testingPERepository: TestingPERepository = new TestingPERepository();
    const providerExtensionService: ProviderExtensionService = new ProviderExtensionService();

    const builtEmailAddressRecord: EmailAddressRecord =
      await providerExtensionService.buildEmailAddressRecord(blacklistedTestingEmailAddressRequestBody, testingPERepository);

    if (builtEmailAddressRecord.providerIdentifier !== testingPERs[0].providerIdentifier) {
      await test();
      return;
    }

    const associatedTestingPER: Pick<ProviderExtensionRecord, 'providerIdentifier' | 'providerDomains' | 'domainBlacklist'> =
      testingPERs.filter(testingPER => testingPER.providerIdentifier === builtEmailAddressRecord.providerIdentifier)[0];
    const associatedTestingPERProviderDomains: string[] = JSON.parse(associatedTestingPER.providerDomains);

    assert(associatedTestingPER);
    assertMatch(builtEmailAddressRecord.emailAddress.identifier, new RegExp('^[a-z0-9]{1,13}$'));
    assertEquals(builtEmailAddressRecord.emailAddress.providerDomain, associatedTestingPERProviderDomains[3]);
  }
});

Deno.test({
  name: 'ProviderExtensionService buildEmailAddressRecord method with known failedEmailAddressRecord domain',
  fn: async function test(): Promise<void> {
    const testingPERepository: TestingPERepository = new TestingPERepository();
    const providerExtensionService: ProviderExtensionService = new ProviderExtensionService();

    const builtEmailAddressRecord: EmailAddressRecord =
      await providerExtensionService.buildEmailAddressRecord(knownFailedTestingEmailAddressRequestBody, testingPERepository);

    if (builtEmailAddressRecord.providerIdentifier !== testingPERs[1].providerIdentifier) {
      await test();
      return;
    }

    const associatedTestingPER: Pick<ProviderExtensionRecord, 'providerIdentifier' | 'providerDomains' | 'domainBlacklist'> =
      testingPERs.filter(testingPER => testingPER.providerIdentifier === builtEmailAddressRecord.providerIdentifier)[0];
    const associatedTestingPERProviderDomains: string[] = JSON.parse(associatedTestingPER.providerDomains);
    const associatedTestingPERDomainBlacklist: DomainBlacklistEntry[] = JSON.parse(associatedTestingPER.domainBlacklist);

    assert(associatedTestingPER);
    assertMatch(builtEmailAddressRecord.emailAddress.identifier, new RegExp('^[a-z0-9]{1,13}$'));
    assertNotEquals(builtEmailAddressRecord.emailAddress.providerDomain, associatedTestingPERProviderDomains[3]);

    assertArrayIncludes(associatedTestingPERDomainBlacklist[1].providerDomains, [ associatedTestingPERProviderDomains[3] ]);
  }
});

Deno.test({
  name: 'ProviderExtensionService buildEmailAddressRecord method with unknown failedEmailAddressRecord domain',
  fn: async function test(): Promise<void> {
    const testingPERepository: TestingPERepository = new TestingPERepository();
    const providerExtensionService: ProviderExtensionService = new ProviderExtensionService();

    const builtEmailAddressRecord: EmailAddressRecord =
      await providerExtensionService.buildEmailAddressRecord(unknownFailedTestingEmailAddressRequestBody, testingPERepository);

    if (builtEmailAddressRecord.providerIdentifier !== testingPERs[1].providerIdentifier) {
      await test();
      return;
    }

    const associatedTestingPER: Pick<ProviderExtensionRecord, 'providerIdentifier' | 'providerDomains' | 'domainBlacklist'> =
      testingPERs.filter(testingPER => testingPER.providerIdentifier === builtEmailAddressRecord.providerIdentifier)[0];
    const associatedTestingPERProviderDomains: string[] = JSON.parse(associatedTestingPER.providerDomains);
    const associatedTestingPERDomainBlacklist: DomainBlacklistEntry[] = JSON.parse(associatedTestingPER.domainBlacklist);

    assert(associatedTestingPER);
    assertMatch(builtEmailAddressRecord.emailAddress.identifier, new RegExp('^[a-z0-9]{1,13}$'));
    assertNotEquals(builtEmailAddressRecord.emailAddress.providerDomain, associatedTestingPERProviderDomains[5]);

    assertEquals(associatedTestingPERDomainBlacklist[2].domain, unknownFailedTestingEmailAddressRequestBody.data.currentDomain);
    assertArrayIncludes(associatedTestingPERDomainBlacklist[2].providerDomains, [ associatedTestingPERProviderDomains[5] ]);
  }
});
