import 'https://deno.land/x/dotenv/load.ts';

export const port: number = parseInt(Deno.env.get('PORT') as string);
