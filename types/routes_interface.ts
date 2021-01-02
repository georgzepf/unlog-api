export enum RoutePaths {
  PROVIDER_EXTENSION = '/provider-extension',
  EMAIL_ADDRESS = '/email-address'
}

export interface Routes {
  readonly path: RoutePaths;
  readonly subRoutes: Partial<Record<keyof typeof RoutePaths, Routes>>;
}
