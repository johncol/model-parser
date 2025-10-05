### Model Parser

A Node.js data parsing and modeling system for e-commerce data. Parses CSV and JSON files to create structured models for products, variants, orders, customers, and promotions.

#### Structure

- **`model/`** - Domain models (Product, ProductVariant, Order, OrderLine, Customer, Promotion)
- **`parser/`** - CSV and JSON parsers that transform raw data into model instances
- **`services/`** - DataStore (loads and initializes all data) and Catalog (query interface)
- **`data/`** - Source data files (orders.json, products.csv, variants.csv, promotions.json)

#### Usage

```javascript
import { DataStore } from "./services/DataStore.mjs";
import { Catalog } from "./services/Catalog.mjs";

const store = await new DataStore().init();
const catalog = new Catalog(store);

// Example: Get products without inventory
console.log(catalog.getProductsWithoutInventory());
```

#### Requirements

Node.js with ES modules support
