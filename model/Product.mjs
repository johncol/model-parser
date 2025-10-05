export class Product {
  constructor({ id, sku, name }) {
    this.id = id;
    this.sku = sku;
    this.name = name;
  }

  filterAndSetVariants(allVariants) {
    this.variants = allVariants.filter((variant) => {
      return variant.product === this;
    });
  }

  getTotalInventory() {
    return this.variants
      .map((variant) => variant.inventory)
      .reduce((total, variantInventory) => total + variantInventory, 0);
  }
}
