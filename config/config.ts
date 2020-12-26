import { config } from 'https://deno.land/x/dotenv/mod.ts';
import Routes from '../types/routes.interface.ts';

config({ export: true, path: '.env.local' });

export const port: number = parseInt((Deno.env.get('PORT') as string));
export const mongoUri: string = (Deno.env.get('MONGO_URI') as string);
export const mongoDb: string = (Deno.env.get('MONGO_DB') as string);

export const routes: Routes = {
  providerExtension: {
    prefix: '/provider-extension',
    subRoutes: {
      emailAddress: {
        get: '/email-address'
      }
    }
  }
};

export const providerExtensionRecordTable: string = 'provider_extension_records';
