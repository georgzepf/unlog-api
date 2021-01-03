import { config } from "../deps.ts";
import { Routes, RoutePaths } from "../types/routes_interface.ts";

config({ export: true, path: ".env.local" });

export const serverPort: number = parseInt(Deno.env.get("SERVER_PORT")!);

export const mongodbHost: string = Deno.env.get("MONGODB_HOST")!;
export const mongodbPort: number = parseInt(Deno.env.get("MONGODB_PORT")!);
export const mongodbDatabase: string = Deno.env.get("MONGODB_DATABASE")!;
export const mongodbPERCollection: string = Deno.env.get("MONGODB_PER_COLLECTION")!;

export const providerExtensionRoutes: Routes = {
  path: RoutePaths.PROVIDER_EXTENSION,
  subRoutes: {
    EMAIL_ADDRESS: {
      path: RoutePaths.EMAIL_ADDRESS,
      subRoutes: {}
    }
  }
};
