import { open } from "node:fs/promises";
import { Product } from "../model/Product.mjs";
import { parseCsv } from "./parseCsv.mjs";

export const parseProducts = async () => {
  const valuesList = await parseCsv("./data/products.csv", "product_id");

  return valuesList.map(
    (values) =>
      new Product({
        id: values[0],
        sku: values[1],
        name: values[2],
      })
  );
};
