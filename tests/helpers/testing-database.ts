import Database from '../../lib/database.ts';
import ProviderExtensionRecordModel from '../../lib/models/provider-extension-record.model.ts';
import { testingPERs } from '../data/testing-per.data.ts';

export default class TestingDatabase extends Database {
  constructor() {
    super();
  }

  public async ping(): Promise<void> {
    await this.mongoDatabase.ping();
  }

  public async linkDatabaseModels(): Promise<void> {
    await super.linkDatabaseModels();
  }

  public async dropLinkDatabasePERModel(): Promise<void> {
    this.mongoDatabase.link([ ProviderExtensionRecordModel ]);
    await this.mongoDatabase.sync({ drop: true });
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
    await this.mongoDatabase.close();
  }
}
