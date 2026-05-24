
import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
} from '@nestjs/common';
import { Roles } from '../common/decorators/roles.decorator';
import { ProductsService } from './products.service';
import { CreateProductDto } from './dto/create-product.dto';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Role } from '../common/enums/role.enum';

@ApiTags('Products')
@Controller('api/products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Get()
  @ApiOperation({
    summary: '�������� �� ��������',
    description: '������� ������ ��� �������� � ���������� ����������. �������� �������.',
  })
  @ApiResponse({ status: 200, description: '������ ��������' })
  findAll() {
    return this.productsService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: '�������� ������� �� ID' })
  @ApiResponse({ status: 200, description: '������� ��������' })
  @ApiResponse({ status: 404, description: '������� �� ��������' })
  findOne(@Param('id') id: number) {
    return this.productsService.findOne(id);
  }

  @Post()
  @ApiBearerAuth()
  @ApiOperation({ summary: '�������� ������� (admin)' })
  @ApiResponse({ status: 201, description: '������� ��������' })
  @ApiResponse({ status: 400, description: '������� ��������' })
  @ApiResponse({ status: 401, description: '�� ������������' })
  @ApiResponse({ status: 403, description: '����������� ����' })
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN)
  create(@Body() dto: CreateProductDto) {
    return this.productsService.create(dto);
  }

  @Patch(':id')
  @ApiBearerAuth()
  @ApiOperation({ summary: '������� ������� (admin)' })
  @ApiResponse({ status: 200, description: '������� ��������' })
  @ApiResponse({ status: 404, description: '������� �� ��������' })
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN)
  update(@Param('id') id: number, @Body() dto: CreateProductDto) {
    return this.productsService.update(id, dto);
  }

  @Delete(':id')
  @ApiBearerAuth()
  @ApiOperation({ summary: '�������� ������� (admin)' })
  @ApiResponse({ status: 200, description: '������� ��������' })
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN)
  remove(@Param('id') id: number) {
    return this.productsService.remove(id);
  }
}

