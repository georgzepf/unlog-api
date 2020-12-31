import TestingDatabase from '../../tests/helpers/database/index.ts';
import ProviderExtensionRepository from './provider-extension.repository.ts';
import TestingPERModel from '../../tests/helpers/database/models/testing-per.model.ts';
import { assertEquals, assertArrayIncludes } from 'https://deno.land/std/testing/asserts.ts';
import { testingPERs, newTestingPERDomainBlacklistEntry } from '../../tests/data/testing-per.data.ts';
import ProviderExtensionRecord from '../../types/provider-extension/provider-extension-record.interface.ts';
import DomainBlacklistEntry from '../../types/provider-extension/domain-blacklist-entry.interface.ts';

Deno.test({
  name: `ProviderExtensionRepository count method with ${testingPERs.length} database entries`,
  fn: async (): Promise<void> => {
    const testingDatabase: TestingDatabase = new TestingDatabase();
    await testingDatabase.linkDatabaseTestingPERModels();
    await testingDatabase.feedTestingPERs();

    const providerExtensionRepository: ProviderExtensionRepository = new ProviderExtensionRepository();
    const pERCount: number = await providerExtensionRepository.count(TestingPERModel);

    await testingDatabase.close();

    assertEquals(pERCount, testingPERs.length);
  }
});

Deno.test({
  name: 'ProviderExtensionRepository count method with no database entries',
  fn: async (): Promise<void> => {
    const testingDatabase: TestingDatabase = new TestingDatabase();
    await testingDatabase.linkDatabaseTestingPERModels();

    const providerExtensionRepository: ProviderExtensionRepository = new ProviderExtensionRepository();
    const pERCount: number = await providerExtensionRepository.count(TestingPERModel);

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

    const providerExtensionRepository: ProviderExtensionRepository = new ProviderExtensionRepository();
    const foundPER: ProviderExtensionRecord = await providerExtensionRepository.findByIndex(0, TestingPERModel);

    await testingDatabase.close();

    assertEquals(foundPER.providerIdentifier, testingPERs[0].providerIdentifier);
  }
});

Deno.test({
  name: `ProviderExtensionRepository findByIdentifier method with identifier '${testingPERs[0].providerIdentifier}'`,
  fn: async (): Promise<void> => {
    const testingDatabase: TestingDatabase = new TestingDatabase();
    await testingDatabase.linkDatabaseTestingPERModels();
    await testingDatabase.feedTestingPERs();

    const providerExtensionRepository: ProviderExtensionRepository = new ProviderExtensionRepository();
    const foundPER: ProviderExtensionRecord = await providerExtensionRepository.findByIdentifier(testingPERs[0].providerIdentifier, TestingPERModel);

    await testingDatabase.close();

    assertEquals(foundPER.providerIdentifier, testingPERs[0].providerIdentifier);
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

    firstPERDomainBlacklist.push(newTestingPERDomainBlacklistEntry);
    firstPER.domainBlacklist = JSON.stringify(firstPERDomainBlacklist);

    const providerExtensionRepository: ProviderExtensionRepository = new ProviderExtensionRepository();
    await providerExtensionRepository.updateModified(firstPER);

    const updatedFirstPER: ProviderExtensionRecord = await TestingPERModel.first() as ProviderExtensionRecord;
    const updatedFirstPERDomainBlacklist: DomainBlacklistEntry[] = JSON.parse(updatedFirstPER.domainBlacklist);

    await testingDatabase.close();

    assertArrayIncludes(updatedFirstPERDomainBlacklist, [ newTestingPERDomainBlacklistEntry ]);
  }
});
