import TestingDatabase from "../../tests/helpers/testing_database.ts";
import ProviderExtensionRepository from "./provider_extension_repository.ts";
import ProviderExtensionRecordSchema from "../schemas/provider_extension_record_schema.ts";
import ProviderExtensionRecordModel from "../models/provider_extension_record_model.ts";
import DomainBlacklistEntry from "../../types/provider_extension/domain_blacklist_entry_interface.ts";
import { newTestingPERDomainBlacklistEntry, testingPERs } from "../../tests/testdata/testing_per_testdata.ts";
import { assertArrayIncludes, assertEquals } from "../../deps.ts";

Deno.test({
  name: `ProviderExtensionRepository count method with ${testingPERs.length} database entries`,
  fn: async (): Promise<void> => {
    const testingDatabase: TestingDatabase = new TestingDatabase();
    await testingDatabase.connect();
    testingDatabase.configureDatabaseModels();
    await testingDatabase.emptyPERCollection();
    await testingDatabase.feedTestingPERs();

    const providerExtensionRepository: ProviderExtensionRepository = new ProviderExtensionRepository();
    const pERCount: number = await providerExtensionRepository.count();

    testingDatabase.close();

    assertEquals(pERCount, testingPERs.length);
  }
});

Deno.test({
  name: "ProviderExtensionRepository count method with no database entries",
  fn: async (): Promise<void> => {
    const testingDatabase: TestingDatabase = new TestingDatabase();
    await testingDatabase.connect();
    testingDatabase.configureDatabaseModels();
    await testingDatabase.emptyPERCollection();

    const providerExtensionRepository: ProviderExtensionRepository = new ProviderExtensionRepository();
    const pERCount: number = await providerExtensionRepository.count();

    testingDatabase.close();

    assertEquals(pERCount, 0);
  }
});

Deno.test({
  name: "ProviderExtensionRepository findByIndex method with index 0",
  fn: async (): Promise<void> => {
    const testingDatabase: TestingDatabase = new TestingDatabase();
    await testingDatabase.connect();
    testingDatabase.configureDatabaseModels();
    await testingDatabase.emptyPERCollection();
    await testingDatabase.feedTestingPERs();

    const providerExtensionRepository: ProviderExtensionRepository = new ProviderExtensionRepository();
    const foundPER: ProviderExtensionRecordSchema = await providerExtensionRepository.findByIndex(0);

    testingDatabase.close();

    assertEquals(foundPER.providerIdentifier, testingPERs[0].providerIdentifier);
  }
});

Deno.test({
  name: `ProviderExtensionRepository findByIdentifier method with identifier "${testingPERs[0].providerIdentifier}"`,
  fn: async (): Promise<void> => {
    const testingDatabase: TestingDatabase = new TestingDatabase();
    await testingDatabase.connect();
    testingDatabase.configureDatabaseModels();
    await testingDatabase.emptyPERCollection();
    await testingDatabase.feedTestingPERs();

    const providerExtensionRepository: ProviderExtensionRepository = new ProviderExtensionRepository();
    const foundPER: ProviderExtensionRecordSchema | undefined = await providerExtensionRepository.findByIdentifier(testingPERs[0].providerIdentifier);

    testingDatabase.close();

    assertEquals(foundPER!.providerIdentifier, testingPERs[0].providerIdentifier);
  }
});

Deno.test({
  name: "ProviderExtensionRepository updateModified method with added domainBlacklist entry",
  fn: async (): Promise<void> => {
    const testingDatabase: TestingDatabase = new TestingDatabase();
    await testingDatabase.connect();
    testingDatabase.configureDatabaseModels();
    await testingDatabase.emptyPERCollection();
    await testingDatabase.feedTestingPERs();

    const [ firstPER ]: ProviderExtensionRecordSchema[] =
      await ProviderExtensionRecordModel.mongodbPERCollection.find().toArray() as ProviderExtensionRecordSchema[];
    const firstPERDomainBlacklist: DomainBlacklistEntry[] = firstPER.domainBlacklist;

    firstPERDomainBlacklist.push(newTestingPERDomainBlacklistEntry);
    firstPER.domainBlacklist = firstPERDomainBlacklist;

    const providerExtensionRepository: ProviderExtensionRepository = new ProviderExtensionRepository();
    await providerExtensionRepository.updateModified(firstPER);

    const [ updatedFirstPER ]: ProviderExtensionRecordSchema[] =
      await ProviderExtensionRecordModel.mongodbPERCollection.find().toArray() as ProviderExtensionRecordSchema[];

    testingDatabase.close();

    assertArrayIncludes(updatedFirstPER.domainBlacklist, [ newTestingPERDomainBlacklistEntry ]);
  }
});
