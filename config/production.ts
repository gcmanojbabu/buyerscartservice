import { IConfig } from './../src/models/IConfig.model';

export const config: IConfig = {
  DBSERVICE: {
    mongoConnectionString:
      'mongodb+srv://billingAppDev:y9MQiqzAA4YxUOjh@billingcluster.55rmy.mongodb.net/billingWebApp?retryWrites=true&w=majority'
  },
  APP_LEVEL_CONFIG: {
    port: 8501,
    enableUIStaticFolder: false,
    environment: 'production',
    whitelist: 'https://billing-indentity-service.herokuapp.com',
    secretKey: 'aisasdjsadjoi765&^*&^asd*@!&#ashd',
    prefixURL: '/api/v1'
    authAppPrefixURL: '/code-shades/billing-app/identity-services/api/v1',

  }
};
