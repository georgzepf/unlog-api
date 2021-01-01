import { config } from 'https://deno.land/x/dotenv/mod.ts';
import { Routes, RoutePaths } from '../types/routes.interface.ts';

config({ export: true, path: '.env.local' });

export const port: number = parseInt(Deno.env.get('PORT')!);
export const mongoUri: string = Deno.env.get('MONGO_URI')!;
export const mongoDb: string = Deno.env.get('MONGO_DB')!;

export const providerExtensionRecordTable: string = Deno.env.get('MONGO_PER_TABLE') || 'provider_extension_records';

export const providerExtensionRoutes: Routes = {
  path: RoutePaths.PROVIDER_EXTENSION,
  subRoutes: {
    EMAIL_ADDRESS: {
      path: RoutePaths.EMAIL_ADDRESS,
      subRoutes: {}
    }
  }
};
