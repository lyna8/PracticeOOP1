class Order {
  constructor(id, items = []) {
    this.id = id;
    this.items = items;
  }

  getTotal() {
    return this.items.reduce((total, item) => total + item.price, 0);
  }

  showItems() {
    console.log("Order Items:");
    this.items.forEach(item => {
      console.log(item.name + " - $" + item.price);
    });
  }
}

module.exports = Order;