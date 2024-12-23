export class UpdateOrderStatusDto {
  id: number;
  status: OrderStatus;
}

export type OrderStatus =
  | 'PENDING'
  | 'PROCESSING'
  | 'SHIPPED'
  | 'DELIVERED'
  | 'CANCELLED';
