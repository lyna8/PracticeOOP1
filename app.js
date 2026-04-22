const Person = require("./Person");
const Order = require("./Order");
const Payment = require("./Payment");

const CashPayment = require("./CashPayment");
const KHQRPayment = require("./KHQRPayment");

// user
const user = new Person("lina", "female");
user.walk();

// order
const order = new Order(1, [
  { name: "A", price: 20 },
  { name: "B", price: 11 }
]);

order.showItems();

const total = order.getTotal();
console.log("Total:", total);

// payment with strategy
const payment = new Payment(1, order.id, total, new CashPayment());

// process payment
payment.process();

// change method
payment.setStrategy(new KHQRPayment());
payment.process();