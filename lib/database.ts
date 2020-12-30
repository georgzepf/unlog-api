import { Database as DenoDatabase } from 'https://raw.githubusercontent.com/zepfgeorg/denodb/master/mod.ts'; // todo replace once merged
import { mongoUri, mongoDb } from '../config/config.ts';
import ProviderExtensionRecordModel from './models/provider-extension-record.model.ts';

export default class Database {
  protected readonly mongoDatabase: DenoDatabase;

  constructor() {
    this.mongoDatabase = new DenoDatabase('mongo', {
      uri: mongoUri,
      database: mongoDb
    });
  }

  public async linkDatabaseModels(): Promise<void> {
    this.mongoDatabase.link([ ProviderExtensionRecordModel ]);
    await this.mongoDatabase.sync();
  }
}
