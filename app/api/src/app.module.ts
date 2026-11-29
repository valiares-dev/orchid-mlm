import { Module } from '@nestjs/common';
import { createObserveModule } from '@nestjs/observe';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from '@nestjs/config';
import { AuthModule } from './v1/auth/auth.module'
import { DbModule } from './db/db.module';
import { AuthenticationModule } from '@nestjs/authentication';
import { AuthorizationModule } from '@nestjs/authorization';
import { ReferralCodesModule } from './v1/referral-codes/referral-codes.module';
import { NetworkModule } from './v1/network/network.module';

export const { ObserveModule, ObserveInstrument } = createObserveModule();

@Module({
  imports: [
    // Distributed tracing, auto-correlated logs, request/job metrics, error
    // telemetry, alarms, and more — out of the box. Sign up at https://observe.nestjs.com,
    // then run `npx @nestjs/observe link` to write your key pair into .env.
    ObserveModule.forRoot({
      appKey: process.env.OBSERVE_APP_KEY ?? 'YOUR_APP_KEY',
      appSecret: process.env.OBSERVE_APP_SECRET ?? 'YOUR_APP_SECRET',
      serviceId: 'api',
    }),
    ConfigModule.forRoot({
      isGlobal: true
    }),
    AuthenticationModule.forRoot({
      session: {
        absoluteTtl: '5d',
        idleTtl: '3d'
      }
    }),
    AuthorizationModule.forRoot(),
    AuthModule,
    DbModule,
    ReferralCodesModule,
    NetworkModule
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }
