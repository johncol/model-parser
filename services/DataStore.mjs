import { parseOrdersAndCustomers } from "./../parser/parseOrdersAndCustomers.mjs";
import { parseProductVariants } from "./../parser/parseProductVariants.mjs";
import { parseProducts } from "./../parser/parseProducts.mjs";
import { parsePromotions } from "./../parser/parsePromotions.mjs";

export class DataStore {
  constructor() {
    this.initialized = false;
  }

  async init() {
    this.products = await parseProducts();
    this.variants = await parseProductVariants(this.products);
    this.promotions = await parsePromotions();

    const { customers, orders } = await parseOrdersAndCustomers(this.variants);
    this.customers = customers;
    this.orders = orders;

    this.#setVariantsOnProducts();
    this.initialized = true;

    return this;
  }

  logState() {
    console.log("initialized", this.initialized);
    console.log("initialized", this.initialized);
    console.log("initialized", this.initialized);
    console.log("initialized", this.initialized);

    if (this.initialized) {
      console.log("-------------- customers --------------");
      console.log(this.customers);
      console.log("-------------- products --------------");
      console.log(this.products);
      console.log("-------------- orders --------------");
      console.log(this.orders);
    }
  }

  #setVariantsOnProducts() {
    this.products.forEach(product => {
      product.filterAndSetVariants(this.variants);
    });
  }

  #throwIfNotInitialized() {
    if (!this.initialized) {
      throw new Error("DataStore not initialized yet");
    }
  }
}
