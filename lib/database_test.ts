import TestingDatabase from '../tests/helpers/testing_database.ts';

Deno.test({
  name: 'Database connection via ping method',
  fn: async (): Promise<void> => {
    const testingDatabase: TestingDatabase = new TestingDatabase();
    await testingDatabase.ping();
    await testingDatabase.close();
  }
});

Deno.test({
  name: 'Database model linking with ProviderExtensionRecordModel',
  fn: async (): Promise<void> => {
    const testingDatabase: TestingDatabase = new TestingDatabase();
    await testingDatabase.linkDatabaseModels();
    await testingDatabase.close();
  }
});
