import EmailAddressRecord from '../email-address/email-address-record.interface.ts';

export default interface EmailAddressRequestBody {
  readonly data: {
    readonly currentDomain: string;
    readonly failedEmailAddressRecords: EmailAddressRecord[];
  };
}
