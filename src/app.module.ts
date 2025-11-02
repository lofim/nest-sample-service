import { promises as fs } from 'node:fs';
import path from 'node:path';

import { MiddlewareConsumer, Module, NestModule, Type } from '@nestjs/common';
import { APP_FILTER } from '@nestjs/core';

import { KyselyMigrationFileProvider } from '@anchan828/kysely-migration';
import { KyselyModule } from '@anchan828/nest-kysely';
import * as OpenApiValidator from 'express-openapi-validator';
import { CamelCasePlugin, PostgresDialect } from 'kysely';
import { Pool } from 'pg';
import config from 'src/config';

import { GenericErrorFilter } from './common/filters/generic-error.filter';
import { OpenApiExceptionFilter } from './common/filters/openapi-exception.filter';
import { AuthModule } from './features/auth/auth.module';
import { HealthModule } from './features/health/health.module';
import { TodosModule } from './features/todos/todos.module';

const registerFeatures = () => {
  const imports: Type<any>[] = [];
  if (config.feature.health) {
    imports.push(HealthModule);
  }

  if (config.feature.todo) {
    imports.push(TodosModule);
  }

  return imports;
};

const registerDatabase = () => {
  return KyselyModule.register({
    dialect: new PostgresDialect({ pool: new Pool(config.database) }),
    plugins: [new CamelCasePlugin()],
    migrations: {
      migrationsRun: true,
      migratorProps: {
        provider: new KyselyMigrationFileProvider({
          fs,
          path,
          migrationFolder: path.join(__dirname, '..', 'migrations'),
        }),
      },
    },
  });
};

@Module({
  imports: [registerDatabase(), ...registerFeatures(), AuthModule],
  controllers: [],
  providers: [
    { provide: APP_FILTER, useClass: OpenApiExceptionFilter },
    { provide: APP_FILTER, useClass: GenericErrorFilter },
  ],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(
        ...OpenApiValidator.middleware({
          apiSpec: path.join(__dirname, '../api/api.yaml'),
          validateRequests: {
            allowUnknownQueryParameters: false,
            coerceTypes: true,
          },
          validateResponses: true,
          validateFormats: 'full',
        }),
      )
      .forRoutes('*all');
  }
}
