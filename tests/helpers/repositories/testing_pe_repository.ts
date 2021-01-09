import Repository from "../../../types/repository_interface.ts";
import ProviderExtensionRecordSchema from "../../../lib/schemas/provider_extension_record_schema.ts";
import { delay } from "../../../deps.ts";
import { testingPERs } from "../../testdata/testing_per_testdata.ts";

export default class TestingPERepository implements Repository<ProviderExtensionRecordSchema> {
  public async count(): Promise<number> {
    await delay(10);
    return testingPERs.length;
  }

  public async findByIndex(testingPERIndex: number): Promise<ProviderExtensionRecordSchema> {
    await delay(10);
    return testingPERs[testingPERIndex] as ProviderExtensionRecordSchema;
  }

  public async findByIdentifier(testingPERIdentifier: string): Promise<ProviderExtensionRecordSchema | undefined> {
    await delay(10);
    return testingPERs.filter(testingPER => testingPER.providerIdentifier === testingPERIdentifier)[0] as ProviderExtensionRecordSchema;
  }

  public async updateModified(modifiedTestingPER: ProviderExtensionRecordSchema): Promise<void> {
    await delay(10);
    testingPERs.filter(testingPER => testingPER.providerIdentifier === modifiedTestingPER.providerIdentifier)[0] = modifiedTestingPER;
  }
}
