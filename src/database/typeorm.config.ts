import { ConfigService } from "@nestjs/config";
import { TypeOrmModuleOptions } from "@nestjs/typeorm";
import { join } from "path";

export const typeOrmConfig = (
    configService: ConfigService,
): TypeOrmModuleOptions => ({
    type: 'postgres',
    host: configService.get<string>('DATABASE_HOST'),
    port: configService.get<number>('DATABASE_PORT'),
    username: configService.get<string>('DATABASE_USER'),
    password: configService.get<string>('DATABASE_PASS'),
    database: configService.get<string>('DATABASE_NAME'),
    ssl: {
        rejectUnauthorized: false, // Requerido por Neon
    },
    logging: false,
    synchronize: true, // Solo en el caso de Desarrollo (dev)
    entities: [join(__dirname, '..', '**', '*.entity.{ts,js}')],
});