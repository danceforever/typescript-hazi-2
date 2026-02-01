import { User } from "../models/user.js";
var UserService = /** @class */ (function () {
    function UserService() {
        this.users = [];
    }
    UserService.prototype.createUser = function (id, name, email) {
        var user = new User(id, name, email);
        this.users.push(user);
        return user;
    };
    UserService.prototype.findUserById = function (id) {
        return this.users.find(function (u) { return u.id === id; });
    };
    UserService.prototype.findUserByEmail = function (email) {
        return this.users.find(function (u) { return u.email === email; });
    };
    UserService.prototype.placeOrderForUser = function (userId, products, inventory) {
        var user = this.findUserById(userId);
        if (!user) {
            console.log("Felhaszn\u00E1l\u00F3 nem tal\u00E1lhat\u00F3: ".concat(userId));
            return null;
        }
        var order = user.placeOrder(products, inventory);
        if (order) {
            console.log("Rendel\u00E9s sikeresen leadva: ".concat(order.getTotal(), " Ft"));
        }
        return order;
    };
    UserService.prototype.listOrders = function (userId) {
        var user = this.findUserById(userId);
        if (!user)
            return [];
        return user.listOrders();
    };
    return UserService;
}());
export { UserService };
//# sourceMappingURL=userService.js.map