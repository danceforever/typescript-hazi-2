import { Product } from "../models/product.js";

export class InventoryService {
    private products: Product[] = [];

    addProduct(product: Product): void {
        this.products.push(product);
    }

    removeProductById(id: string): void {
        this.products = this.products.filter(p => p.id !== id);
    }

    findProductById(id: string): Product | undefined {
        return this.products.find(p => p.id === id);
    }

    findProductByName(name: string): Product[] {
        return this.products.filter(p =>
            p.name.toLowerCase().includes(name.toLowerCase())
        );
    }

    listAllProducts(): Product[] {
        return this.products;
    }
}