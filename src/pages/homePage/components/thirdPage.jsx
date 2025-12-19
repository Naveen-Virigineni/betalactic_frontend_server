const services = [
  {
    title: "Wealth Management",
    description: "We provide guidance through secure wealth management strategies, assisting you in realizing both your immediate and long-range financial aspirations."
  },
  {
    title: "Estate Planning",
    description: "We employ strategic planning and investment tactics to assist you in minimizing your tax obligations on your earnings."
  },
  {
    title: "Investment Funds",
    description: "An investment fund represents a professionally handled investment platform, typically overseen by a dedicated asset management organization."
  },
  {
    title: "Global Investor Services",
    description: "Our global investor services are designed with a focus on the financial goals of international investors, addressing their specific investment preferences and objectives."
  }
];

const thirdPage = () => {
  return (
    <section className="bg-white py-20 px-8 md:px-24 lg:px-32 font-sans text-gray-900">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Section */}
        <div className="max-w-3xl mb-16">
          <h2 className="text-4xl font-bold mb-8">What We Offer</h2>
          <p className="text-gray-500 text-lg leading-relaxed">
            Our investment strategy integrates every element of your financial picture, 
            from debts and insurance to investments, planning, and taxes. We create a 
            comprehensive strategy that addresses all aspects of your unique wealth 
            management requirements.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-12">
          {services.map((service, index) => (
            <div key={index} className="flex flex-col border-l-4 border-gray-400 pl-6 py-2">
              <h3 className="text-xl font-bold mb-4">{service.title}</h3>
              <p className="text-gray-500 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default thirdPage;