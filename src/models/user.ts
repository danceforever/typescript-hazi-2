import { Product } from "./product.js";
import { Order } from "./order.js";
import { InventoryService } from "../services/inventoryService.js";

export class User {
    private orders: Order[] = [];

    constructor(
        public id: string,
        public name: string,
        public email: string
    ) {}

    placeOrder(products: Product[], inventory: InventoryService): Order | null {
        for (const p of products) {
            if (!inventory.findProductById(p.id)) {
                console.log(`A termék nem elérhető: ${p.name}`);
                return null;
            }
        }

        const order = new Order(Date.now().toString(), products);
        this.orders.push(order);
        return order;
    }

    listOrders(): Order[] {
        return this.orders;
    }
}