import { DataStore } from "./services/DataStore.mjs";
import { Catalog } from "./services/Catalog.mjs";

const store = await new DataStore().init();

const catalog = new Catalog(store);
console.log("productsWithoutInventory", catalog.getProductsWithoutInventory());
