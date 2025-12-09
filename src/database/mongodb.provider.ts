import { MongooseModule } from '@nestjs/mongoose';
import { ConfigService } from '@nestjs/config';

/* eslint-disable @typescript-eslint/no-unsafe-call */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
export const MongoDbProvider = MongooseModule.forRootAsync({
  inject: [ConfigService],
  useFactory: (config: ConfigService) => ({
    uri: config.get<string>('database.uri'),
    dbName: 'Ecommerce',
  }),
});
