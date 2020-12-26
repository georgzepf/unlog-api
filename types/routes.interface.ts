export enum RoutePaths {
  providerExtension = '/provider-extension',
  emailAddress = '/email-address'
}

export interface Routes {
  readonly path: RoutePaths;
  readonly subRoutes: Partial<Record<keyof typeof RoutePaths, Partial<Routes>>>;
}
