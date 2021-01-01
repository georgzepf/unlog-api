import Repository from '../../types/repository.interface.ts';
import ProviderExtensionRecord from '../../types/provider-extension/provider-extension-record.interface.ts';
import ProviderExtensionRecordModel from '../models/provider-extension-record.model.ts';

export default class ProviderExtensionRepository implements Repository<ProviderExtensionRecord> {
  public async count(): Promise<number> {
    return await ProviderExtensionRecordModel.count() || 0;
  }

  public async findByIndex(providerExtensionRecordIndex: number): Promise<ProviderExtensionRecord> {
    const providerExtensionRecords: ProviderExtensionRecord[] = await ProviderExtensionRecordModel.all() as ProviderExtensionRecord[];
    return providerExtensionRecords[providerExtensionRecordIndex];
  }

  public async findByIdentifier(providerExtensionRecordIdentifier: string): Promise<ProviderExtensionRecord> {
    const providerExtensionRecordIdentifierQuery: { providerIdentifier: string; } = { providerIdentifier: providerExtensionRecordIdentifier };
    const unresolvedProviderExtensionRecords: typeof ProviderExtensionRecordModel = ProviderExtensionRecordModel.where(providerExtensionRecordIdentifierQuery);
    const [ resolvedProviderExtensionRecord ]: ProviderExtensionRecord[] = await unresolvedProviderExtensionRecords.get() as ProviderExtensionRecord[];
    return resolvedProviderExtensionRecord;
  }

  public async updateModified(modifiedProviderExtensionRecord: ProviderExtensionRecord): Promise<ProviderExtensionRecord> {
    return await modifiedProviderExtensionRecord.update();
  }
}
