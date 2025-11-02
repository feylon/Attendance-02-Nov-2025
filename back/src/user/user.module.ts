import { Module } from '@nestjs/common';
import { UserService } from './user.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './user.entity/user.entity';
import { Employee } from 'src/employee/employee.entity/employee.entity';
import { UserController } from './user.controller';

@Module({
  imports: [TypeOrmModule.forFeature([User, Employee])],
  providers: [UserService],
  controllers : [UserController]
})
export class UserModule {}
