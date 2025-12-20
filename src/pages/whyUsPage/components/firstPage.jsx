import { useNavigate } from "react-router-dom";
const FirstPage = () => {
  const navigate = useNavigate();
  return (
    <section className="min-h-screen bg-white flex flex-col justify-center px-8 md:px-24 lg:px-32">
      <div className="max-w-5xl">
        {/* Section Title */}
        <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-8 tracking-tight">
          Why Choose Us?
        </h1>

        {/* Section Body Text */}
        <p className="text-xl md:text-2xl text-gray-500 leading-relaxed mb-12 max-w-4xl">
          At Acme Corp, we understand that planning for the future can be overwhelming. 
          That's why we offer tailored financial solutions designed to give you control and 
          confidence. Our dedicated team is committed to creating a personalized plan 
          that not only meets your goals but also secures your financial well-being.
        </p>

        {/* Button Container */}
        <div className="flex flex-col sm:flex-row gap-4 pt-4">
          <button onClick={()=>navigate("/contact-us")} className="px-8 py-3 text-lg font-semibold text-gray-900 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors shadow-sm">
            Contact Us
          </button>
          
          <button className="px-8 py-3 text-lg font-semibold text-white bg-[#121212] border border-[#121212] rounded-lg hover:bg-gray-800 transition-colors shadow-sm">
            Get Started
          </button>
        </div>
      </div>
    </section>
  );
};

export default FirstPage;