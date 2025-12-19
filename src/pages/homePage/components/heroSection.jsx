
import dashBoard from './images/dashBoard.jpg';
import mobileMockup from './images/iphoneLayout.png';
import ContactButton from './contactUsButton.jsx';
import GetStaeted from './getStartedButton.jsx';
const heroSection = () => {
  return (
    <section className=" min-h-screen flex items-center justify-center p-6 md:p-12 lg:p-20 bg-white">
      <div className="max-w-7xl w-full flex flex-col lg:flex-row-reverse items-center gap-12 lg:gap-20">
        {/* IMAGE SECTION: Overlapping Layout */}
        <div className="relative w-full lg:w-1/2 flex justify-center items-center">
            {/* Desktop Dashboard (The Background Image) */}
            <div className="w-[80%] h-auto shadow-2xl rounded-[20px] overflow-hidden border-[6px] border-[#101828]">
                <img 
                    src={dashBoard} 
                    alt="Desktop Dashboard" 
                    className="w-full h-auto block"
                />
            </div>
            {/* Mobile Mockup - Reduced min/max width to decrease height */}
            <div className="absolute left-[5%] -bottom-4 w-[25%] min-w-[120px] max-w-[200px] z-10">
                <img 
                    src={mobileMockup} 
                    alt="Mobile View" 
                    className="w-full h-auto drop-shadow-[0_25px_25px_rgba(0,0,0,0.2)]"
                />
            </div>
        </div>

        {/* TEXT SECTION */}
        <div className="w-full lg:w-1/2 text-left space-y-6 md:space-y-8">
          <h1 className="text-4xl md:text-1xl lg:text-5xl font-bold text-gray-900 leading-tight">
            Unlock Your Financial Potential Today with Proven Methods from Acme Corp
          </h1>
          
          <p className="text-lg md:text-xl text-gray-600 leading-relaxed max-w-2xl">
            At Acme Corp, we empower you to strategically build, expand, and safeguard 
            your financial future through tailored planning and smart investment choices.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <GetStaeted />
            <ContactButton />
          </div>
        </div>

      </div>
    </section>
  );
};

export default heroSection;