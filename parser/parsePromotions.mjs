import {
  FreeShippingPromotion,
  PercentOffPromotion,
  PromotionType,
} from "../model/Promotion.mjs";
import { parseJson } from "./parseJson.mjs";

export const parsePromotions = async () => {
  const data = await parseJson("./data/promotions.json");

  return data
    .map((item) => {
      const id = item.promo_id;
      const type = item.type;

      if (type === PromotionType.PERCENT_OFF) {
        return new PercentOffPromotion({
          id,
          type,
          value: item.value,
          appliesTo: item.applies_to,
          targetId: item.applies_to,
        });
      }

      if (type === PromotionType.FREE_SHIPPING) {
        return new FreeShippingPromotion({
          id,
          type,
          thresholdCents: item.threshold_cents,
        });
      }

      console.warn(
        `Promotion of type "${type}" not supported. Skipping promotion object.`
      );
      return undefined;
    })
    .filter((promotion) => promotion !== undefined);
};
