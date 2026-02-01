import { Product } from "./models/product.js";
import { InventoryService } from "./services/inventoryService.js";
import { UserService } from "./services/userService.js";
// Készlet létrehozása
var inventory = new InventoryService();
var laptop = new Product("1", "Laptop", 2500);
var telefon = new Product("2", "Telefon", 1200);
inventory.addProduct(laptop);
inventory.addProduct(telefon);
// Felhasználói szolgáltatás
var userService = new UserService();
var anna = userService.createUser("u1", "Anna", "anna@example.com");
// Rendelés leadása
userService.placeOrderForUser("u1", [laptop, telefon], inventory);
// Rendelések listázása
var orders = userService.listOrders("u1");
console.log("Anna rendelései:", orders);
//# sourceMappingURL=index.js.map