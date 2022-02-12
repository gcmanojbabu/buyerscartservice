export interface IConfig {
    DBSERVICE: {
        mongoConnectionString: string;
    },
    APP_LEVEL_CONFIG: {
        port: number;
        environment: "production" | 'development' | 'staging';
        enableUIStaticFolder: boolean;
        whitelist: string;
        secretKey: string;
        appPrefixURL: string;
        // rootDir: string;
    }
}
