const PaymentStrategy = require("./PaymentStrategy");

class CashPayment extends PaymentStrategy {
  process(amount) {
    return `Paid $${amount} using Cash`;
  }
}

module.exports = CashPayment;