export interface EnvVars {
  // General
  PORT: number;
  HOST: string;
  BASE_URL: string;

  // Security
  JWT_SECRET: string;
  ADMIN_SECRET: string;

  // Database
  DATABASE_URL: string;
  
  //Mongo
  MONGO_ROOT_USER?: string;
  MONGO_ROOT_PASSWORD?: string;
  MONGO_DB_NAME?: string;
}