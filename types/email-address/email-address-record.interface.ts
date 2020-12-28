import EmailAddress from './email-address.interface.ts';

export default interface EmailAddressRecord {
  readonly providerIdentifier: string;
  readonly emailAddress: EmailAddress;
}
