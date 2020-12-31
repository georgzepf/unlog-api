import Repository from '../../types/repository.interface.ts';
import ProviderExtensionRecord from '../../types/provider-extension/provider-extension-record.interface.ts';
import ProviderExtensionRecordModel from '../models/provider-extension-record.model.ts';

export default class ProviderExtensionRepository implements Repository<ProviderExtensionRecord> {
  public async count(providerExtensionRecordModel: typeof ProviderExtensionRecordModel = ProviderExtensionRecordModel): Promise<number> {
    return await providerExtensionRecordModel.count() || 0;
  }

  public async findByIndex(
    providerExtensionRecordIndex: number,
    providerExtensionRecordModel: typeof ProviderExtensionRecordModel = ProviderExtensionRecordModel
  ): Promise<ProviderExtensionRecord> {
    const providerExtensionRecords: ProviderExtensionRecord[] = await providerExtensionRecordModel.all() as ProviderExtensionRecord[];
    return providerExtensionRecords[providerExtensionRecordIndex];
  }

  public async findByIdentifier(
    providerExtensionRecordIdentifier: string,
    providerExtensionRecordModel: typeof ProviderExtensionRecordModel = ProviderExtensionRecordModel
  ): Promise<ProviderExtensionRecord> {
    const providerExtensionRecordIdentifierQuery: { providerIdentifier: string } = { providerIdentifier: providerExtensionRecordIdentifier };
    const unresolvedProviderExtensionRecords: typeof ProviderExtensionRecordModel = providerExtensionRecordModel.where(providerExtensionRecordIdentifierQuery);
    const [ resolvedProviderExtensionRecord ]: ProviderExtensionRecord[] = await unresolvedProviderExtensionRecords.get() as ProviderExtensionRecord[];
    return resolvedProviderExtensionRecord;
  }

  public async updateModified(modifiedProviderExtensionRecord: ProviderExtensionRecord): Promise<ProviderExtensionRecord> {
    return await modifiedProviderExtensionRecord.update();
  }
}
