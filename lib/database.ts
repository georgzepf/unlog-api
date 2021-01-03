import { DenoDatabase } from "../deps.ts";
import { mongodbHost, mongodbPort, mongodbDatabase } from "../config/config.ts";
import ProviderExtensionRecordModel from "./models/provider_extension_record_model.ts";

export default class Database {
  protected readonly mongodbDatabase: DenoDatabase;

  constructor() {
    this.mongodbDatabase = new DenoDatabase("mongo", {
      uri: `mongodb://${mongodbHost}:${mongodbPort}`,
      database: mongodbDatabase
    });
  }

  public async linkDatabaseModels(): Promise<void> {
    this.mongodbDatabase.link([ ProviderExtensionRecordModel ]);
    await this.mongodbDatabase.sync();
  }
}
