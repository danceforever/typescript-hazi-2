import { User } from "../models/user.js";
import { Product } from "../models/product.js";
import { InventoryService } from "./inventoryService.js";
import { Order } from "../models/order.js";

export class UserService {
    private users: User[] = [];

    createUser(id: string, name: string, email: string): User {
        const user = new User(id, name, email);
        this.users.push(user);
        return user;
    }

    findUserById(id: string): User | undefined {
        return this.users.find(u => u.id === id);
    }

    findUserByEmail(email: string): User | undefined {
        return this.users.find(u => u.email === email);
    }

    placeOrderForUser(
        userId: string,
        products: Product[],
        inventory: InventoryService
    ): Order | null {
        const user = this.findUserById(userId);
        if (!user) {
            console.log(`Felhasználó nem található: ${userId}`);
            return null;
        }

        const order = user.placeOrder(products, inventory);
        if (order) {
            console.log(`Rendelés sikeresen leadva: ${order.getTotal()} Ft`);
        }
        return order;
    }

    listOrders(userId: string): Order[] {
        const user = this.findUserById(userId);
        if (!user) return [];
        return user.listOrders();
    }
}