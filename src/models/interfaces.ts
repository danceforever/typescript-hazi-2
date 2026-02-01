export interface IProduct {
    id: string;
    name: string;
    price: number;
    description?: string; // opcionális
}

export enum OrderStatus {
    NEW = "Új",
    PROCESSING = "Feldolgozás alatt",
    DELIVERED = "Kiszállítva"
}

export interface IOrder {
    id: string;
    products: IProduct[];
    status: OrderStatus;
}