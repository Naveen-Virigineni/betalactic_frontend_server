import React from 'react';
// Main large illustration for desktop
import money from './images/money.png'; 
// Individual section images for mobile
import SafeGuarding from './images/safeGuarding.png';
import FuturePlanning from './images/futurePlanning.png';
import RetirementPlanning from './images/retirementPlanning.png';
import TaxOptimize from './images/taxOptimize.png';

const SecondPage = () => {
  const features = [
    {
      title: "Strategic Investment",
      description: "Our approach ensures your investments align perfectly with your goals. We get to know you, so we can recommend the best options for your future.",
      image: money, // Using the money image for both mobile section 1 and desktop right-side
      isActive: true,
    },
    {
      title: "Safeguarding Assets",
      description: "We understand concerns about rising costs and unforeseen events. Our strategies are designed to protect your savings during critical times.",
      image: SafeGuarding,
    },
    {
      title: "Future Planning",
      description: "Take control of your legacy. Decide who benefits, how, and when. With careful planning, your vision becomes a lasting reality for your loved ones.",
      image: FuturePlanning,
    },
    {
      title: "Retirement Planning",
      description: "We help create realistic plans for your retirement income. As your life evolves, we adjust your income to ensure you can enjoy every moment.",
      image: RetirementPlanning,
    },
    {
      title: "Tax Optimized",
      description: "We navigate the complexities of taxable, tax-deferred, and tax-free investments. Our planning minimizes future tax burdens for your family.",
      image: TaxOptimize,
    },
  ];

  return (
    <div className="min-h-screen bg-white font-sans p-6 md:p-16 lg:p-24">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-16">
          Why Choose Acme Corp
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          
          {/* Left Column: Text Features */}
          <div className="space-y-12">
            {features.map((feature, index) => (
              <div 
                key={index} 
                className={`pl-6 ${feature.isActive ? 'border-l-4 border-gray-400' : 'border-l-4 border-transparent'}`}
              >
                {/* MOBILE ONLY IMAGES: 
                  Visible on small screens, hidden on 'lg' screens and up 
                */}
                {feature.image && (
                  <img 
                    src={feature.image} 
                    alt={feature.title} 
                    className="w-full max-w-xs h-auto mb-6 rounded-lg lg:hidden" 
                  />
                )}
                
                <h3 className="text-xl font-bold text-gray-800 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-500 leading-relaxed text-sm md:text-base max-w-md">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>

          {/* DESKTOP ONLY IMAGE: 
            Hidden on mobile, visible on 'lg' screens.
            Placed on the right, sticky so it stays as you scroll.
          */}
          <div className="hidden lg:block lg:sticky lg:top-24">
            <img 
              src={money} 
              alt="Strategic Investment Illustration" 
              className="w-full max-w-lg h-auto object-contain"
            />
          </div>

        </div>
      </div>
    </div>
  );
};

export default SecondPage;