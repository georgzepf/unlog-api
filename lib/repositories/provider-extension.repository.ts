import ProviderExtensionRecordModel from '../models/provider-extension-record.model.ts';
import ProviderExtensionRecord from '../../types/provider-extension/provider-extension-record.interface.ts';

export default class ProviderExtensionRepository {
  public static async count(providerExtensionRecordModel: typeof ProviderExtensionRecordModel = ProviderExtensionRecordModel): Promise<number> {
    return await providerExtensionRecordModel.count() || 0;
  }

  public static async findByIndex(
    providerExtensionRecordIndex: number,
    providerExtensionRecordModel: typeof ProviderExtensionRecordModel = ProviderExtensionRecordModel
  ): Promise<ProviderExtensionRecord> {
    const providerExtensionRecords: ProviderExtensionRecord[] = await providerExtensionRecordModel.all() as ProviderExtensionRecord[];
    return providerExtensionRecords[providerExtensionRecordIndex];
  }

  public static async findByIdentifier(
    providerExtensionRecordIdentifier: string,
    providerExtensionRecordModel: typeof ProviderExtensionRecordModel = ProviderExtensionRecordModel
  ): Promise<ProviderExtensionRecord> {
    const providerExtensionRecordIdentifierQuery: { providerIdentifier: string } = { providerIdentifier: providerExtensionRecordIdentifier };
    const unresolvedProviderExtensionRecords: typeof ProviderExtensionRecordModel = providerExtensionRecordModel.where(providerExtensionRecordIdentifierQuery);
    const [ resolvedProviderExtensionRecord ]: ProviderExtensionRecord[] = await unresolvedProviderExtensionRecords.get() as ProviderExtensionRecord[];
    return resolvedProviderExtensionRecord;
  }

  public static async updateModified(modifiedProviderExtensionRecord: ProviderExtensionRecord): Promise<ProviderExtensionRecord> {
    return await modifiedProviderExtensionRecord.update();
  }
}
