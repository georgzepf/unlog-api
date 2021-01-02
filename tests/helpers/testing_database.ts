import Database from '../../lib/database.ts';
import ProviderExtensionRecordModel from '../../lib/models/provider_extension_record_model.ts';
import { testingPERs } from '../testdata/testing_per_testdata.ts';

export default class TestingDatabase extends Database {
  constructor() {
    super();
  }

  public async ping(): Promise<void> {
    await this.mongodbDatabase.ping();
  }

  public async linkDatabaseModels(): Promise<void> {
    await super.linkDatabaseModels();
  }

  public async dropLinkDatabasePERModel(): Promise<void> {
    this.mongodbDatabase.link([ ProviderExtensionRecordModel ]);
    await this.mongodbDatabase.sync({ drop: true });
  }

  public async feedTestingPERs(): Promise<void> {
    for (const testingPER of testingPERs) {
      await ProviderExtensionRecordModel.create({
        providerIdentifier: testingPER.providerIdentifier,
        providerDomains: testingPER.providerDomains,
        domainBlacklist: testingPER.domainBlacklist
      });
    }
  }

  public async close(): Promise<void> {
    await this.mongodbDatabase.close();
  }
}
