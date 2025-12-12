import { UserDecoded } from './global.type';

declare global {
  namespace Express {
    interface Request {
      user: UserDecoded;
    }
  }
}
