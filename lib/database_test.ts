import TestingDatabase from "../tests/helpers/testing_database.ts";
import { assertEquals } from "../deps.ts";

Deno.test({
  name: "Database connection via ping method",
  fn: async (): Promise<void> => {
    const testingDatabase: TestingDatabase = new TestingDatabase();
    await testingDatabase.connect();
    const pingResult: boolean = await testingDatabase.ping();
    testingDatabase.close();

    assertEquals(pingResult, true);
  }
});

Deno.test({
  name: "Database model configuration with ProviderExtensionRecordModel",
  fn: async (): Promise<void> => {
    const testingDatabase: TestingDatabase = new TestingDatabase();
    await testingDatabase.connect();
    testingDatabase.configureDatabaseModels();
    testingDatabase.close();
  }
});
