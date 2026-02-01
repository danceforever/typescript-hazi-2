var InventoryService = /** @class */ (function () {
    function InventoryService() {
        this.products = [];
    }
    InventoryService.prototype.addProduct = function (product) {
        this.products.push(product);
    };
    InventoryService.prototype.removeProductById = function (id) {
        this.products = this.products.filter(function (p) { return p.id !== id; });
    };
    InventoryService.prototype.findProductById = function (id) {
        return this.products.find(function (p) { return p.id === id; });
    };
    InventoryService.prototype.findProductByName = function (name) {
        return this.products.filter(function (p) {
            return p.name.toLowerCase().includes(name.toLowerCase());
        });
    };
    InventoryService.prototype.listAllProducts = function () {
        return this.products;
    };
    return InventoryService;
}());
export { InventoryService };
