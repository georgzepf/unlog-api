import { RouterContext } from 'https://deno.land/x/oak/mod.ts';

export default abstract class BaseController {
  protected send<BodyType>(context: RouterContext, status: number, body: BodyType): void {
    context.response.status = status;
    context.response.body = { data: body };
  }

  protected error(context: RouterContext, status: number, error: Error): void {
    context.response.status = status;
    context.response.body = {
      error: {
        name: error.name,
        message: error.message
      }
    };
  }
}
