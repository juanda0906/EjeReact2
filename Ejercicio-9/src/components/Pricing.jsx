import './Pricing.css';

const plans = [
  { name: 'Basic', price: '$29', period: '/month', features: ['1 Project', '5GB Storage', 'Basic Support', 'Email Marketing'], popular: false },
  { name: 'Professional', price: '$79', period: '/month', features: ['5 Projects', '50GB Storage', 'Priority Support', 'SEO Optimization', 'Analytics'], popular: true },
  { name: 'Enterprise', price: '$199', period: '/month', features: ['Unlimited Projects', '500GB Storage', '24/7 Support', 'Custom Development', 'Dedicated Manager'], popular: false },
];

function Pricing() {
  return (
    <section id="pricing" className="pricing">
      <div className="container">
        <h2 className="section-title">Pricing Plans</h2>
        <p className="section-subtitle">Choose the perfect plan for your business</p>
        <div className="pricing-grid">
          {plans.map((plan, index) => (
            <div key={index} className={`pricing-card ${plan.popular ? 'popular' : ''}`}>
              {plan.popular && <div className="popular-badge">Most Popular</div>}
              <h3>{plan.name}</h3>
              <div className="price">
                <span className="amount">{plan.price}</span>
                <span className="period">{plan.period}</span>
              </div>
              <ul className="features">
                {plan.features.map((feature, idx) => (
                  <li key={idx}>✓ {feature}</li>
                ))}
              </ul>
              <button className="pricing-btn">Get Started</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Pricing;