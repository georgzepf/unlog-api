import ProviderExtensionRecordModel from '../models/provider-extension-record.model.ts';
import ProviderExtensionRecord from '../../types/provider-extension/provider-extension-record.interface.ts';

export default class ProviderExtensionRepository {
  public static async count(): Promise<number> {
    return await ProviderExtensionRecordModel.count() || 0;
  }

  public static async find(providerExtensionRecordIndex: number): Promise<ProviderExtensionRecord> {
    const providerExtensionRecords: ProviderExtensionRecord[] = await ProviderExtensionRecordModel.all() as ProviderExtensionRecord[];
    return providerExtensionRecords[providerExtensionRecordIndex];
  }
}
