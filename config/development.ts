import { IConfig } from './../src/models/IConfig.model';
const path = require('path');

export const config: IConfig = {
  DBSERVICE: {
    mongoConnectionString:
      'mongodb+srv://devdb:devdbauth@cluster0.jvvsy.mongodb.net/buyersCartDB?retryWrites=true&w=majority'  //dev
    // 'mongodb+srv://devdb:devdbauth@cluster0.jvvsy.mongodb.net/buyersCartDBProd?retryWrites=true&w=majority' //prod
  },
  APP_LEVEL_CONFIG: {
    port: 8200,
    enableUIStaticFolder: false,
    environment: 'development',
    whitelist: '*',
    secretKey: 'aisohd*!(*@NASJDSADasodjasdG(*@!&#ashd',
    prefixURL: '/api/v1',
    authAppPrefixURL: '/api/v1/auth',
    productAppPrefixURL: '/api/v1/product',
    rootDir: path.join(__dirname, '../'),
    productDir: path.join(__dirname, '../public/files/productImagesDev'),  //dev
    // productDir: path.join(__dirname, '../public/files/productImages'), //prod
  },
  // baseUrl: 'http://localhost:8200'
  baseUrl: 'http://192.168.1.12:8200'
};

