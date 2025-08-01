import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './users/users.entity';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'ep-snowy-smoke-aapgx8ws-pooler.westus3.azure.neon.tech',
      port: 5432,
      username: 'neondb_owner',
      password: 'npg_kJGl3wqI2cmP',
      database: 'test1db',
      entities: [User],
      synchronize: true, // Solo en el caso de Desarrollo (dev)
    }),
  ],
})
export class AppModule { }
