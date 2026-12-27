import { useState, type FormEvent } from "react";

import { paymentLimits, planTerms } from "@/content/payments";
import {
  addOns,
  encodePackage,
  money,
  monthToMonthFee,
  oneTime,
  plans,
  totals,
  type Package,
} from "@/content/pricing";
import { site } from "@/content/site";
import { startPayment, startPlan } from "@/lib/api/payments.functions";
import { Field, isEmail, SendError, Trap } from "./fields";
import { Btn, Icon, TextLink } from "./ui";

/** Reads "1,250.50" or "$1250" as 1250.5. Anything else is NaN. */
function parseAmount(value: string): number {
  const clean = value.replace(/[$,\s]/g, "");
  return /^\d+(\.\d{1,2})?$/.test(clean) ? Number(clean) : Number.NaN;
}

/** Sends the visitor to the Stripe page that `open` returns. */
function useCheckout() {
  const [status, setStatus] = useState<"idle" | "opening" | "failed">("idle");
  async function go(open: () => ReturnType<typeof startPlan>) {
    setStatus("opening");
    try {
      const result = await open();
      if (result.ok) window.location.assign(result.url);
      else setStatus("failed");
    } catch {
      setStatus("failed");
    }
  }
  return { status, go };
}

function PayFoot({ status, label }: { status: string; label: string }) {
  return (
    <>
      {status === "failed" && <SendError />}
      <div className="formfoot">
        <button className="btn btn--pink" disabled={status === "opening"} type="submit">
          {status === "opening" ? "Opening Stripe…" : label}
          <Icon name="arrow" size={14} />
        </button>
        <p>You pay on Stripe’s secure page. We never see your card number.</p>
      </div>
    </>
  );
}

export function PaymentForm() {
  const [v, setV] = useState({ amount: "", description: "", email: "", trap: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const { status, go } = useCheckout();
  const set = (key: keyof typeof v) => (value: string) => {
    setV((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: "" }));
  };

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    const amount = parseAmount(v.amount);
    const { min, max } = paymentLimits;
    const found: Record<string, string> = {};
    if (Number.isNaN(amount)) found.amount = "Enter an amount, like 1,250.00";
    else if (amount < min) found.amount = `The smallest payment here is ${money(min)}`;
    else if (amount > max) found.amount = `For more than ${money(max)}, call us first`;
    if (v.description.trim().length < 2) found.description = "Add an invoice number or project name";
    if (!isEmail(v.email)) found.email = "Enter the email for your receipt";
    setErrors(found);
    if (Object.keys(found).length) return;
    void go(() =>
      startPayment({ data: { amount, description: v.description, email: v.email, trap: v.trap } })
    );
  }

  return (
    <form className="formcard" noValidate onSubmit={onSubmit}>
      <h2>Pay the studio</h2>
      <p className="lead">For an invoice, a deposit or a one-time project.</p>
      <div className="fields">
        <Field
          error={errors.amount}
          inputMode="decimal"
          label="Amount (US dollars)"
          onChange={set("amount")}
          placeholder="0.00"
          value={v.amount}
        />
        <Field
          autoComplete="email"
          error={errors.email}
          label="Email for your receipt"
          onChange={set("email")}
          type="email"
          value={v.email}
        />
      </div>
      <Field
        error={errors.description}
        label="What’s it for?"
        onChange={set("description")}
        placeholder="Invoice number or project name"
        value={v.description}
      />
      <Trap onChange={set("trap")} value={v.trap} />
      <PayFoot label="Continue to payment" status={status} />
    </form>
  );
}

export function PlanCheckout({ pkg }: { pkg: Package }) {
  const [agreed, setAgreed] = useState(false);
  const [error, setError] = useState("");
  const { status, go } = useCheckout();
  const { monthly, once } = totals(pkg);
  const code = encodePackage(pkg);
  const picked = [...addOns, ...oneTime].filter((item) => pkg.items[item.id]);

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (!agreed) {
      setError("Check the box to agree before you pay");
      return;
    }
    void go(() => startPlan({ data: { package: code, agreed: true } }));
  }

  return (
    <form className="formcard" noValidate onSubmit={onSubmit}>
      <h2>Start your plan</h2>
      <p className="lead">Check your package, then set up monthly billing.</p>
      <ul className="paylist">
        <li>
          <span>{plans[pkg.plan].name}</span>
          <span>{money(plans[pkg.plan].price)}/mo</span>
        </li>
        {pkg.monthToMonth && (
          <li>
            <span>Month to month</span>
            <span>{money(monthToMonthFee)}/mo</span>
          </li>
        )}
        {picked.map((item) => {
          const count = pkg.items[item.id];
          const isOnce = oneTime.some((o) => o.id === item.id);
          return (
            <li key={item.id}>
              <span>
                {item.name}
                {count > 1 && ` ×${count}`}
              </span>
              <span>
                {money((item.price ?? 0) * count)}
                {isOnce ? " once" : "/mo"}
              </span>
            </li>
          );
        })}
        <li className="paylist__total">
          <span>Due today</span>
          <b>{money(monthly + once)}</b>
        </li>
        <li>
          <span>Then every month</span>
          <span>{money(monthly)}</span>
        </li>
      </ul>
      <label className="opt opt--wide">
        <input
          aria-describedby={error ? "agree-error" : undefined}
          aria-invalid={Boolean(error)}
          checked={agreed}
          onChange={(e) => {
            setAgreed(e.target.checked);
            setError("");
          }}
          type="checkbox"
        />
        <span>{planTerms(pkg)}</span>
      </label>
      {error && (
        <p className="field__error" id="agree-error">
          {error}
        </p>
      )}
      <PayFoot label="Set up monthly billing" status={status} />
    </form>
  );
}

/** Shown for a package that has no fixed price, or while payments are off. */
export function PayByPhone({ title, text }: { title: string; text: string }) {
  return (
    <div className="formcard">
      <h2>{title}</h2>
      <p className="lead">{text}</p>
      <div className="row">
        <Btn to={site.phoneHref}>Call {site.phone}</Btn>
        <TextLink to="/contact">Send a message</TextLink>
      </div>
    </div>
  );
}
