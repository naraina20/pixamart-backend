import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';

import { ProductsModule } from './modules/products/products.module';
import { UsersModule } from './modules/users/users.module';
import appConfig from './config/app.config';
import databaseConfig from './config/database.config';
import { DatabaseModule } from './database/database.module';
import { isAuthenticated, isAuthorized } from './middlewares/auth.middleware';

@Module({
  controllers: [],
  providers: [],
  imports: [ConfigModule.forRoot({
      isGlobal: true,
      load: [appConfig, databaseConfig],
      envFilePath: '.env',
    }),DatabaseModule,ProductsModule, UsersModule,
  ],
})
export class AppModule implements NestModule {
    configure(consumer: MiddlewareConsumer) {
      consumer.apply(isAuthenticated,isAuthorized("admin")).forRoutes('products/admin/new','products/admin/delete')
    }
 }
