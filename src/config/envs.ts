import 'dotenv/config';
import * as joi from 'joi';

//? dotenv.config({ path: 'apps/ms-usuarios/deploy/.env' });

interface EnvVars {
  PORT: number;
  DATABASE_URL: string;
  NATS_SERVERS: string[]; //Valiacion del los URL[] Nats
  JWT_SECRET: string;
  ADMIN_PASSWORD: string;
  ADMIN_EMAIL: string;

  // QUESTION: Es necesario validar esto ⬇ ?
  DB_NAME: string;
  DB_USERNAME: string;
  DB_PASSWORD: string;
  DB_HOST: string;
  DB_PORT: number;
}

// ESQUEMA DE VALIDACION:
// Joi, se usa para validar "datos internos en ejecucion", es como el objeto/interfaz de  las variables de entorno
const envsSchema = joi
  .object({
    PORT: joi.number().required(),
    DATABASE_URL: joi.string().required(),

    NATS_SERVERS: joi.array().items(joi.string()).required(),
    //Se esta SOBREescribiendo la propiedad NATS_SERVERS, sacandola de ...process.env, con el split, pasandola a un array
    JWT_SECRET: joi.string().required(),
    ADMIN_PASSWORD: joi.string().required(),
    ADMIN_EMAIL: joi.string().required(),
  })
  .unknown(true);

const { error, value } = envsSchema.validate({
  ...process.env,
  NATS_SERVERS: process.env.NATS_SERVERS?.split(','), //split: para dividir los url en un arreglo
  //Se esta SOBREescribiendo la propiedad NATS_SERVERS, sacandola de ...process.env, con el split, pasandola a un array
});

if (error) {
  throw new Error(`Config validation error: ${error.message}`);
}

const envVars: EnvVars = value;

export const envs = {
  port: envVars.PORT,
  databaseUrl: envVars.DATABASE_URL,
  natsServers: envVars.NATS_SERVERS,
  jwtSecret: envVars.JWT_SECRET,
  adminSecret: envVars.ADMIN_PASSWORD,
  adminEmail: envVars.ADMIN_EMAIL,
};

/* 
  La validacion es NECESARIA:
  por que las variables de entorno, son DATOS EXTERNOS (no confiables), que necesitan ser verificados antes de
  usarlos en la aplicacion, sin la validacion, se genera un riesgo de la seguridad y estabilidad de la aplicacion.
*/
