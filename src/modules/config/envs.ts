import 'dotenv/config';
import * as joi from 'joi';
import { EnvVars } from './config.interface';

const envSchema = joi
  .object({
    // General
    PORT: joi.number().default(3000),
    HOST: joi.string().default('localhost'),
    BASE_URL: joi.string().uri().required(),

    // Secrets
    JWT_SECRET: joi.string().required(),

    // Database (Mongo Connection)
    DATABASE_URL: joi.string().required(),
    
    MONGO_ROOT_USER: joi.string().optional(),
    MONGO_ROOT_PASSWORD: joi.string().optional(),
    MONGO_DB_NAME: joi.string().optional(),
  })
  .unknown(true);

const result = envSchema.validate(process.env);
const error = result.error;

if (error) {
  throw new Error(`Config validation error: ${error.message}`);
}

const value = result.value as EnvVars;

export const envs = {
  port: value.PORT,
  host: value.HOST,
  baseUrl: value.BASE_URL,
  
  jwtSecret: value.JWT_SECRET,
  adminSecret: value.ADMIN_SECRET,
  
  databaseUrl: value.DATABASE_URL,
};