import { MongodbCollection, MongodbDatabase } from "../../deps.ts";
import ProviderExtensionRecordSchema from "../schemas/provider_extension_record_schema.ts";
import { mongodbPERCollectionName } from "../../config/config.ts";

export default class ProviderExtensionRecordModel {
  private static mongodbDatabase: MongodbDatabase;

  public static mongodbPERCollection: MongodbCollection<ProviderExtensionRecordSchema>;

  public static linkDatabase(mongodbDatabase: MongodbDatabase): void {
    this.mongodbDatabase = mongodbDatabase;
    this.mongodbPERCollection = this.mongodbDatabase.collection<ProviderExtensionRecordSchema>(mongodbPERCollectionName);
  }
}
