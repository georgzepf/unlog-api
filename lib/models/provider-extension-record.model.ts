import { Model, DATA_TYPES } from 'https://deno.land/x/denodb/mod.ts';
import { providerExtensionRecordTable } from '../../config/config.ts';

export default class ProviderExtensionRecordModel extends Model {
  static table = providerExtensionRecordTable;
  static timestamps = true;

  static fields = {
    _id: { primaryKey: true },
    emailAddressRequestUrl: DATA_TYPES.STRING,
    urlBlacklist: DATA_TYPES.JSON
  };

  static defaults = {
    urlBlacklist: JSON.stringify([])
  };
}
