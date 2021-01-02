import EmailAddress from './email_address_interface.ts';

export default interface EmailAddressRecord {
  readonly providerIdentifier: string;
  readonly emailAddress: EmailAddress;
}
