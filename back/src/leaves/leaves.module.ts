import { Module } from '@nestjs/common';
import { LeavesController } from './leaves.controller';
import { LeavesService } from './leaves.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Leaves } from './leaves.entity/leaves.entity';

@Module({
  imports : [TypeOrmModule.forFeature([Leaves])],
  controllers: [LeavesController],
  providers: [LeavesService]
})
export class LeavesModule {}
