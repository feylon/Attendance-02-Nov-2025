import { Module } from '@nestjs/common';
import { RefreshtokenController } from './refreshtoken.controller';
import { RefreshtokenService } from './refreshtoken.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RefreshToken } from './refreshtoken.entity/refreshtoken.entity';

@Module({
  imports : [TypeOrmModule.forFeature([RefreshToken])],
  controllers: [RefreshtokenController],
  providers: [RefreshtokenService],
  exports : [RefreshtokenService]
})
export class RefreshtokenModule {}
