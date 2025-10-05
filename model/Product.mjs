export class Product {
  constructor({ id, sku, name }) {
    this.id = id;
    this.sku = sku;
    this.name = name;
  }

  filterAndSetVariants(variants) {
    this.variants = variants.filter((variant) => {
      return variant.product.id === this.id;
    });
  }

  getTotalInventory() {
    return this.variants
      .map((variant) => variant.inventory)
      .reduce((total, variantInventory) => total + variantInventory, 0);
  }
}
