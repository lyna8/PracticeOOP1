class PaymentStrategy {
  process(amount) {
    throw new Error("process() must be implemented");
  }
}

module.exports = PaymentStrategy;