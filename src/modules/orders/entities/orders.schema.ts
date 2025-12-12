import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';

export type OrderDocument = HydratedDocument<Order>;

class ShippingInfo {
  @Prop({ required: true })
  address: string;

  @Prop({ required: true })
  city: string;

  @Prop({ required: true })
  state: string;

  @Prop({ required: true })
  country: string;

  @Prop({ required: true })
  pinCode: number;

  @Prop({ required: true })
  phoneNo: number;
}

class OrderItem {
  @Prop({ required: true })
  name: string;

  @Prop({ required: true })
  price: number;

  @Prop({ required: true })
  quantity: number;

  @Prop()
  image: string;

  @Prop({ type: Types.ObjectId, ref: 'Product', required: true })
  product: Types.ObjectId;
}

class PaymentInfo {
  @Prop({ required: true })
  id: string;

  @Prop({ required: true })
  status: string;
}

@Schema()
export class Order {
  @Prop({ type: ShippingInfo, required: true })
  shippingInfo: ShippingInfo;

  @Prop({ type: [OrderItem], required: true })
  orderItems: OrderItem[];

  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  user: Types.ObjectId;

  @Prop({ type: PaymentInfo, required: true })
  paymentInfo: PaymentInfo;

  @Prop({ required: true })
  paidAt: Date;

  @Prop({ required: true, default: 0 })
  itemsPrice: number;

  @Prop({ required: true, default: 0 })
  taxPrice: number;

  @Prop({ required: true, default: 0 })
  shippingPrice: number;

  @Prop({ required: true, default: 0 })
  totalPrice: number;

  @Prop({ required: true, default: 'Processing' })
  orderStatus: string;

  @Prop()
  deliveredAt: Date;

  @Prop({ default: Date.now })
  createdAt: Date;
}

export const OrderSchema = SchemaFactory.createForClass(Order);
