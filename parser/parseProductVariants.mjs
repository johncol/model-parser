import { ProductVariant } from "../model/ProductVariant.mjs";
import { parseCsv } from "./parseCsv.mjs";

export const parseProductVariants = async (products) => {
  const valuesList = await parseCsv("./data/variants.csv", "variant_id");

  return valuesList.map((values) => {
    const productId = values[1];
    const product = products.find((product) => (product.id === productId));
    if (!product) {
      console.warn(`No product found for product variant id ${values[0]}`);
    }

    return new ProductVariant({
      id: values[0],
      option: values[2],
      color: values[3],
      size: values[4],
      priceCents: Number(values[5]),
      inventory: Number(values[6]),
      product,
    });
  });
};
