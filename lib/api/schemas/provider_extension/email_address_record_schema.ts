export const emailAddressRecordGraphQLTypeDefinitions: string = `
  type EmailAddressRecord {
    providerIdentifier: String!
    emailAddress: EmailAddress!
  }
  
  type EmailAddress {
    identifier: String!
    providerDomain: String!
  }
  
  input EmailAddressRecordInput {
    currentDomain: String!
    failedEmailAddressRecords: [EmailAddressRecord]!
  }
  
  extend type ProviderExtension {
    emailAddressRecord(input: EmailAddressRecordInput!): EmailAddressRecord!
  }
`;
