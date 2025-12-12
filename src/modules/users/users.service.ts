import { BadRequestException, Injectable, UnauthorizedException } from '@nestjs/common';
import { LoginDto } from './dto/login-user.dto';
import { User, UserDocument } from './entities/user.schema';
import { InjectModel } from '@nestjs/mongoose';
import {Model} from 'mongoose';
import { sendToken } from 'src/utils/sendToken';
import { type Response } from 'express';

@Injectable()
export class UsersService {
    constructor(
        @InjectModel(User.name)
        private userModel: Model<UserDocument>
    ){}

    async userLogin(loginDto : LoginDto,res: Response){
        const {email,password} = loginDto;
        if(!email||!password){
            throw new BadRequestException("Please provide email and password")
        }

        const user = await this.userModel.findOne({email}).select("+password")

        if(!user){
            throw new BadRequestException("Invalid email!")
        }
        
        const isPasswordMatched = await user.comparePassword(password)

        if(!isPasswordMatched){
            throw new UnauthorizedException("Invalid password")
        }

        sendToken(user,200,res)
    }
}
