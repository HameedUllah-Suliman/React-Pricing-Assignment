import { useState } from "react";
import PricingCard from "./PricingCard";

function PricingSection({ plans }) {

  const [billing, setBilling] = useState("monthly");

  const yearly = billing === "yearly";

  return (
    <section className="pricing">

      <h2 className="pricing__title">
        Choose Your Plan
      </h2>

      <div className="billing-toggle">

        <button
          type="button"
          className={billing === "monthly" ? "active" : ""}
          onClick={() => setBilling("monthly")}
        >
          Monthly
        </button>

        <button
          type="button"
          className={billing === "yearly" ? "active" : ""}
          onClick={() => setBilling("yearly")}
        >
          Yearly
        </button>

      </div>

      <div className="pricing__grid">

        {plans.map((plan) => (

          <PricingCard
            key={plan.id}
            name={plan.name}
            price={plan.price}
            features={plan.features}
            featured={plan.featured}
            yearly={yearly}
          />

        ))}

      </div>

    </section>
  );
}

export default PricingSection;