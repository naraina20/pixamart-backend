export class CreateProductDto {
  name: string;
  desc: string;
  price: number;

  category: string[] | string;
  stock: number;

  images: string[] | string;

  user: string; // user who created the product

  reviews?: {
    user: string;
    name: string;
    rating: number;
    comment: string;
  }[];
}
