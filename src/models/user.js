import { Order } from "./order.js";
var User = /** @class */ (function () {
    function User(id, name, email) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.orders = [];
    }
    User.prototype.placeOrder = function (products, inventory) {
        for (var _i = 0, products_1 = products; _i < products_1.length; _i++) {
            var p = products_1[_i];
            if (!inventory.findProductById(p.id)) {
                console.log("A term\u00E9k nem el\u00E9rhet\u0151: ".concat(p.name));
                return null;
            }
        }
        var order = new Order(Date.now().toString(), products);
        this.orders.push(order);
        return order;
    };
    User.prototype.listOrders = function () {
        return this.orders;
    };
    return User;
}());
export { User };
//# sourceMappingURL=user.js.map