import { MiddlewareConsumer, Module, NestModule, OnModuleInit, RequestMethod } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from "@nestjs/typeorm"
import { ConfigModule } from '@nestjs/config';
import { EmployeeModule } from './employee/employee.module';
import { UserController } from './user/user.controller';
import { UserModule } from './user/user.module';
import { ServeStaticModule } from '@nestjs/serve-static';
import { join } from 'path';
import { DepartmentService } from './department/department.service';
import { DepartmentModule } from './department/department.module';
import { LeavesModule } from './leaves/leaves.module';
import { AttendanceService } from './attendance/attendance.service';
import { AttendanceController } from './attendance/attendance.controller';
import { AttendanceModule } from './attendance/attendance.module';
import { RefreshtokenModule } from './refreshtoken/refreshtoken.module';
import { StarterController } from './starter/starter.controller';
import { StarterModule } from './starter/starter.module';
import { AuthModule } from './auth/auth.module';
import { AuthTokenMiddleware } from "./auth-token/auth-token.middleware"

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: "./.env"
    }),
    ServeStaticModule.forRoot({
      rootPath: join(__dirname, '..', 'public'),
      exclude: ['/api/{*test}'],
      serveStaticOptions: {
        fallthrough: true,
      },
    }),

    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST,
      port: parseInt(process.env.DB_PORT as string, 10),
      username: process.env.DB_USER,
      password: process.env.DB_PASS,
      database: process.env.DB_NAME,
      autoLoadEntities: true,
      synchronize: process.env.development ? true : false,

      // dropSchema: true,             
    }), AuthModule, EmployeeModule, UserModule, DepartmentModule, LeavesModule, AttendanceModule, RefreshtokenModule, StarterModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule implements NestModule  {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(AuthTokenMiddleware)
      .exclude({ path: "auth/login", method: RequestMethod.ALL },
        { path: "refreshtoken/update", method: RequestMethod.ALL },
        { path: "starter", method: RequestMethod.ALL }

      )
      .forRoutes({ path: '*', method: RequestMethod.ALL });
  }
}
