export class UpdateProductDto {
  name?: string;
  desc?: string;
  price?: number;

  category?: string;
  stock?: number;

  images?: {
    public_id: string;
    url: string;
  }[];

  reviews?: {
    user: string;
    name: string;
    rating: number;
    comment: string;
  }[];
}
