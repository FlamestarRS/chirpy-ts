import type { MigrationConfig } from "drizzle-orm/migrator";

type APIConfig = {
  fileServerHits: number;
};

type DBConfig = {
  dbURL: string;
  migrationConfig: MigrationConfig;
};

type Config = {
  apiConfig: APIConfig;
  dbConfig: DBConfig;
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
};

const DBConfig: DBConfig = {
  dbURL: envOrThrow("DB_URL"),
  migrationConfig: migrationConfig,
}

export const config: Config = {
  apiConfig: apiConfig,
  dbConfig: DBConfig,
}