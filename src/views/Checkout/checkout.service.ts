import type { ICartItem } from '@/model/cart.model'
import type { Order } from '@/model/order.model'
import { ShippingAddress } from '@/model/shippingAddress.model'
import { OrderRest } from '@/services/rest/order.rest'

export class CheckoutService {
  constructor(private orderRest: OrderRest = new OrderRest()) {}
  creteOrder(items: ICartItem[], address: ShippingAddress): Promise<any> {
    const data: Order = {
      shippingAddress: address,
      items: items.map((i) => ({ productId: i.product.id, quantity: i.quantity })),
      successUrl: 'http://localhost:5173/checkout',
      cancelUrl: 'http://localhost:5173/checkout/cancel',
    }
    return this.orderRest.createOrder(data)
  }
}
