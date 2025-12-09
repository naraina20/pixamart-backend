import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';
import mongoose from 'mongoose';

export type ProductDocument = HydratedDocument<Product>;

/* eslint-disable @typescript-eslint/no-unsafe-call */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
@Schema({ timestamps: true })
export class Product {
  @Prop({ type: String, required: true, trim: true })
  name: string;

  @Prop({ type: String, required: true })
  desc: string;

  @Prop({ type: Number, required: true, maxlength: 4 })
  price: number;

  @Prop({ type: Number, default: 0 })
  ratings: number;

  @Prop({
    type: [
      {
        public_id: { type: String, required: true },
        url: { type: String, required: true },
      },
    ],
  })
  images: { public_id: string; url: string }[];

  @Prop({ type: String, required: true })
  category: string;

  @Prop({ type: Number, required: true, maxlength: 4, default: 1 })
  stock: number;

  @Prop({ type: Number, default: 0 })
  numOfReviews: number;

  @Prop({
    type: [
      {
        user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
        name: { type: String, required: true },
        rating: { type: Number, required: true },
        comment: { type: String, required: true },
      },
    ],
  })
  reviews: {
    user: string;
    name: string;
    rating: number;
    comment: string;
  }[];

  @Prop({ type: String, ref: 'User', required: true })
  user: string;

  @Prop({ type: Date, default: Date.now })
  creatAt: Date;
}

export const ProductSchema = SchemaFactory.createForClass(Product);
