import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ConfigModule } from '@nestjs/config';
import { AuthModule } from './modules/auth/auth.module';
import { envs } from './modules/config';
import { TasksModule } from './modules/tasks/tasks.module';

@Module({
  imports: [
    // Hacemos que ConfigModule sea global para no tener que importarlo en cada módulo
    ConfigModule.forRoot({ isGlobal: true }),
    // Conexión a MongoDB usando la URL validada en `src/modules/config/envs.ts`
    MongooseModule.forRoot(envs.databaseUrl), 
    AuthModule,
    TasksModule
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}