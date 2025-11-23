import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { PassportModule } from '@nestjs/passport';
import { JwtModule } from '@nestjs/jwt';

import { AuthService } from './services/auth.service';
import { AuthController } from './controllers/auth.controller';
import { User, UserSchema } from './schemas/user.schema';
import { JwtStrategy } from './strategies/jwt.strategy';
import { envs } from '../config';

@Module({
  imports: [
    ConfigModule,
    // 1. Registramos el Schema de Mongo
    MongooseModule.forFeature([{ name: User.name, schema: UserSchema }]),

    // 2. Configuración de Passport
    PassportModule.register({ defaultStrategy: 'jwt' }),

    // 3. Configuración asíncrona de JWT
    JwtModule.registerAsync({
      imports: [ConfigModule],
      useFactory: () => {
        return {
          secret: envs.jwtSecret,
          signOptions: { expiresIn: '2h' },
        };
      },
    }),
  ],
  controllers: [AuthController],
  providers: [AuthService, JwtStrategy],
  exports: [JwtStrategy, PassportModule, JwtModule],
})
export class AuthModule {}