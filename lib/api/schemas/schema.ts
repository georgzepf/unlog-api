import type { IExecutableSchemaDefinition } from "../../../deps.ts";
import { makeExecutableSchema } from "../../../deps.ts";
import { providerExtensionGraphQLTypeDefinitions } from "./provider_extension/provider_extension_schema.ts";
import { emailAddressRecordGraphQLTypeDefinitions } from "./provider_extension/email_address_record_schema.ts";

const graphQLTypeDefinitions: string = `
  type Query {
    _empty: String
  }
`;

export const graphQLSchema: IExecutableSchemaDefinition = makeExecutableSchema({
  typeDefs: [ graphQLTypeDefinitions, providerExtensionGraphQLTypeDefinitions, emailAddressRecordGraphQLTypeDefinitions ]
});
