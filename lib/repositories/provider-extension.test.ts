import TestingDatabase from '../../tests/helpers/database/index.ts';
import ProviderExtensionRepository from './provider-extension.repository.ts';
import TestingPERModel from '../../tests/helpers/database/models/testing-per.model.ts';
import { assertEquals } from 'https://deno.land/std/testing/asserts.ts';
import ProviderExtensionRecord from '../../types/provider-extension/provider-extension-record.interface.ts';
import DomainBlacklistEntry from '../../types/provider-extension/domain-blacklist-entry.interface.ts';

Deno.test({
  name: 'provider-extension repository count method',
  fn: async (): Promise<void> => {
    const testingDatabase: TestingDatabase = new TestingDatabase();
    await testingDatabase.linkDatabaseTestingPERModels();
    await testingDatabase.feedTestingPERs();

    const pERRepository: ProviderExtensionRepository = new ProviderExtensionRepository(TestingPERModel);
    const pERCount: number = await pERRepository.count();

    await testingDatabase.close();

    assertEquals(pERCount, 2);
  }
});

Deno.test({
  name: 'provider-extension repository count method with no database entries',
  fn: async (): Promise<void> => {
    const testingDatabase: TestingDatabase = new TestingDatabase();
    await testingDatabase.linkDatabaseTestingPERModels();

    const pERRepository: ProviderExtensionRepository = new ProviderExtensionRepository(TestingPERModel);
    const pERCount: number = await pERRepository.count();

    await testingDatabase.close();

    assertEquals(pERCount, 0);
  }
});

Deno.test({
  name: 'provider-extension repository findByIndex method',
  fn: async (): Promise<void> => {
    const testingDatabase: TestingDatabase = new TestingDatabase();
    await testingDatabase.linkDatabaseTestingPERModels();
    await testingDatabase.feedTestingPERs();

    const pERRepository: ProviderExtensionRepository = new ProviderExtensionRepository(TestingPERModel);
    const foundPER: ProviderExtensionRecord = await pERRepository.findByIndex(0);

    await testingDatabase.close();

    assertEquals(foundPER.providerIdentifier, 'Provider1Com');
  }
});

Deno.test({
  name: 'provider-extension repository findByIdentifier method',
  fn: async (): Promise<void> => {
    const testingDatabase: TestingDatabase = new TestingDatabase();
    await testingDatabase.linkDatabaseTestingPERModels();
    await testingDatabase.feedTestingPERs();

    const pERRepository: ProviderExtensionRepository = new ProviderExtensionRepository(TestingPERModel);
    const foundPER: ProviderExtensionRecord = await pERRepository.findByIdentifier('Provider1Com');

    await testingDatabase.close();

    assertEquals(foundPER.providerIdentifier, 'Provider1Com');
  }
});

Deno.test({
  name: 'provider-extension repository updateModified method',
  fn: async (): Promise<void> => {
    const testingDatabase: TestingDatabase = new TestingDatabase();
    await testingDatabase.linkDatabaseTestingPERModels();
    await testingDatabase.feedTestingPERs();

    const firstPER: ProviderExtensionRecord = await TestingPERModel.first() as ProviderExtensionRecord;
    const firstPERDomainBlacklist: DomainBlacklistEntry[] = JSON.parse(firstPER.domainBlacklist);

    const newFirstPERDomainBlacklistEntry: DomainBlacklistEntry = {
      domain: 'blacklisted-domain4.com',
      providerDomains: [ 'provider1-domain1.com' ]
    };
    firstPERDomainBlacklist.push(newFirstPERDomainBlacklistEntry);
    firstPER.domainBlacklist = JSON.stringify(firstPERDomainBlacklist);

    await ProviderExtensionRepository.updateModified(firstPER);
    const updatedFirstPER: ProviderExtensionRecord = await TestingPERModel.first() as ProviderExtensionRecord;

    await testingDatabase.close();

    assertEquals(updatedFirstPER.domainBlacklist, JSON.stringify(firstPERDomainBlacklist));
  }
});
