import ProviderExtensionRecordModel from '../../../../lib/models/provider-extension-record.model.ts';
import { providerExtensionRecordTable } from '../../../../config/config.ts';

export default class TestingPERModel extends ProviderExtensionRecordModel {
  static table = providerExtensionRecordTable + '_testing';
}
