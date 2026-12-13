function PricingCard({
  name,
  price,
  features,
  featured,
  yearly
}) {

  return (
    <article
      className={`card ${featured ? "card--featured" : ""}`}
    >

      {featured && (
        <span className="card__badge">
          Popular
        </span>
      )}

      <h3 className="card__name">
        {name}
      </h3>

      <p className="card__price">
        ${yearly ? price * 10 : price}

        <span>
          {yearly ? "/yr" : "/mo"}
        </span>
      </p>

      <ul className="card__features">

        {features.map((feature) => (
          <li key={feature}>
            {feature}
          </li>
        ))}

      </ul>

      <button
        type="button"
        className="card__btn"
      >
        Get Started
      </button>

    </article>
  );
}

export default PricingCard;