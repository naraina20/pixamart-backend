import { Body, Controller, Get, Post, Query, Req } from '@nestjs/common';
import { ProductsService } from './products.service';
import { CreateProductDto } from './dto/create-prodcut.dto';
import { FilesInterceptor } from '@nestjs/platform-express';
import { memoryStorage } from 'multer';
import { UseInterceptors } from '@nestjs/common';
import { UploadedFiles } from '@nestjs/common';
import { type Request } from 'express';


@Controller('products')
export class ProductsController {
    constructor(private readonly productsService: ProductsService) { }

    @Get()
    async getAllProducts(@Query() query: Record<string, any>) {
        return this.productsService.getAllProducts(query)
    }

    @UseInterceptors(
        FilesInterceptor('images', 10, {
            storage: memoryStorage(),
        })
    )
    @Post('admin/new')
    async createProduct(
        @UploadedFiles() files: Express.Multer.File[],
        @Body() body: CreateProductDto,
        @Req() req: Request) {
        return this.productsService.createProduct(body,files, req.user)
    }
}
