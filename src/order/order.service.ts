import { Injectable } from '@nestjs/common';
import { CreateOrderDto } from './dto/create-order.dto';
import { OrderRepository } from './order.repository';
import { CartService } from 'src/cart/cart.service';

@Injectable()
export class OrderService {
  async getOrdersByCustomerId(customerId: any) {
    return await this.orderRepository.getOrdersByCustomerId(customerId);
  }
  constructor(
    private readonly orderRepository: OrderRepository,
    private readonly cartService: CartService,
  ) {}
  async createOrder(createOrderDto: CreateOrderDto, customer_id: number) {
    const result = await this.orderRepository.createOrder(
      createOrderDto,
      customer_id,
    );
    if (result) {
      await this.cartService.clearCart(customer_id);
    }
    return result;
  }
}
