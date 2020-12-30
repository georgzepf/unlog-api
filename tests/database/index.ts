import Database from '../../lib/database.ts';
import TestingPERModel from './models/testing-per.model.ts';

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

  public async linkDatabaseTestingModels(): Promise<void> {
    this.mongoDatabase.link([ TestingPERModel ]);
    await this.mongoDatabase.sync({ drop: true });
  }

  public async feedTestingPERs(): Promise<void> {
    //
  }

  public async close(): Promise<void> {
    await this.mongoDatabase.close();
  }
}
