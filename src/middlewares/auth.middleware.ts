/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import { ForbiddenException, Injectable, NestMiddleware, UnauthorizedException } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { UserDecoded } from 'src/types/global.type';

@Injectable()
export class isAuthenticated implements NestMiddleware {
    use(req: Request, res: Response, next: NextFunction) {
        const token : string = req.cookies?.token;
        if (!token) {
            throw new UnauthorizedException('Authentication required');
        }

        try {
            const decoded = jwt.verify(token, process.env.JWT_SECRET as string);
            req.user = decoded as UserDecoded;
            next();
        } catch (err) {
            console.log("LOGGING... Unauthorized Error : ",err)
            throw new UnauthorizedException('Invalid or expired token');
        }
    }
}

export function isAuthorized(...roles : string[]) {
    return (req: Request, res: Response, next: NextFunction) => {
        if (!req.user) {
            throw new ForbiddenException('User not authenticated');
        }
        if (!roles.includes(req.user.role)) {
            throw new ForbiddenException(`Role: ${req.user.role} is not allowed to access this resource`)
        }
        next()
    }
}
