import { Module } from '@nestjs/common';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from 'src/user/user.entity/user.entity';
import { Employee } from 'src/employee/employee.entity/employee.entity';
import { RefreshToken } from 'src/refreshtoken/refreshtoken.entity/refreshtoken.entity';
import { RefreshtokenService } from 'src/refreshtoken/refreshtoken.service';
import { RefreshtokenModule } from 'src/refreshtoken/refreshtoken.module';

@Module({
  controllers: [AuthController],
  exports : [AuthService],
  providers: [AuthService],
  imports: [TypeOrmModule.forFeature([User, Employee, RefreshToken]), RefreshtokenModule]
})
export class AuthModule { }
