import { providerExtensionRoutes } from "../../../config/config.ts";
import TestingDatabase from "../../helpers/testing_database.ts";
import TestingServer from "../../helpers/testing_server.ts";
import { plainTestingEmailAddressRequestBody } from "../../testdata/testing_per_testdata.ts";
import { assert, IResponse, superdeno } from "../../../deps.ts";
import EmailAddressRecord from "../../../types/email_address/email_address_record_interface.ts";

Deno.test({
  name: `GET ${providerExtensionRoutes.path + providerExtensionRoutes.subRoutes.EMAIL_ADDRESS?.path} with valid requestBody`,
  fn: async (): Promise<void> => {
    const testingDatabase: TestingDatabase = new TestingDatabase();
    await testingDatabase.connect();
    testingDatabase.configureDatabaseModels();
    await testingDatabase.emptyPERCollection();
    await testingDatabase.feedTestingPERs();

    const testingServer: TestingServer = new TestingServer();
    testingServer.server.addEventListener("listen", async (
      { hostname, port, secure }: { hostname?: string; port: number; secure: boolean; }
    ): Promise<void> => {
      const protocol: string = secure ? "https" : "http";
      const host: string = hostname || "127.0.0.1";

      await superdeno(`${protocol}://${host}:${port}`)
        .get(providerExtensionRoutes.path + providerExtensionRoutes.subRoutes.EMAIL_ADDRESS?.path)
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
      testingDatabase.close();
    });

    await testingServer.start();
  }
});

Deno.test({
  name: `GET ${providerExtensionRoutes.path + providerExtensionRoutes.subRoutes.EMAIL_ADDRESS?.path} with invalid requestBody`,
  fn: async (): Promise<void> => {
    const testingDatabase: TestingDatabase = new TestingDatabase();
    await testingDatabase.connect();
    testingDatabase.configureDatabaseModels();
    await testingDatabase.emptyPERCollection();
    await testingDatabase.feedTestingPERs();

    const testingServer: TestingServer = new TestingServer();
    testingServer.server.addEventListener("listen", async (
      { hostname, port, secure }: { hostname?: string; port: number; secure: boolean; }
    ): Promise<void> => {
      const protocol: string = secure ? "https" : "http";
      const host: string = hostname || "127.0.0.1";

      await superdeno(`${protocol}://${host}:${port}`)
        .get(providerExtensionRoutes.path + providerExtensionRoutes.subRoutes.EMAIL_ADDRESS?.path)
        .send(JSON.stringify({}))
        .expect(500);

      testingServer.abort();
      testingDatabase.close();
    });

    await testingServer.start();
  }
});
