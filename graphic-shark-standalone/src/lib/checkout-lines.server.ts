import type Stripe from "stripe";

import {
  addOns,
  monthToMonthFee,
  oneTime,
  plans,
  type Package,
} from "@/content/pricing";

type Line = Stripe.Checkout.SessionCreateParams.LineItem;

/** Stripe's tax category for "Website Design". Confirm with your tax advisor. */
const TAX_CODE = "txcd_10701200";

function line(name: string, dollars: number, quantity = 1, monthly = false): Line {
  return {
    quantity,
    price_data: {
      currency: "usd",
      unit_amount: Math.round(dollars * 100),
      tax_behavior: "exclusive",
      product_data: { name, tax_code: TAX_CODE },
      ...(monthly && { recurring: { interval: "month" as const } }),
    },
  };
}

export const paymentLine = (description: string, dollars: number) => line(description, dollars);

/** Prices always come from src/content/pricing.ts, never from the browser. */
export function packageLines(pkg: Package): Line[] {
  const count = (id: string) => pkg.items[id] ?? 0;
  const plan = plans[pkg.plan];
  return [
    line(plan.name, plan.price, 1, true),
    ...(pkg.monthToMonth ? [line("Month to month", monthToMonthFee, 1, true)] : []),
    ...addOns.filter((i) => count(i.id)).map((i) => line(i.name, i.price, count(i.id), true)),
    ...oneTime
      .filter((i) => i.price !== null && count(i.id))
      .map((i) => line(i.name, i.price as number, count(i.id))),
  ];
}
