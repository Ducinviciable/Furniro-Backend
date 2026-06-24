import {
  Controller,
  Post,
  Body,
  HttpStatus,
  Get,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { OrderService } from './order.service';
import { CreateOrderDto } from './dto/create-order.dto';
import { ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { ApiResponse } from 'src/common/api-response';
import { GetCurrentUser } from 'src/auth/decorators/get-current-user.decorator';
import { use } from 'passport';
import { OrderStatus } from '@prisma/client';
import { UpdateOrderStatusDto } from './dto/update-order-status.dto';
import { Public } from 'src/auth/decorators/public.decorator';
// import { Public } from 'src/auth/decorators/public.decorator';

@Controller('order')
export class OrderController {
  constructor(private readonly orderService: OrderService) {}

  @ApiOperation({ summary: 'Create order' })
  @Post()
  @ApiBearerAuth('JWT-auth')
  async createOrder(
    @Body() createOrderDto: CreateOrderDto,
    @GetCurrentUser() data: any,
  ) {
    const customerId = data.sub;
    const result = await this.orderService.createOrder(
      createOrderDto,
      customerId,
    );
    if (result) {
      return ApiResponse.buildApiResponse(
        result,
        HttpStatus.OK,
        'Order added successfully',
      );
    } else {
      return ApiResponse.buildApiResponse(
        null,
        HttpStatus.BAD_REQUEST,
        'Fail to add order',
      );
    }
  }
  @Get()
  @ApiBearerAuth('JWT-auth')
  async getOrdersByCustomerId(@GetCurrentUser() data: any) {
    const customerId = data.sub;
    const result = await this.orderService.getOrdersByCustomerId(customerId);
    if (result) {
      return ApiResponse.buildCollectionApiResponse(
        result,
        HttpStatus.OK,
        'Order fetched successfully',
      );
    } else {
      return ApiResponse.buildCollectionApiResponse(
        null,
        HttpStatus.BAD_REQUEST,
        'Fail to fetch order',
      );
    }
  }

  @Get('admin')
  @ApiBearerAuth('JWT-auth')
  async getAllOrders() {
    const result = await this.orderService.getAllOrders();
    if (result) {
      return ApiResponse.buildCollectionApiResponse(
        result,
        HttpStatus.OK,
        'Order fetched successfully',
      );
    } else {
      return ApiResponse.buildCollectionApiResponse(
        null,
        HttpStatus.BAD_REQUEST,
        'Fail to fetch order',
      );
    }
  }

  @Patch()
  @ApiBearerAuth('JWT-auth')
  async updateOrderStatus(@Body() body: UpdateOrderStatusDto) {
    const result = await this.orderService.updateOrderStatus(body);
    if (result) {
      return ApiResponse.buildApiResponse(
        result,
        HttpStatus.OK,
        'Order status updated successfully',
      );
    } else {
      return ApiResponse.buildApiResponse(
        null,
        HttpStatus.BAD_REQUEST,
        'Fail to update order status',
      );
    }
  }

  @Get('stats')
  @Public()
  async getStats() {
    const result = await this.orderService.getStats();
    if (result) {
      return ApiResponse.buildApiResponse(
        result,
        HttpStatus.OK,
        'Stats fetched successfully',
      );
    } else {
      return ApiResponse.buildApiResponse(
        null,
        HttpStatus.BAD_REQUEST,
        'Fail to fetch stats',
      );
    }
  }

  @Delete(':id')
  @ApiBearerAuth('JWT-auth')
  async deleteOrder(@Param('id') id: string) {
    const result = await this.orderService.deleteOrder(+id);
    if (result) {
      return ApiResponse.buildApiResponse(
        result,
        HttpStatus.OK,
        'Order deleted successfully',
      );
    } else {
      return ApiResponse.buildApiResponse(
        null,
        HttpStatus.BAD_REQUEST,
        'Fail to delete order',
      );
    }
  }
}
