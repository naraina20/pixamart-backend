import { registerAs } from '@nestjs/config';

// eslint-disable-next-line @typescript-eslint/no-unsafe-call
export default registerAs('app', () => ({
  frontendUrl: process.env.FRONTEND_URL,

  cookieExpire: process.env.COOKIE_EXPIRE,

  jwt: {
    secret: process.env.JWT_SECRET,
    expire: process.env.JWT_EXPIRE,
  },

  smtp: {
    host: process.env.SMPT_HOST,
    port: Number(process.env.SMPT_PORT),
    mail: process.env.SMPT_MAIL,
    password: process.env.SMPT_PASSWORD,
    service: process.env.SMPT_SERVICE,
    from: process.env.SMPT_FROM,
  },

  cloudinary: {
    name: process.env.CLOUDINARY_NAME,
    apiKey: process.env.CLOUDINARY_API_KEY,
    apiSecret: process.env.CLOUDINARY_API_SECRET,
  },

  stripe: {
    publicKey: process.env.STRIPE_API_KEY,
    secretKey: process.env.STRIPE_SECRET_KEY,
  },
}));
