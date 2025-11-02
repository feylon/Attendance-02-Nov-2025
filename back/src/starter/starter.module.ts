import { Module } from '@nestjs/common';
import { StarterService } from './starter.service';
import { StarterController } from './starter.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Department } from 'src/department/department.entity/department.entity';

@Module({
  providers: [StarterService],
  controllers : [StarterController],
  imports : [TypeOrmModule.forFeature([Department])]
})
export class StarterModule {}
