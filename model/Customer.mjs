export const CustomerTier = {
  VIP: "VIP",
  STANDARD: "STANDARD",
};

export class Customer {
  constructor({ id, email, tier }) {
    this.id = id;
    this.email = email;
    this.tier = tier;
  }
}
