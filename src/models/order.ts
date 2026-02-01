import { Product } from "./product.js";
import { OrderStatus } from "./interfaces.js";

export class Order {
    private totalPrice: number = 0;

    constructor(
        public id: string,
        public products: Product[],
        public status: OrderStatus = OrderStatus.NEW
    ) {
        this.calculateTotal();
    }

    private calculateTotal(): void {
        this.totalPrice = this.products.reduce((sum, p) => sum + p.price, 0);
    }

    getTotal(): number {
        return this.totalPrice;
    }

    updateStatus(status: OrderStatus): void {
        this.status = status;
    }
}