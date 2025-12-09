import { Body, Controller, Get, Post, Query, Req } from '@nestjs/common';
import { ProductsService } from './products.service';
import { CreateProductDto } from './dto/create-prodcut.dto';

@Controller('products')
export class ProductsController {
    constructor(private readonly productsService:ProductsService){}

    @Get()
    async getAllProducts(@Query() query:Record<string,any>){
        return this.productsService.getAllProducts(query)
    }

    @Post()
    async createProduct(@Body() body:CreateProductDto,@Req() req:any){
        // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
        return this.productsService.createProduct(body,req.user)
    }
}
