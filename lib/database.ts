import { MongodbClient, MongodbDatabase } from "../deps.ts";
import { mongodbDatabase, mongodbHost, mongodbPort } from "../config/config.ts";
import ProviderExtensionRecordModel from "./models/provider_extension_record_model.ts";

export default class Database {
  private mongodbDatabase?: MongodbDatabase;
  protected readonly mongodbClient: MongodbClient;

  constructor() {
    this.mongodbClient = new MongodbClient();
  }

  public async connect(): Promise<void> {
    await this.mongodbClient.connect(`mongodb://${mongodbHost}:${mongodbPort}`);
    this.mongodbDatabase = this.mongodbClient.database(mongodbDatabase);
  }

  public configureDatabaseModels(): void {
    if (this.mongodbDatabase) ProviderExtensionRecordModel.linkDatabase(this.mongodbDatabase);
  }
}
