import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Product, ProductDocument } from './entities/product.schema';
import { ApiFeatures } from 'src/utils/apifeatures';
import { CreateProductDto } from './dto/create-prodcut.dto';
import { v2 as cloudinary } from "cloudinary";

@Injectable()
export class ProductsService {
  constructor(
    @InjectModel(Product.name)
    private productModel: Model<ProductDocument>,
  ) { }

  async getAllProducts(query: Record<string, any>) {
    const resultPerPage = 7;
    const productsCount = await this.productModel.countDocuments();

    const apiFeature = new ApiFeatures(this.productModel.find(), query)
      .search()
      .filter()
      .pagination(resultPerPage);

    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
    const products = await apiFeature.getQuery();

    return {
      success: true,
      // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
      products,
      productsCount,
      resultPerPage,
    };
  }

  async createProduct(createProductDto: CreateProductDto, user: any) {
    let images: string[] = [];

    // handle single string or array
    if (typeof createProductDto.images === 'string') {
      images = [createProductDto.images];
    } else {
      images = createProductDto.images.map((img: string) => img);
    }

    const imagesLinks: { public_id: string; url: string }[] = [];

    /* eslint-disable @typescript-eslint/no-unsafe-call */
    /* eslint-disable @typescript-eslint/no-unsafe-member-access */
    /* eslint-disable @typescript-eslint/no-unsafe-assignment */
    for (let i = 0; i < images.length; i++) {
      const result = await cloudinary.uploader.upload(images[i], {
        folder: 'products',
      });

      imagesLinks.push({
        public_id: result.public_id,
        url: result.secure_url,
      });
    }
    /* eslint-enable @typescript-eslint/no-unsafe-call */
    /* eslint-enable @typescript-eslint/no-unsafe-member-access */
    /* eslint-enable @typescript-eslint/no-unsafe-assignment */

    const payload = {
      ...createProductDto,
      images: imagesLinks,
      /* eslint-disable @typescript-eslint/no-unsafe-assignment */
      /* eslint-disable @typescript-eslint/no-unsafe-member-access */
      user: user.name,
    };

    const product = await this.productModel.create(payload);

    return {
      success: true,
      product,
    };
  }

}
