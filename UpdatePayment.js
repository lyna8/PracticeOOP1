class Payment {
  constructor(id, orderId, amount, strategy) {
    this.id = id;
    this.orderId = orderId;
    this.amount = amount;
    this.status = "pending";
    this.strategy = strategy;
  }

  process() {
    const result = this.strategy.process(this.amount);
    this.status = "success";
    console.log(result);
  }

  setStrategy(strategy) {
    this.strategy = strategy;
  }
}

module.exports = Payment;