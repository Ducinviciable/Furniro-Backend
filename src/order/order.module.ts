import { Module } from '@nestjs/common';
import { OrderService } from './order.service';
import { OrderController } from './order.controller';
import { PrismaModule } from 'src/prisma/prisma.module';
import { OrderRepository } from './order.repository';
import { CartModule } from 'src/cart/cart.module';

const providers = [OrderService, OrderRepository];
@Module({
  controllers: [OrderController],
  providers: providers,
  imports: [PrismaModule, CartModule],
  exports: providers,
})
export class OrderModule {}
