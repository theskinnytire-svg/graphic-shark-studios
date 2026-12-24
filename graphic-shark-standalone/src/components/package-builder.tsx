import { useNavigate } from "@tanstack/react-router";
import { useState } from "react";

import {
  addOns,
  budgets,
  decodePackage,
  emptyPackage,
  encodePackage,
  included,
  money,
  monthToMonthFee,
  oneTime,
  plans,
  totals,
  type AddOn,
  type OneTime,
  type Package,
  type PlanId,
} from "@/content/pricing";
import { Btn, Checks, Icon } from "./ui";

export function PackageBuilder({ code }: { code?: string }) {
  const navigate = useNavigate();
  const pkg = decodePackage(code) ?? emptyPackage;
  const [quoted, setQuoted] = useState(false);
  const [copied, setCopied] = useState(false);
  const { monthly, once, annual } = totals(pkg);
  const current = encodePackage(pkg);

  // The package lives in the URL, so it survives a refresh and can be shared.
  function update(next: Package, isQuoted = false) {
    setQuoted(isQuoted);
    setCopied(false);
    void navigate({
      to: "/pricing",
      search: { package: encodePackage(next) },
      replace: true,
      resetScroll: false,
    });
  }
  const setCount = (id: string, count: number) => {
    const items = { ...pkg.items };
    if (count > 0) items[id] = count;
    else delete items[id];
    update({ ...pkg, items });
  };

  const activeBudget = quoted
    ? "50k"
    : (budgets.find(
        (b) =>
          !b.quoted &&
          encodePackage({ plan: b.plan, monthToMonth: false, items: b.items }) === current
      )?.id ?? "own");

  async function copyLink() {
    const url = `${window.location.origin}/pricing?package=${current}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
    } catch {
      window.prompt("Copy this link", url);
    }
  }

  const rows = [...addOns, ...oneTime].filter((item) => pkg.items[item.id]);

  return (
    <div className="builder">
      <div>
        <div className="budget">
          <h2>What’s your annual budget?</h2>
          <p>Pick a budget and we’ll pre-build a package that fits. Change anything you like.</p>
          <div className="filters">
            {budgets.map((b) => (
              <button
                aria-pressed={activeBudget === b.id}
                className="fbtn"
                key={b.id}
                onClick={() =>
                  update({ plan: b.plan, monthToMonth: false, items: { ...b.items } }, b.quoted)
                }
                type="button"
              >
                {b.label}
              </button>
            ))}
            <button
              aria-pressed={activeBudget === "own"}
              className="fbtn"
              onClick={() => update(emptyPackage)}
              type="button"
            >
              Build my own
            </button>
          </div>
        </div>

        <div className="plans">
          {(Object.keys(plans) as PlanId[]).map((id) => {
            const plan = plans[id];
            return (
              <button
                aria-pressed={pkg.plan === id}
                className={`plan plan--${id}`}
                key={id}
                onClick={() => update({ ...pkg, plan: id })}
                type="button"
              >
                <span className="plan__tag">{plan.tag}</span>
                <span className="plan__name">{plan.name}</span>
                <span className="plan__price">
                  {plan.from && <small>from </small>}
                  {money(plan.price)}
                  <small>/mo</small>
                </span>
                <span className="plan__text">{plan.text}</span>
                <span className="plan__pick">
                  {pkg.plan === id ? (
                    <>
                      <Icon name="check" /> Selected
                    </>
                  ) : (
                    "Choose this plan"
                  )}
                </span>
              </button>
            );
          })}
        </div>
        <div className="included">
          <h3>Included in the $299 plan</h3>
          <Checks items={included} />
          <p className="hint">
            Not included: custom integrations, special features and backend admin access. Add them
            below, or step up to Full Custom.
          </p>
        </div>
        <label className="opt opt--wide">
          <input
            checked={pkg.monthToMonth}
            onChange={(e) => update({ ...pkg, monthToMonth: e.target.checked })}
            type="checkbox"
          />
          <span>
            <b>Prefer month to month?</b> Plans have a 12-month minimum. Add{" "}
            {money(monthToMonthFee)}/mo and cancel anytime.
          </span>
        </label>

        <h3 className="builder__title">Monthly add-ons</h3>
        <div className="addons">
          {addOns.map((item) => (
            <ItemCard count={pkg.items[item.id] ?? 0} item={item} key={item.id} per="/mo" set={setCount} />
          ))}
        </div>
        <h3 className="builder__title">One-time services</h3>
        <div className="addons">
          {oneTime.map((item) => (
            <ItemCard count={pkg.items[item.id] ?? 0} item={item} key={item.id} per="" set={setCount} />
          ))}
        </div>
      </div>

      <aside aria-label="Live estimate" className="estimate" id="estimate">
        <h2>Your package</h2>
        {quoted ? (
          <>
            <p className="estimate__quoted">
              Custom backend systems, admin tools and B2B platforms, scoped on a discovery call.
            </p>
            <p className="estimate__total">
              <span>Price</span>
              <b>Quoted by scope</b>
            </p>
            <Btn arrow to="/start">
              Book a discovery call
            </Btn>
          </>
        ) : (
          <>
            <ul>
              <li>
                <span>{plans[pkg.plan].name}</span>
                <span>
                  {plans[pkg.plan].from && "from "}
                  {money(plans[pkg.plan].price)}
                </span>
              </li>
              {pkg.monthToMonth && (
                <li>
                  <span>Month to month</span>
                  <span>{money(monthToMonthFee)}</span>
                </li>
              )}
              {rows.map((item) => {
                const count = pkg.items[item.id];
                const isOnce = oneTime.some((o) => o.id === item.id);
                return (
                  <li key={item.id}>
                    <span>
                      {item.name}
                      {count > 1 && ` ×${count}`}
                    </span>
                    <span>
                      {item.price === null
                        ? "Quoted"
                        : `${money(item.price * count)}${isOnce ? " once" : ""}`}
                    </span>
                  </li>
                );
              })}
            </ul>
            <div aria-live="polite">
              <p className="estimate__total">
                <span>Monthly total</span>
                <b>
                  {money(monthly)}
                  <small>/mo</small>
                </b>
              </p>
              <p className="estimate__line">
                <span>One-time total</span>
                <span>{money(once)}</span>
              </p>
              <p className="estimate__line">
                <span>Annual total</span>
                <span>{money(annual)}/yr</span>
              </p>
            </div>
            <Btn arrow search={{ package: current }} to="/start">
              Lock in this package
            </Btn>
            <button className="link" onClick={copyLink} type="button">
              {copied ? "Link copied" : "Copy link to this package"}
            </button>
          </>
        )}
        <p className="hint">
          Estimate only. Final scope and pricing are confirmed on your discovery call.
        </p>
      </aside>

      <a className="estimate-bar" href="#estimate">
        <span>Your package</span>
        <b>{quoted ? "Quoted by scope" : `${money(monthly)}/mo`}</b>
      </a>
    </div>
  );
}

function ItemCard({
  item,
  count,
  per,
  set,
}: {
  item: AddOn | OneTime;
  count: number;
  per: string;
  set: (id: string, count: number) => void;
}) {
  return (
    <div className={count ? "addon is-on" : "addon"}>
      <label>
        <input
          checked={count > 0}
          onChange={(e) => set(item.id, e.target.checked ? 1 : 0)}
          type="checkbox"
        />
        <span className="addon__name">{item.name}</span>
        <span className="addon__text">{item.text}</span>
        <span className="addon__price">
          {item.price === null ? "Quoted by scope" : `${money(item.price)}${per}`}
          {item.unit && ` per ${item.unit}`}
        </span>
      </label>
      {item.unit && count > 0 && (
        <div className="qty">
          <button aria-label={`One less: ${item.name}`} onClick={() => set(item.id, count - 1)} type="button">
            −
          </button>
          <span>{count}</span>
          <button
            aria-label={`One more: ${item.name}`}
            disabled={count >= 20}
            onClick={() => set(item.id, count + 1)}
            type="button"
          >
            +
          </button>
        </div>
      )}
    </div>
  );
}
