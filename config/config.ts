import 'https://deno.land/x/dotenv/load.ts';
import Routes from '../types/routes.interface.ts';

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
