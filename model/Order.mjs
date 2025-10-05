export class Order {
  constructor({ id, customer, lines, shippingCents }) {
    this.id = id;
    this.customer = customer;
    this.lines = lines;
    this.shippingCents = shippingCents;
  }
}
