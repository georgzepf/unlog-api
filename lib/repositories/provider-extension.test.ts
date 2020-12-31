import TestingDatabase from '../../tests/helpers/database/index.ts';
import ProviderExtensionRepository from './provider-extension.repository.ts';
import TestingPERModel from '../../tests/helpers/database/models/testing-per.model.ts';
import { assertEquals } from 'https://deno.land/std/testing/asserts.ts';
import ProviderExtensionRecord from '../../types/provider-extension/provider-extension-record.interface.ts';
import DomainBlacklistEntry from '../../types/provider-extension/domain-blacklist-entry.interface.ts';

Deno.test({
  name: 'ProviderExtensionRepository count method with two database entries',
  fn: async (): Promise<void> => {
    const testingDatabase: TestingDatabase = new TestingDatabase();
    await testingDatabase.linkDatabaseTestingPERModels();
    await testingDatabase.feedTestingPERs();

    const providerExtensionRepository: ProviderExtensionRepository = new ProviderExtensionRepository(TestingPERModel);
    const pERCount: number = await providerExtensionRepository.count();

    await testingDatabase.close();

    assertEquals(pERCount, 2);
  }
});

Deno.test({
  name: 'ProviderExtensionRepository count method with no database entries',
  fn: async (): Promise<void> => {
    const testingDatabase: TestingDatabase = new TestingDatabase();
    await testingDatabase.linkDatabaseTestingPERModels();

    const providerExtensionRepository: ProviderExtensionRepository = new ProviderExtensionRepository(TestingPERModel);
    const pERCount: number = await providerExtensionRepository.count();

    await testingDatabase.close();

    assertEquals(pERCount, 0);
  }
});

Deno.test({
  name: 'ProviderExtensionRepository findByIndex method with index 0',
  fn: async (): Promise<void> => {
    const testingDatabase: TestingDatabase = new TestingDatabase();
    await testingDatabase.linkDatabaseTestingPERModels();
    await testingDatabase.feedTestingPERs();

    const providerExtensionRepository: ProviderExtensionRepository = new ProviderExtensionRepository(TestingPERModel);
    const foundPER: ProviderExtensionRecord = await providerExtensionRepository.findByIndex(0);

    await testingDatabase.close();

    assertEquals(foundPER.providerIdentifier, 'Provider1Com');
  }
});

Deno.test({
  name: 'ProviderExtensionRepository findByIdentifier method with identifier \'Provider1Com\'',
  fn: async (): Promise<void> => {
    const testingDatabase: TestingDatabase = new TestingDatabase();
    await testingDatabase.linkDatabaseTestingPERModels();
    await testingDatabase.feedTestingPERs();

    const providerExtensionRepository: ProviderExtensionRepository = new ProviderExtensionRepository(TestingPERModel);
    const foundPER: ProviderExtensionRecord = await providerExtensionRepository.findByIdentifier('Provider1Com');

    await testingDatabase.close();

    assertEquals(foundPER.providerIdentifier, 'Provider1Com');
  }
});

Deno.test({
  name: 'ProviderExtensionRepository updateModified method with added domainBlacklist entry',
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
