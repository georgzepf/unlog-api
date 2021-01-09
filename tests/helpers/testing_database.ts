import Database from "../../lib/database.ts";
import { ListDatabaseInfo } from "../../deps.ts";
import { mongodbDatabase } from "../../config/config.ts";
import ProviderExtensionRecordModel from "../../lib/models/provider_extension_record_model.ts";
import { testingPERs } from "../testdata/testing_per_testdata.ts";

export default class TestingDatabase extends Database {
  constructor() {
    super();
  }

  public async ping(): Promise<boolean> {
    const mongodbDatabases: ListDatabaseInfo[] = await this.mongodbClient.listDatabases();
    return mongodbDatabases.map(mongodbDatabase => mongodbDatabase.name).includes(mongodbDatabase);
  }

  public async configureAndDropDatabaseModels(): Promise<void> {
    super.configureDatabaseModels();
    await ProviderExtensionRecordModel.mongodbPERCollection.deleteMany({});
  }

  public async feedTestingPERs(): Promise<void> {
    for (const testingPER of testingPERs) {
      await ProviderExtensionRecordModel.mongodbPERCollection.insertOne({
        providerIdentifier: testingPER.providerIdentifier,
        providerDomains: testingPER.providerDomains,
        domainBlacklist: testingPER.domainBlacklist
      });
    }
  }

  public close(): void {
    this.mongodbClient.close();
  }
}
