import { Controller, Post } from '@nestjs/common';
import { StarterService } from './starter.service';

@Controller('starter')
export class StarterController {
    constructor (private readonly StarterService : StarterService){}

    @Post()
    createStarter(){
        return this.StarterService.getStarter();
    }
}
