import { parseJson } from "./parseJson.mjs";
import { Customer } from "./../model/Customer.mjs";
import { OrderLine } from "./../model/OrderLine.mjs";
import { Order } from "./../model/Order.mjs";

export const parseOrdersAndCustomers = async (productVariants) => {
  const data = await parseJson("./data/orders.json");

  const customers = parseCustomers(data);

  const orders = parseOrders(data, customers, productVariants);

  return {
    customers,
    orders,
  };
};

const parseCustomers = (data) => {
  return data
    .map((item) => item.customer)
    .map(
      ({ id, email, tier }) =>
        new Customer({
          id,
          email,
          tier,
        })
    );
};

const parseOrders = (data, customers, productVariants) => {
  return data
    .map((order) => {
      const id = order.order_id;

      const customer = customers.find(
        (customer) => customer.id === order.customer.id
      );
      if (!customer) {
        console.error(`No customer found for order id ${id}`);
        return undefined;
      }

      const lines = order.lines
        .map((line) => parseOrderLine(line, productVariants))
        .filter((orderLine) => orderLine !== undefined);

      return new Order({
        id,
        customer,
        lines,
        shippingCents: Number(order.shipping_cents),
      });
    })
    .filter((order) => order !== undefined);
};

const parseOrderLine = (line, productVariants) => {
  const variantId = line.variant_id;
  const productVariant = productVariants.find(
    (productVariant) => productVariant.id === variantId
  );

  if (!productVariant) {
    console.warn(`No product variant found for variant id ${variantId}`);
    return undefined;
  }

  return new OrderLine({
    productVariant,
    quantity: Number(line.qty),
  });
};
