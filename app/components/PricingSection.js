'use client';

export default function PricingSection() {
  const handleSelectPlan = (planName, planPrice) => {
    // Store plan info in sessionStorage for the contact form
    const planInfo = `${planName} - ${planPrice}`;
    sessionStorage.setItem('selectedPlan', planInfo);
    
    // Scroll to contact section
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
      // Trigger a custom event to notify the contact form
      window.dispatchEvent(new CustomEvent('planSelected', { detail: { plan: planInfo } }));
    }
  };

  const plans = [
    {
      name: 'Basic',
      price: '₹4999',
      period: 'Monthly',
      description: 'Perfect for small businesses getting started',
      features: [
        'PMO Setup Support',
        'Basic Schedule Management',
        'Email Support',
        'Monthly Reports',
        'Standard Digital Controls'
      ],
      popular: false,
      color: 'from-blue-500 to-cyan-500'
    },
    {
      name: 'Pro',
      price: '₹14999',
      period: 'Monthly',
      description: 'Ideal for growing businesses',
      features: [
        'Full PMO Setup & Governance',
        'Advanced Schedule Management',
        'Contract Governance',
        'Risk Management (RAID)',
        'Priority Support',
        'Weekly Reports',
        'Digital Controls Integration'
      ],
      popular: true,
      color: 'from-purple-500 to-pink-500'
    },
    {
      name: 'Enterprise',
      price: '₹34999',
      period: 'Monthly',
      description: 'Tailored solutions for large organizations',
      features: [
        'Complete PMO Suite',
        'Master Schedule Management',
        'Full Contract Governance',
        'Comprehensive Risk Management',
        'Advanced Digital Controls',
        'Advisory Services',
        '24/7 Premium Support',
        'Dedicated Account Manager',
        'Custom Integrations'
      ],
      popular: false,
      color: 'from-pink-500 to-red-500'
    }
  ];

  return (
    <section id="pricing" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold mb-4">
            Pricing
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Pricing Plans
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Flexible pricing options designed to scale with your business
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative bg-white rounded-2xl p-8 shadow-lg border-2 transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 ${
                plan.popular
                  ? 'border-purple-500 scale-105 md:scale-110'
                  : 'border-gray-100 hover:border-blue-300'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-1 rounded-full text-sm font-semibold">
                    Most Popular
                  </span>
                </div>
              )}
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                <div className="mb-2">
                  <span className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent block">
                    {plan.price}
                  </span>
                  {plan.period && (
                    <span className="text-gray-600 text-sm block mt-1">{plan.period}</span>
                  )}
                </div>
                <p className="text-gray-600 text-sm">{plan.description}</p>
              </div>
              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start gap-3">
                    <div className={`w-5 h-5 bg-gradient-to-r ${plan.color} rounded-full flex items-center justify-center flex-shrink-0 mt-0.5`}>
                      <span className="text-white text-xs">✓</span>
                    </div>
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>
              <button
                onClick={() => handleSelectPlan(plan.name, plan.price)}
                className={`w-full py-4 rounded-lg font-semibold text-lg transition-all duration-300 ${
                  plan.popular
                    ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:shadow-xl hover:scale-105'
                    : 'bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:shadow-xl hover:scale-105'
                }`}
              >
                Choose
              </button>
            </div>
          ))}
        </div>
        <div className="text-center mt-12">
          <p className="text-gray-600 mb-4">
            Need a custom solution? We&apos;re here to help.
          </p>
          <a
            href="#contact"
            className="text-blue-600 font-semibold hover:text-blue-700 transition-colors"
          >
            Contact us for a custom quote →
          </a>
        </div>
      </div>
    </section>
  );
}

