import Database from "../../lib/database.ts";
import ProviderExtensionRecordSchema from "../../lib/schemas/provider_extension_record_schema.ts";
import { mongodbDatabase, mongodbPERCollectionName } from "../../config/config.ts";
import { ListDatabaseInfo, MongodbCollection } from "../../deps.ts";
import ProviderExtensionRecordModel from "../../lib/models/provider_extension_record_model.ts";
import { testingPERs } from "../testdata/testing_per_testdata.ts";

export default class TestingDatabase extends Database {
  constructor() {
    super();
  }

  public async ping(): Promise<boolean> {
    const mongodbPERCollection: MongodbCollection<ProviderExtensionRecordSchema> =
      this.mongodbClient.database(mongodbDatabase).collection<ProviderExtensionRecordSchema>(mongodbPERCollectionName);
    await mongodbPERCollection.insertOne({});

    const mongodbDatabases: ListDatabaseInfo[] = await this.mongodbClient.listDatabases();
    await mongodbPERCollection.drop();
    return mongodbDatabases.map(mongodbDatabase => mongodbDatabase.name).includes(mongodbDatabase);
  }

  public async emptyPERCollection(): Promise<void> {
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
