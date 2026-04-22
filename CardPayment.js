const PaymentStrategy = require("./PaymentStrategy");

class CardPayment extends PaymentStrategy {
  process(amount) {
    return `Paid $${amount} using Card`;
  }
}

module.exports = CardPayment;
