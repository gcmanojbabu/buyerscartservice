import { IConfig } from './../src/models/IConfig.model';

export const config: IConfig = {
  DBSERVICE: {
    mongoConnectionString:
      'mongodb+srv://billingAppDev:y9MQiqzAA4YxUOjh@billingcluster.55rmy.mongodb.net/billingWebApp?retryWrites=true&w=majority'
  },
  APP_LEVEL_CONFIG: {
    port: 8200,
    enableUIStaticFolder: false,
    environment: 'development',
    whitelist: 'http://localhost:3015',
    secretKey: 'aisohd*!(*@NASJDSADasodjasdG(*@!&#ashd',
    appPrefixURL: '/code-shades/billing-app/identity-services/api/v1'
  }
};
