import { providerExtensionRoutes } from '../../../config/config.ts';
import TestingDatabase from '../../helpers/testing-database.ts';
import TestingServer from '../../helpers/testing-server.ts';
import { Routes } from '../../../types/routes.interface.ts';
import { plainTestingEmailAddressRequestBody } from '../../data/testing-per.data.ts';
import { assert, superdeno, IResponse } from '../../../deps.ts';
import EmailAddressRecord from '../../../types/email-address/email-address-record.interface.ts';

Deno.test({
  name: `GET ${providerExtensionRoutes.path + providerExtensionRoutes.subRoutes.EMAIL_ADDRESS?.path} with valid requestBody`,
  fn: async (): Promise<void> => {
    const testingDatabase: TestingDatabase = new TestingDatabase();
    await testingDatabase.dropLinkDatabasePERModel();
    await testingDatabase.feedTestingPERs();

    const testingServer: TestingServer = new TestingServer();
    testingServer.server.addEventListener('listen', async (
      { hostname, port, secure }: { hostname?: string; port: number; secure: boolean; }
    ): Promise<void> => {
      const protocol: string = secure ? 'https' : 'http';
      const host: string = hostname || '127.0.0.1';
      const { path: providerExtensionPath, subRoutes: { EMAIL_ADDRESS: emailAddress } }: Routes = providerExtensionRoutes;

      await superdeno(`${protocol}://${host}:${port}`)
        .get(providerExtensionPath + emailAddress?.path)
        .send(JSON.stringify(plainTestingEmailAddressRequestBody))
        .expect(200)
        .expect((response: IResponse): void => {
          assert(response.body.data);

          const receivedEmailAddressRecord: EmailAddressRecord = response.body.data;

          assert(receivedEmailAddressRecord.providerIdentifier);
          assert(receivedEmailAddressRecord.emailAddress.identifier);
          assert(receivedEmailAddressRecord.emailAddress.providerDomain);
        });

      testingServer.abort();
      await testingDatabase.close();
    });

    await testingServer.start();
  }
});

Deno.test({
  name: `GET ${providerExtensionRoutes.path + providerExtensionRoutes.subRoutes.EMAIL_ADDRESS?.path} with invalid requestBody`,
  fn: async (): Promise<void> => {
    const testingDatabase: TestingDatabase = new TestingDatabase();
    await testingDatabase.dropLinkDatabasePERModel();
    await testingDatabase.feedTestingPERs();

    const testingServer: TestingServer = new TestingServer();
    testingServer.server.addEventListener('listen', async (
      { hostname, port, secure }: { hostname?: string; port: number; secure: boolean; }
    ): Promise<void> => {
      const protocol: string = secure ? 'https' : 'http';
      const host: string = hostname || '127.0.0.1';
      const { path: providerExtensionPath, subRoutes: { EMAIL_ADDRESS: emailAddress } }: Routes = providerExtensionRoutes;

      await superdeno(`${protocol}://${host}:${port}`)
        .get(providerExtensionPath + emailAddress?.path)
        .send(JSON.stringify({}))
        .expect(500);

      testingServer.abort();
      await testingDatabase.close();
    });

    await testingServer.start();
  }
});
