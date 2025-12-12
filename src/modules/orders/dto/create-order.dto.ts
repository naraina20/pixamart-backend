import {
  IsString,
  IsNumber,
  IsArray,
  IsNotEmpty,
  ValidateNested,
  IsOptional,
} from 'class-validator';
import { Type } from 'class-transformer';

/* eslint-disable @typescript-eslint/no-unsafe-call */
class ShippingInfoDto {
  @IsString()
  address: string;

  @IsString()
  city: string;

  @IsString()
  state: string;

  @IsString()
  country: string;

  @IsNumber()
  pinCode: number;

  @IsNumber()
  phoneNo: number;
}

class OrderItemDto {
  @IsString()
  name: string;

  @IsNumber()
  price: number;

  @IsNumber()
  quantity: number;

  @IsOptional()
  @IsString()
  image?: string;

  @IsString()
  product: string; // ObjectId as string
}

class PaymentInfoDto {
  @IsString()
  id: string;

  @IsString()
  status: string;
}

export class CreateOrderDto {
  @ValidateNested()
  @Type(() => ShippingInfoDto)
  shippingInfo: ShippingInfoDto;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => OrderItemDto)
  orderItems: OrderItemDto[];

  @IsString()
  user: string; // ObjectId string

  @ValidateNested()
  @Type(() => PaymentInfoDto)
  paymentInfo: PaymentInfoDto;

  @IsNotEmpty()
  paidAt: Date;

  @IsNumber()
  itemsPrice: number;

  @IsNumber()
  taxPrice: number;

  @IsNumber()
  shippingPrice: number;

  @IsNumber()
  totalPrice: number;
}
