import ChartImage from './images/graph.png';
import CheckupImage from './images/table.png'; 
import BlueprintImage from './images/chart.png';

const AcmeFeature = ({ title, description, isActive, children }) => (
  <div className={`pl-6 border-l-2 mb-10 ${isActive ? 'border-gray-800' : 'border-gray-200'}`}>
    <h3 className="text-xl font-bold text-gray-900 mb-2">{title}</h3>
    <p className="text-gray-600 leading-relaxed mb-4 max-w-md">
      {description}
    </p>
    <a 
      href="#" 
      className="inline-flex items-center text-sm font-semibold text-gray-900 hover:underline"
    >
      Dive Deeper 
      <span className="ml-2">→</span>
    </a>
    {/* This "children" area will hold the mobile-only images */}
    {children}
  </div>
);

function firstPage() {
  return (
    <section className="bg-white py-20 px-6 md:px-20 max-w-7xl mx-auto font-sans">
      {/* Header Section */}
      <div className="mb-16 max-w-3xl">
        <h2 className="text-4xl font-bold text-gray-900 mb-6">Why Choose Acme Corp</h2>
        <p className="text-gray-500 text-lg leading-relaxed">
          At Acme Corp, we're dedicated to helping you make smart investment decisions 
          through diversified portfolios. Our expert team offers personalized guidance and 
          continuous support, ensuring your financial well-being and maximizing the value 
          of your time and investments.
        </p>
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        
        {/* Main Chart: Appears FIRST on mobile, RIGHT SIDE on desktop */}
        <div className="flex justify-center items-center order-first lg:order-last lg:sticky lg:top-20">
          <img 
            src={ChartImage} 
            alt="Financial Growth Chart" 
            className="w-full h-auto max-w-xl object-contain"
          />
        </div>

        {/* Features Column */}
        <div className="flex flex-col">
          <AcmeFeature 
            title="Holistic Financial Checkup"
            description="We delve into your financial health, examining income, expenses, assets, and aspirations to craft a strategy just for you."
            isActive={true}
          >
            {/* Image shown only on mobile (< 1024px) */}
            <img 
              src={CheckupImage} 
              alt="Checkup Illustration" 
              className="mt-6 w-full h-auto rounded-lg lg:hidden" 
            />
          </AcmeFeature>

          <AcmeFeature 
            title="Bespoke Financial Blueprints"
            description="We design a custom financial roadmap that aligns with your unique ambitions, timelines, and values."
            isActive={false}
          >
            {/* Image shown only on mobile (< 1024px) */}
            <img 
              src={BlueprintImage} 
              alt="Blueprint Illustration" 
              className="mt-6 w-full h-auto rounded-lg lg:hidden" 
            />
          </AcmeFeature>

          <AcmeFeature 
            title="Consistent Guidance and Updates"
            description="Securing your finances is a continuous voyage, not a one-off task. With consistent reviews, we ensure you remain on course."
            isActive={false}
          />
        </div>
        
      </div>
    </section>
  );
}

export default firstPage;