export class ProductVariant {
  constructor({ id, product, option, color, size, priceCents, inventory }) {
    this.id = id;
    this.product = product;
    this.option = option;
    this.color = color;
    this.size = size;
    this.priceCents = priceCents;
    this.inventory = inventory;
  }
}
