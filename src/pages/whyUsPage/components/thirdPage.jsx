
const thirdPage = () => {
  return (
    <div className="min-h-[60vh] flex items-center justify-center bg-white px-6 py-12">
      {/* Outer Container with subtle rounded background */}
      <div className="max-w-6xl w-full bg-gray-50 rounded-[40px] p-12 md:p-20 lg:p-32 text-center">
        
        {/* Subheading */}
        <p className="text-gray-500 font-medium uppercase tracking-wider mb-6 text-sm sm:text-base">
          Financial Services
        </p>

        {/* Main Text Content */}
        <h2 className="text-2xl md:text-2xl lg:text-4xl justify-center font-semibold text-gray-900 leading-[1.3] md:leading-[1.4] max-w-5xl mx-auto">
          With Acme Corp's strategic solutions, you can rest easy 
          about your financial future and dedicate your time to what 
          truly matters. Our expert advisors offer tailored guidance to 
          help you maximize your savings and achieve your long-term 
          financial aspirations.
        </h2>
        
      </div>
    </div>
  );
};

export default thirdPage;