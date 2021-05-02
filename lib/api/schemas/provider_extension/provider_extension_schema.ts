export const providerExtensionGraphQLTypeDefinitions: string = `
  type ProviderExtension {
    _empty: String
  }
  
  extend type Query {
    providerExtension: ProviderExtension!
  }
`;
