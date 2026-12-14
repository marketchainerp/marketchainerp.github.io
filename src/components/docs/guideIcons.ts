import { Coffee, Rocket, Shirt, ShoppingBasket, Smartphone } from "lucide-react";
import type { DocGuide } from "../../content/docs/types";

export const guideIcons: Record<DocGuide["icon"], typeof Rocket> = {
  rocket: Rocket,
  coffee: Coffee,
  smartphone: Smartphone,
  shirt: Shirt,
  "shopping-basket": ShoppingBasket,
};
