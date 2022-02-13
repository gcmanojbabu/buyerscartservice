import { IConfig } from './../src/models/IConfig.model';

export const config: IConfig = {
  DBSERVICE: {
    mongoConnectionString:
      'mongodb+srv://biojenikDev:Md1BwVogO0nnukeK@devcluster.6paxw.mongodb.net/dev?retryWrites=true&w=majority'
  },
  APP_LEVEL_CONFIG: {
    port: 8081,
    environment: 'staging',
    enableUIStaticFolder: true,
    whitelist: 'http://localhost:3015',
    secretKey: 'aisohd*!(*@NASJDSADasodjasdG(*@!&#ashd',
    authAppPrefixURL: '/code-shades/billing-app/identity-services/api/v1'
  }
};
