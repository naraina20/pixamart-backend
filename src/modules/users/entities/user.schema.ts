import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, HydratedDocument } from 'mongoose';
import bcrypt from 'bcryptjs';
import crypto from 'crypto';
import jwt, { SignOptions } from 'jsonwebtoken';
import { BadRequestException } from '@nestjs/common';


export type UserDocument = HydratedDocument<User>;

@Schema()
export class User extends Document {
  @Prop({ required: true })
  name: string;

  @Prop({ required: true, unique: true })
  email: string;

  @Prop({ required: true, minlength: 8, select: false })
  password: string;

  @Prop({
    type: {
      public_id: { type: String, required: true },
      url: { type: String, required: true },
    }
  })
  avatar: {
    public_id: string;
    url: string;
  };

  @Prop({ default: 'user' })
  role: string;

  @Prop({ default: Date.now })
  createdAt: Date


  @Prop()
  resetPasswordToken: string;

  @Prop()
  resetPasswordExpire: Date;

  // method definitions (TS only)
  getJWTToken: () => string;
  comparePassword: (password: string) => Promise<boolean>;
  getResetPasswordToken: () => string;
}

export const UserSchema = SchemaFactory.createForClass(User);

/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */

// 🔥 PRE-SAVE HOOK
UserSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

// 🔥 INSTANCE METHODS
UserSchema.methods.getJWTToken = function () {
  const secret = process.env.JWT_SECRET as string;
  const expires = process.env.JWT_EXPIRE as string;

  if (!secret) {
      throw new BadRequestException("JWT token not found")
  }


  return jwt.sign(
    {
      id: this._id,
      email: this.email,
      role: this.role,
    },
    secret,
    { expiresIn: expires || '7d' } as SignOptions
  )
};

UserSchema.methods.comparePassword = async function (this: UserDocument, password: string) {
  return await bcrypt.compare(password, this.password);
};

UserSchema.methods.getResetPasswordToken = function (this: UserDocument) {
  const resetToken = crypto.randomBytes(20).toString('hex');

  this.resetPasswordToken = crypto
    .createHash('sha256')
    .update(resetToken)
    .digest('hex');

  this.resetPasswordExpire = new Date(Date.now() + 15 * 60 * 1000);

  return resetToken;
};
