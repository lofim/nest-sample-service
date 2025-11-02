import z from 'zod';

const booleanSchema = z
  .string()
  .optional()
  .transform((val) => val === 'true')
  .default(false);

const configSchema = z.object({
  PORT: z.coerce.number().int().min(1).optional().default(3000),
  LOG_FORMAT_JSON: booleanSchema,

  DATABASE_HOST: z.string().nonempty().nonoptional(),
  DATABASE_PORT: z.coerce.number().optional().default(5432),
  DATABASE_DB: z.string().nonempty().nonoptional(),
  DATABASE_USER: z.string().nonempty().nonoptional(),
  DATABASE_PASSWORD: z.string().nonempty().nonoptional(),
  DATABASE_POOL_MIN: z.coerce.number().optional().default(2),
  DATABASE_POOL_MAX: z.coerce.number().optional().default(10),

  AUTH_ALGORITHM: z.enum(['RS256', 'RS512']).default('RS256'),
  AUTH_AUDIENCE: z.string().nonoptional(),
  AUTH_ISSUER: z.string().nonoptional(),
  AUTH_JWKS_URI: z.string().nonoptional(),

  FEATURE_TODO_ENABLED: booleanSchema,
  FEATURE_HEALTH_ENABLED: booleanSchema,
});

const validatedEnv = z.parse(configSchema, process.env);

console.log('Validated env: ', validatedEnv);

export default {
  application: {
    port: validatedEnv.PORT,
    logFormatJson: validatedEnv.LOG_FORMAT_JSON,
  },
  database: {
    host: validatedEnv.DATABASE_HOST,
    port: validatedEnv.DATABASE_PORT,
    database: validatedEnv.DATABASE_DB,
    user: validatedEnv.DATABASE_USER,
    password: validatedEnv.DATABASE_PASSWORD,
    min: validatedEnv.DATABASE_POOL_MIN,
    max: validatedEnv.DATABASE_POOL_MAX,
  },
  feature: {
    todo: validatedEnv.FEATURE_TODO_ENABLED,
    health: validatedEnv.FEATURE_HEALTH_ENABLED,
  },
  auth: {
    algorithm: validatedEnv.AUTH_ALGORITHM,
    audience: validatedEnv.AUTH_AUDIENCE,
    issuer: validatedEnv.AUTH_ISSUER,
    jkwsUri: validatedEnv.AUTH_JWKS_URI,
  },
};
