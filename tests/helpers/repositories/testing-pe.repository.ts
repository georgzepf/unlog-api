import Repository from '../../../types/repository.interface.ts';
import ProviderExtensionRecord from '../../../types/provider-extension/provider-extension-record.interface.ts';
import { delay } from 'https://deno.land/std/async/delay.ts';
import { testingPERs } from '../../data/testing-per.data.ts';

export default class TestingPERepository implements Repository<ProviderExtensionRecord> {
  public async count(): Promise<number> {
    await delay(10);
    return testingPERs.length;
  }

  public async findByIndex(testingPERIndex: number): Promise<ProviderExtensionRecord> {
    await delay(10);
    return testingPERs[testingPERIndex] as ProviderExtensionRecord;
  }

  public async findByIdentifier(testingPERIdentifier: string): Promise<ProviderExtensionRecord> {
    await delay(10);
    return testingPERs.filter(testingPER => testingPER.providerIdentifier === testingPERIdentifier)[0] as ProviderExtensionRecord;
  }

  public async updateModified(modifiedTestingPER: ProviderExtensionRecord): Promise<ProviderExtensionRecord> {
    await delay(10);
    return testingPERs.filter(testingPER => testingPER.providerIdentifier === modifiedTestingPER.providerIdentifier)[0] = modifiedTestingPER;
  }
}
