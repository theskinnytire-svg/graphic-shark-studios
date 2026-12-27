import { money, totals, type Package } from "./pricing";

/** Smallest and largest one-time payment the pay page accepts, in dollars. */
export const paymentLimits = { min: 10, max: 25000 };

/** What a client agrees to before a monthly plan starts. */
export function planTerms(pkg: Package): string {
  const { monthly, once } = totals(pkg);
  const today = once
    ? `${money(monthly + once)} today (${money(once)} of it one time), then ${money(monthly)} every month`
    : `${money(monthly)} today and every month after`;
  return pkg.monthToMonth
    ? `I agree to pay ${today}, plus any sales tax, until I cancel. There is no minimum term.`
    : `I agree to pay ${today}, plus any sales tax. The plan has a 12-month minimum, then continues monthly until I cancel.`;
}
