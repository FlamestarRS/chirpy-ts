import type { MigrationConfig } from "drizzle-orm/migrator";

type APIConfig = {
  fileServerHits: number;
  platform: string;
  polkaKey: string;
};

type DBConfig = {
  dbURL: string;
  migrationConfig: MigrationConfig;
};

type Config = {
  apiConfig: APIConfig;
  dbConfig: DBConfig;
  secret: string;
}

const migrationConfig: MigrationConfig = {
  migrationsFolder: "./src/db/migrations",
};

process.loadEnvFile();

function envOrThrow(key: string) {
  const value = process.env[key];
  if (!value) {
    throw new Error(`Environment variable ${key} is not set`);
  }
  return value;
}

const apiConfig: APIConfig = {
  fileServerHits: 0,
  platform: envOrThrow("PLATFORM"),
  polkaKey: envOrThrow("POLKA_KEY"),
};

const dbConfig: DBConfig = {
  dbURL: envOrThrow("DB_URL"),
  migrationConfig: migrationConfig,
}

export const config: Config = {
  apiConfig: apiConfig,
  dbConfig: dbConfig,
  secret: envOrThrow("SECRET"),
}