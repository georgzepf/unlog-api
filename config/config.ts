import { config } from 'https://deno.land/x/dotenv/mod.ts';
import Routes from '../types/routes.interface.ts';

config({ export: true, path: '.env.local' });

export const port: number = parseInt(Deno.env.get('PORT') as string);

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
