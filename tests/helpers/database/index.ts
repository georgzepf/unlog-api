import Database from '../../../lib/database.ts';
import TestingPERModel from './models/testing-per.model.ts';

export default class TestingDatabase extends Database {
  constructor() {
    super();
  }

  public async ping(): Promise<void> {
    await this.mongoDatabase.ping();
  }

  public async linkDatabaseModels(): Promise<void> {
    await super.linkDatabaseModels();
  }

  public async linkDatabaseTestingPERModels(): Promise<void> {
    this.mongoDatabase.link([ TestingPERModel ]);
    await this.mongoDatabase.sync({ drop: true });
  }

  public async feedTestingPERs(): Promise<void> {
    await TestingPERModel.create({
      providerIdentifier: 'Provider1Com',
      providerDomains: JSON.stringify([
        'provider1-domain1.com',
        'provider1-domain2.com',
        'provider1-domain3.com',
        'provider1-domain4.com'
      ]),
      domainBlacklist: JSON.stringify([
        {
          domain: 'blacklisted-domain1.com',
          providerDomains: [ 'provider1-domain1.com', 'provider1-domain4.com' ]
        },
        {
          domain: 'blacklisted-domain2.com',
          providerDomains: [ 'provider1-domain1.com', 'provider1-domain2.com' ]
        }
      ])
    });

    await TestingPERModel.create({
      providerIdentifier: 'Provider2Com',
      providerDomains: JSON.stringify([
        'provider2-domain1.com',
        'provider2-domain2.com',
        'provider2-domain3.com',
        'provider2-domain4.com',
        'provider2-domain5.com',
        'provider2-domain6.com'
      ]),
      domainBlacklist: JSON.stringify([
        {
          domain: 'blacklisted-domain1.com',
          providerDomains: [ 'provider2-domain4.com', 'provider2-domain5.com', 'provider2-domain6.com' ]
        },
        {
          domain: 'blacklisted-domain3.com',
          providerDomains: [ 'provider2-domain2.com' ]
        }
      ])
    });
  }

  public async close(): Promise<void> {
    await this.mongoDatabase.close();
  }
}
