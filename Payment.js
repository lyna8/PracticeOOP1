class Payment {
  constructor(id, orderId, amount, status = "pending", method = "cash") {
    this.id = id;
    this.orderId = orderId;
    this.amount = amount;
    this.status = status;
    this.method = method;
  }

  remarkSuccess() {
    this.status = "success";
  }

  remarkFail() {
    this.status = "fail";
  }

  changeMethod(method) {
    this.method = method;
  }
}

module.exports = Payment;