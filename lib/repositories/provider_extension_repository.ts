import Repository from "../../types/repository_interface.ts";
import ProviderExtensionRecordSchema from "../schemas/provider_extension_record_schema.ts";
import ProviderExtensionRecordModel from "../models/provider_extension_record_model.ts";

export default class ProviderExtensionRepository implements Repository<ProviderExtensionRecordSchema> {
  public async count(): Promise<number> {
    return await ProviderExtensionRecordModel.mongodbPERCollection.count();
  }

  public async findByIndex(providerExtensionRecordIndex: number): Promise<ProviderExtensionRecordSchema> {
    const providerExtensionRecords: ProviderExtensionRecordSchema[] = await ProviderExtensionRecordModel.mongodbPERCollection.find().toArray();
    return providerExtensionRecords[providerExtensionRecordIndex];
  }

  public async findByIdentifier(providerExtensionRecordIdentifier: string): Promise<ProviderExtensionRecordSchema | undefined> {
    return await ProviderExtensionRecordModel.mongodbPERCollection.findOne({ providerIdentifier: providerExtensionRecordIdentifier });
  }

  public async updateModified(modifiedProviderExtensionRecord: ProviderExtensionRecordSchema): Promise<void> {
    await ProviderExtensionRecordModel.mongodbPERCollection.updateOne(
      { providerIdentifier: modifiedProviderExtensionRecord.providerIdentifier },
      { $set: modifiedProviderExtensionRecord }
    );
  }
}
