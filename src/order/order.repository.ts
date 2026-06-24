import { Injectable } from '@nestjs/common';
import { CreateOrderDto } from './dto/create-order.dto';
import { PrismaService } from 'src/prisma/prisma.service';
import { UpdateOrderStatusDto } from './dto/update-order-status.dto';
import { OrderStatus, Prisma } from '@prisma/client';

@Injectable()
export class OrderRepository {
  async getStats() {
    try {
      const totalCustomers = await this.prismaService.customers.count();
      const totalOrders = await this.prismaService.orders.count();
      const totalProducts = await this.prismaService.products.count();
      const totalCategories = await this.prismaService.categories.count();

      const result = {
        totalCustomers,
        totalOrders,
        totalProducts,
        totalCategories,
      };
      return result;
    } catch (error) {
      return null;
    }
  }

  async updateOrderStatus(params: UpdateOrderStatusDto) {
    try {
      const result = await this.prismaService.orders.update({
        where: {
          id: params.id,
        },
        data: {
          status: params.status as OrderStatus,
        },
      });
      return result;
    } catch (error) {
      return null;
    }
  }

  async getAllOrders() {
    try {
      const result = await this.prismaService.orders.findMany({
        orderBy: { id: 'asc' },
        include: {
          customer: {
            select: {
              account: {
                select: {
                  email: true,
                },
              },
              phone: true,
            },
          },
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
          address: true,
        },
      });
      return result;
    } catch (error) {
      return null;
    }
  }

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

  async deleteOrder(id: number) {
    try {
      const result = await this.prismaService.$transaction(async (tx) => {
        // 1. Delete associated order_details first
        await tx.order_details.deleteMany({
          where: {
            order_id: id,
          },
        });

        // 2. Delete the order record
        return await tx.orders.delete({
          where: {
            id: id,
          },
        });
      });
      return result;
    } catch (error) {
      console.error('Error deleting order:', error);
      return null;
    }
  }
}
