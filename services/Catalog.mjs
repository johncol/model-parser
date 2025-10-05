export class Catalog {
  constructor(store) {
    this.store = store;
  }

  getProductsWithoutInventory() {
    return this.store.products.filter((product) => {
      const totalInventory = product.getTotalInventory();
      return totalInventory === 0;
    });
  }
}
