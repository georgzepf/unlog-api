import TestingPERepository from "../../tests/helpers/repositories/testing_pe_repository.ts";
import ProviderExtensionService from "./provider_extension_service.ts";
import EmailAddressRecord from "../../types/email_address/email_address_record_interface.ts";
import ProviderExtensionRecordSchema from "../schemas/provider_extension_record_schema.ts";
import { assert, assertArrayIncludes, assertEquals, assertMatch, assertNotEquals } from "../../deps.ts";
import {
  blacklistedTestingEmailAddressRequestBody,
  knownFailedTestingEmailAddressRequestBody,
  plainTestingEmailAddressRequestBody,
  testingPERs,
  unknownFailedTestingEmailAddressRequestBody
} from "../../tests/testdata/testing_per_testdata.ts";

Deno.test({
  name: "ProviderExtensionService buildEmailAddressRecord method with no body parameters",
  fn: async (): Promise<void> => {
    const testingPERepository: TestingPERepository = new TestingPERepository();
    const providerExtensionService: ProviderExtensionService = new ProviderExtensionService();

    const builtEmailAddressRecord: EmailAddressRecord =
      await providerExtensionService.buildEmailAddressRecord(plainTestingEmailAddressRequestBody, testingPERepository);

    const associatedTestingPER: Pick<ProviderExtensionRecordSchema, "providerIdentifier" | "providerDomains" | "domainBlacklist"> =
      testingPERs.filter(testingPER => testingPER.providerIdentifier === builtEmailAddressRecord.providerIdentifier)[0];

    assert(associatedTestingPER);
    assertMatch(builtEmailAddressRecord.emailAddress.identifier, new RegExp("^[a-z0-9]{1,13}$"));
    assertArrayIncludes(associatedTestingPER.providerDomains, [ builtEmailAddressRecord.emailAddress.providerDomain ]);
  }
});

Deno.test({
  name: "ProviderExtensionService buildEmailAddressRecord method with blacklisted domain as currentDomain",
  fn: async function test(): Promise<void> {
    const testingPERepository: TestingPERepository = new TestingPERepository();
    const providerExtensionService: ProviderExtensionService = new ProviderExtensionService();

    const builtEmailAddressRecord: EmailAddressRecord =
      await providerExtensionService.buildEmailAddressRecord(blacklistedTestingEmailAddressRequestBody, testingPERepository);

    if (builtEmailAddressRecord.providerIdentifier !== testingPERs[0].providerIdentifier) {
      await test();
      return;
    }

    const associatedTestingPER: Pick<ProviderExtensionRecordSchema, "providerIdentifier" | "providerDomains" | "domainBlacklist"> =
      testingPERs.filter(testingPER => testingPER.providerIdentifier === builtEmailAddressRecord.providerIdentifier)[0];

    assert(associatedTestingPER);
    assertMatch(builtEmailAddressRecord.emailAddress.identifier, new RegExp("^[a-z0-9]{1,13}$"));
    assertEquals(builtEmailAddressRecord.emailAddress.providerDomain, associatedTestingPER.providerDomains[3]);
  }
});

Deno.test({
  name: "ProviderExtensionService buildEmailAddressRecord method with known failedEmailAddressRecord domain",
  fn: async function test(): Promise<void> {
    const testingPERepository: TestingPERepository = new TestingPERepository();
    const providerExtensionService: ProviderExtensionService = new ProviderExtensionService();

    const builtEmailAddressRecord: EmailAddressRecord =
      await providerExtensionService.buildEmailAddressRecord(knownFailedTestingEmailAddressRequestBody, testingPERepository);

    if (builtEmailAddressRecord.providerIdentifier !== testingPERs[1].providerIdentifier) {
      await test();
      return;
    }

    const associatedTestingPER: Pick<ProviderExtensionRecordSchema, "providerIdentifier" | "providerDomains" | "domainBlacklist"> =
      testingPERs.filter(testingPER => testingPER.providerIdentifier === builtEmailAddressRecord.providerIdentifier)[0];

    assert(associatedTestingPER);
    assertMatch(builtEmailAddressRecord.emailAddress.identifier, new RegExp("^[a-z0-9]{1,13}$"));
    assertNotEquals(builtEmailAddressRecord.emailAddress.providerDomain, associatedTestingPER.providerDomains[3]);

    assertArrayIncludes(associatedTestingPER.domainBlacklist[1].providerDomains, [ associatedTestingPER.providerDomains[3] ]);
  }
});

Deno.test({
  name: "ProviderExtensionService buildEmailAddressRecord method with unknown failedEmailAddressRecord domain",
  fn: async function test(): Promise<void> {
    const testingPERepository: TestingPERepository = new TestingPERepository();
    const providerExtensionService: ProviderExtensionService = new ProviderExtensionService();

    const builtEmailAddressRecord: EmailAddressRecord =
      await providerExtensionService.buildEmailAddressRecord(unknownFailedTestingEmailAddressRequestBody, testingPERepository);

    if (builtEmailAddressRecord.providerIdentifier !== testingPERs[1].providerIdentifier) {
      await test();
      return;
    }

    const associatedTestingPER: Pick<ProviderExtensionRecordSchema, "providerIdentifier" | "providerDomains" | "domainBlacklist"> =
      testingPERs.filter(testingPER => testingPER.providerIdentifier === builtEmailAddressRecord.providerIdentifier)[0];

    assert(associatedTestingPER);
    assertMatch(builtEmailAddressRecord.emailAddress.identifier, new RegExp("^[a-z0-9]{1,13}$"));
    assertNotEquals(builtEmailAddressRecord.emailAddress.providerDomain, associatedTestingPER.providerDomains[5]);

    assertEquals(associatedTestingPER.domainBlacklist[2].domain, unknownFailedTestingEmailAddressRequestBody.data.currentDomain);
    assertArrayIncludes(associatedTestingPER.domainBlacklist[2].providerDomains, [ associatedTestingPER.providerDomains[5] ]);
  }
});
