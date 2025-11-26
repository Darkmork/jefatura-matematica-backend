import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';
import { AuthModule } from './modules/auth/auth.module';
import { ActivitiesModule } from './modules/activities/activities.module';
import { TasksModule } from './modules/tasks/tasks.module';
import { ObservationsModule } from './modules/observations/observations.module';
import { AssessmentsModule } from './modules/assessments/assessments.module';
import { PaesModule } from './modules/paes/paes.module';
import { ReplacementsModule } from './modules/replacements/replacements.module';
import { MeetingsModule } from './modules/meetings/meetings.module';
import { ReportsModule } from './modules/reports/reports.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST || 'localhost',
      port: parseInt(process.env.DB_PORT) || 5432,
      username: process.env.DB_USERNAME || 'postgres',
      password: process.env.DB_PASSWORD || '',
      database: process.env.DB_NAME || 'jefatura_matematica',
      entities: [__dirname + '/**/*.entity{.ts,.js}'],
      synchronize: true, // Solo para desarrollo - cambiar a false en producción
      logging: false,
    }),
    AuthModule,
    ActivitiesModule,
    TasksModule,
    ObservationsModule,
    AssessmentsModule,
    PaesModule,
    ReplacementsModule,
    MeetingsModule,
    ReportsModule,
  ],
})
export class AppModule {}
