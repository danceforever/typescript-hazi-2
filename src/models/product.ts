import type { IProduct } from "./interfaces.js";

export class Product implements IProduct {
    constructor(
        public id: string,
        public name: string,
        public price: number,
        public description?: string
    ) {}
}