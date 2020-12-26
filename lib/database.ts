import { Database as DenoDatabase } from 'https://deno.land/x/denodb/mod.ts';
import { mongoUri, mongoDb } from '../config/config.ts';

export default class Database {
  private readonly mongoDatabase: DenoDatabase;

  constructor() {
    this.mongoDatabase = new DenoDatabase('mongo', {
      uri: mongoUri,
      database: mongoDb
    });
  }

  public async linkDatabaseModels(): Promise<void> {
    //
    await this.mongoDatabase.sync();
  }
}
