import ProviderExtensionRecordModel from '../models/provider-extension-record.model.ts';
import ProviderExtensionRecord from '../../types/provider-extension/provider-extension-record.interface.ts';

export default class ProviderExtensionRepository {
  private readonly providerExtensionRecordModel: typeof ProviderExtensionRecordModel;

  constructor(providerExtensionRecordModel: typeof ProviderExtensionRecordModel) {
    this.providerExtensionRecordModel = providerExtensionRecordModel;
  }

  public async count(): Promise<number> {
    return await this.providerExtensionRecordModel.count() || 0;
  }

  public async findByIndex(providerExtensionRecordIndex: number): Promise<ProviderExtensionRecord> {
    const providerExtensionRecords: ProviderExtensionRecord[] = await this.providerExtensionRecordModel.all() as ProviderExtensionRecord[];
    return providerExtensionRecords[providerExtensionRecordIndex];
  }

  public async findByIdentifier(providerExtensionRecordIdentifier: string): Promise<ProviderExtensionRecord> {
    const providerExtensionRecordIdentifierQuery: { providerIdentifier: string } = { providerIdentifier: providerExtensionRecordIdentifier };
    const unresolvedProviderExtensionRecords: typeof ProviderExtensionRecordModel = this.providerExtensionRecordModel.where(providerExtensionRecordIdentifierQuery);
    const [ resolvedProviderExtensionRecord ]: ProviderExtensionRecord[] = await unresolvedProviderExtensionRecords.get() as ProviderExtensionRecord[];
    return resolvedProviderExtensionRecord;
  }

  public static async updateModified(modifiedProviderExtensionRecord: ProviderExtensionRecord): Promise<ProviderExtensionRecord> {
    return await modifiedProviderExtensionRecord.update();
  }
}
