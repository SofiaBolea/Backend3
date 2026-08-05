import 'dotenv/config';

export const env = {
    port: Number(process.env.PORT) || 8080,
    nodeEnv: process.env.NODE_ENV || 'development',
    storeName: process.env.STORE_NAME || 'pet_adoptions',
    maintenance: process.env.MAINTENANCE === 'true',
    workers: Number(process.env.CLUSTER_WORKERS) || 2,
    isProd: process.env.NODE_ENV === 'production',
    isTest: process.env.NODE_ENV === 'testing' || process.env.NODE_ENV === 'test',
    mongoUri: process.env.MONGO_URI,
    mongoUriTest: process.env.MONGO_URI_TEST || 'mongodb://localhost:27017/coder_ecommerce_test',
    seedDb: process.env.SEED_DB === 'true',
    jwtSecret: process.env.JWT_SECRET || 'dev-secret-key',
    jwtExpireIn: process.env.JWT_EXPIRES_IN || '1h'
};
