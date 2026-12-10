import { orders } from "../data.js";
import type { Order, OrderStatus } from "../models.js";
import type { OrderListQuery } from "../contracts/api-types.js";

export class OrderRepository {
  private readonly records = orders;

  findById(id: string): Order | undefined {
    return this.records.find((order) => order.id === id);
  }

  findAll(query: OrderListQuery = {}): Order[] {
    let result = this.records.filter((order) => {
      if (query.status && order.status !== query.status) return false;
      if (query.customerId && order.customerId !== query.customerId)
        return false;
      if (!query.includeCancelled && order.status === "cancelled") return false;
      if (
        query.search &&
        !order.id.toLowerCase().includes(query.search.toLowerCase())
      )
        return false;
      return true;
    });

    if (query.sort === "total") {
      result = result.sort((left, right) =>
        query.direction === "desc"
          ? right.total - left.total
          : left.total - right.total,
      );
    } else if (query.sort === "priority") {
      result = result.sort(
        (left, right) =>
          Number(right.priority === "rush") - Number(left.priority === "rush"),
      );
    } else {
      result = result.sort((left, right) => {
        const comparison =
          new Date(left.createdAt).getTime() -
          new Date(right.createdAt).getTime();
        return query.direction === "desc" ? -comparison : comparison;
      });
    }
    return result;
  }

  save(order: Order): Order {
    const index = this.records.findIndex((item) => item.id === order.id);
    if (index < 0) this.records.push(order);
    else this.records[index] = order;
    return order;
  }

  updateStatus(id: string, status: OrderStatus): Order {
    const order = this.findById(id);
    if (!order) throw new Error("Order not found");
    order.status = status;
    return order;
  }

  delete(id: string): boolean {
    const index = this.records.findIndex((order) => order.id === id);
    if (index < 0) return false;
    this.records.splice(index, 1);
    return true;
  }
}

export const orderRepository = new OrderRepository();
