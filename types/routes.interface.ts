export default interface Routes {
  [key: string]: Route & PrefixRoute;
}

interface Route {
  get?: string;
}

interface PrefixRoute {
  prefix?: string;
  subRoutes?: {
    [key: string]: Route & PrefixRoute;
  };
}
