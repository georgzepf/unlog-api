import { config } from 'https://deno.land/x/dotenv/mod.ts';
import { Routes, RoutePaths } from '../types/routes.interface.ts';

config({ export: true, path: '.env.local' });

export const port: number = parseInt((Deno.env.get('PORT') as string));
export const mongoUri: string = (Deno.env.get('MONGO_URI') as string);
export const mongoDb: string = (Deno.env.get('MONGO_DB') as string);

export const providerExtensionRoutes: Routes = {
  path: RoutePaths.providerExtension,
  subRoutes: {
    emailAddress: {
      path: RoutePaths.emailAddress
    }
  }
};

export const providerExtensionRecordTable: string = 'provider_extension_records';
