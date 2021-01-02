import EmailAddressRecord from '../email_address/email_address_record_interface.ts';

export default interface EmailAddressRequestBody {
  readonly data: {
    readonly currentDomain: string;
    readonly failedEmailAddressRecords: EmailAddressRecord[];
  };
}
