import { IConfig } from './../src/models/IConfig.model';
const path = require('path');

export const config: IConfig = {
  DBSERVICE: {
    mongoConnectionString:
      'mongodb+srv://devdb:devdbauth@cluster0.jvvsy.mongodb.net/buyersCartDB?retryWrites=true&w=majority'
  },
  APP_LEVEL_CONFIG: {
    port: 8200,
    enableUIStaticFolder: false,
    environment: 'development',
    whitelist: 'http://localhost:3015',
    secretKey: 'aisohd*!(*@NASJDSADasodjasdG(*@!&#ashd',
    authAppPrefixURL: '/api/v1',
    PrefixURL: '/auth/api/v1',
    rootDir: path.join(__dirname, '../')
  }
};
