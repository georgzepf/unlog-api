import { Model, DATA_TYPES } from 'https://raw.githubusercontent.com/zepfgeorg/denodb/master/mod.ts'; // todo replace once merged
import { providerExtensionRecordTable } from '../../config/config.ts';

export default class ProviderExtensionRecordModel extends Model {
  static table = providerExtensionRecordTable;
  static timestamps = true;

  static fields = {
    _id: { primaryKey: true },
    providerIdentifier: DATA_TYPES.STRING,
    providerDomains: DATA_TYPES.JSON,
    domainBlacklist: DATA_TYPES.JSON
  };

  static defaults = {
    domainBlacklist: JSON.stringify([])
  };
}
