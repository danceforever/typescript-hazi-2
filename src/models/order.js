import { OrderStatus } from "./interfaces.js";
var Order = /** @class */ (function () {
    function Order(id, products, status) {
        if (status === void 0) { status = OrderStatus.NEW; }
        this.id = id;
        this.products = products;
        this.status = status;
        this.totalPrice = 0;
        this.calculateTotal();
    }
    Order.prototype.calculateTotal = function () {
        this.totalPrice = this.products.reduce(function (sum, p) { return sum + p.price; }, 0);
    };
    Order.prototype.getTotal = function () {
        return this.totalPrice;
    };
    Order.prototype.updateStatus = function (status) {
        this.status = status;
    };
    return Order;
}());
export { Order };
//# sourceMappingURL=order.js.map