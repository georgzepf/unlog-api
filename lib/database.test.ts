import TestingDatabase from '../tests/database/index.ts';

Deno.test({
  name: 'database connection',
  fn: async (): Promise<void> => {
    const testingDatabase: TestingDatabase = new TestingDatabase();
    await testingDatabase.ping();
    await testingDatabase.close();
  }
});

Deno.test({
  name: 'database model linking',
  fn: async (): Promise<void> => {
    const testingDatabase: TestingDatabase = new TestingDatabase();
    await testingDatabase.linkDatabaseModels();
    await testingDatabase.close();
  }
});
