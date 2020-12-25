import BaseController from './base/base.controller.ts';
import { RouterContext } from 'https://deno.land/x/oak/mod.ts';

export default class ProviderExtensionController extends BaseController {
  constructor() {
    super();
  }

  public requestEmailAddress(context: RouterContext): void {
    try {
      //
    } catch (error) {
      super.error(context, 500, error);
    }
  }
}
