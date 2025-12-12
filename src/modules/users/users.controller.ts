import { Body, Controller, Post, Res } from '@nestjs/common';
import { UsersService } from './users.service';
import { LoginDto } from './dto/login-user.dto';
import { type Response } from 'express';

@Controller('users')
export class UsersController {
    constructor(private readonly userService : UsersService){}

    @Post('login')
    async login(@Body() body:LoginDto,@Res() res:Response){
        return this.userService.userLogin(body,res)
    }
}
