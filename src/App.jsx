import PricingSection from "./PricingSection";
import "./pricing.css";

const plans = [
  {
    id: 1,
    name: "Basic",
    price: 9,
    features: [
      "1 Project",
      "5 GB Storage",
      "Email Support"
    ],
    featured: false
  },
  {
    id: 2,
    name: "Pro",
    price: 19,
    features: [
      "10 Projects",
      "50 GB Storage",
      "Priority Support"
    ],
    featured: true
  },
  {
    id: 3,
    name: "Business",
    price: 49,
    features: [
      "Unlimited Projects",
      "200 GB Storage",
      "24/7 Support"
    ],
    featured: false
  }
];

function App() {
  return (
    <PricingSection plans={plans} />
  );
}

export default App;