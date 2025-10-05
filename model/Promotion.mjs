export const PromotionType = {
  PERCENT_OFF: 'PERCENT_OFF',
  FREE_SHIPPING: 'FREE_SHIPPING',
}

export class Promotion {
  constructor({ id, type }) {
    this.id = id;
    this.type = type;
  }
}

export class PercentOffPromotion extends Promotion {
  constructor({ id, type, value, appliesTo, targetId }) {
    super({ id, type });
    this.value = value;
    this.appliesTo = appliesTo;
    this.targetId = targetId;
  }
}

export class FreeShippingPromotion extends Promotion {
  constructor({ id, type, thresholdCents }) {
    super({ id, type });
    this.thresholdCents = thresholdCents;
  }
}
