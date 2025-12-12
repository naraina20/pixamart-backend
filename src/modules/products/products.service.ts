import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { NewProduct, ProductDocument } from './entities/product.schema';
import { ApiFeatures } from 'src/utils/apifeatures';
import { CreateProductDto } from './dto/create-prodcut.dto';
import { v2 as cloudinary, UploadApiResponse } from "cloudinary";
import { UserDecoded } from 'src/types/global.type';
import sharp from 'sharp';

@Injectable()
export class ProductsService {
  constructor(
    @InjectModel(NewProduct.name)
    private productModel: Model<ProductDocument>,
  ) { }

  async getAllProducts(query: Record<string, any>) {
    console.log("Get all products executed")
    const resultPerPage = 7;
    const productsCount = await this.productModel.countDocuments();
    const apiFeature = new ApiFeatures(this.productModel.find(), query)
      .search()
      .filter()
      .pagination(resultPerPage);


    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
    const products = await apiFeature.getQuery()

    return {
      success: true,
      // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
      products,
      productsCount,
      resultPerPage,
    };
  }

  async createProduct(createProductDto: CreateProductDto, files: Express.Multer.File[], user: UserDecoded) {
    const imagesLinks :{ public_id: string; url: string }[] = [];

    for (const file of files) {
      // Resize using Sharp directly on buffer
      const resizedBuffer = await sharp(file.buffer)
        .resize({ width: 1000 })          
        .jpeg({ quality: 70 })            
        .toBuffer();                      

      // Upload to Cloudinary using upload_stream
      const uploadResult = await new Promise<UploadApiResponse>((resolve, reject) => {
        const uploadStream = cloudinary.uploader.upload_stream(
          { folder: 'products' },
          (error, result) => {
            if (error) return reject(new Error(JSON.stringify(error)));
            resolve(result as UploadApiResponse);
          }
        );

        // Pipe the resized buffer into cloudinary stream
        uploadStream.end(resizedBuffer);
      });

      imagesLinks.push({
        public_id: uploadResult.public_id,
        url: uploadResult.secure_url,
      });
    }

    const payload = {
      ...createProductDto,
      images: imagesLinks,
      user: user.id,
    };

    const product = await this.productModel.create(payload);

    return {
      success: true,
      product,
    };
  }

}
