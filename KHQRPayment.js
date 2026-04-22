const PaymentStrategy = require("./PaymentStrategy");

class KHQRPayment extends PaymentStrategy {
  process(amount) {
    return `Paid $${amount} using KHQR`;
  }
}

module.exports = KHQRPayment;