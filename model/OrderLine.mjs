export class OrderLine {
  constructor({ productVariant, quantity }) {
    this.productVariant = productVariant;
    this.quantity = quantity;
  }

  toString() {
    return `OrderLine { productVariant: ${this.productVariant.id}, quantity: ${this.quantity} }`;
  }
}
