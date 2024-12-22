import { Injectable } from '@nestjs/common';
import { CreateOrderDto } from './dto/create-order.dto';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class OrderRepository {
  async getOrdersByCustomerId(customerId: any) {
    try {
      const result = await this.prismaService.orders.findMany({
        where: {
          customer_id: customerId,
        },
        include: {
          order_detail: {
            include: {
              product: {
                select: {
                  name: true,
                  products_images: {
                    select: {
                      images: true,
                    },
                  },
                },
              },
            },
          },
        },
      });
      return result;
    } catch (error) {
      return null;
    }
  }
  constructor(private readonly prismaService: PrismaService) {}
  async createOrder(createOrderDto: CreateOrderDto, customer_id: number) {
    try {
      const result = await this.prismaService.orders.create({
        data: {
          payment_method: createOrderDto.payment_method,
          subtotal: createOrderDto.subtotal,
          customer_id: customer_id,
          addressId: createOrderDto.addressId,
          order_detail: {
            createMany: {
              data: createOrderDto.orderDetails,
            },
          },
        },
      });

      return result;
    } catch (error) {
      return null;
    }
  }
}
