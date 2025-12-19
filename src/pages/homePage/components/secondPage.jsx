
import { 
  FileText, 
  Laptop, 
  Headphones, 
  Target, 
  LineChart, 
  Coins 
} from 'lucide-react'; // Using Lucide icons for a clean look

const features = [
  {
    title: "Strategic Planning",
    description: "Acme Corp delivers impactful financial solutions, enhancing your life through expert guidance. We specialize in creating strong asset foundations that generate consistent income to support your desired lifestyle.",
    icon: <FileText className="w-6 h-6 text-white" />,
  },
  {
    title: "Schedule Consultations",
    description: "Our dedicated team keeps you updated on market trends and investment opportunities. We ensure you're well-informed and equipped to maximize your financial potential with Acme Corp's resources.",
    icon: <Laptop className="w-6 h-6 text-white" />,
  },
  {
    title: "Ongoing Assistance",
    description: "Acme Corp provides continuous support, ensuring all your investment questions and portfolio concerns are promptly addressed by our expert support team.",
    icon: <Headphones className="w-6 h-6 text-white" />,
  },
  {
    title: "Custom Strategies",
    description: "Secure your financial future with Acme Corp's expertly crafted portfolios. Our team guides you through top-performing assets, providing insight-driven transformations and personalized investment strategies for optimal results.",
    icon: <Target className="w-6 h-6 text-white" />,
  },
  {
    title: "Portfolio Checkups",
    description: "Acme Corp offers regular portfolio reviews, providing precise calculations of your returns and performance aligned with your financial goals. We guide you through market trends to exceed your objectives efficiently.",
    icon: <LineChart className="w-6 h-6 text-white" />,
  },
  {
    title: "Your Wealth, Our Focus",
    description: "We evaluate and compare diverse financial strategies to ensure your interests are paramount. Our mission is to help you expand and protect your assets for lasting financial security with Acme Corp.",
    icon: <Coins className="w-6 h-6 text-white" />,
  },
];

const SecondPage = () => {
  return (
    <section className="bg-white py-16 px-8 md:px-24 font-sans text-gray-800">
      {/* Header Section */}
      <div className="max-w-4xl mb-12">
        <h2 className="text-3xl font-bold mb-6">Our Client-Focused Approach</h2>
        <p className="text-gray-500 leading-relaxed text-lg">
          At Acme Corp, your financial success is our priority. We analyze various
          investment strategies to align with your goals. Our advisors guide you in growing
          and protecting your assets, ensuring a secure financial future and a comfortable
          lifestyle.
        </p>
      </div>

      {/* Grid Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.map((feature, index) => (
          <div 
            key={index} 
            className="bg-gray-50 p-8 rounded-xl flex flex-col items-start transition-all hover:shadow-md"
          >
            {/* Icon Container */}
            <div className="bg-black p-3 rounded-lg mb-6">
              {feature.icon}
            </div>
            
            <h3 className="text-xl font-bold mb-4">{feature.title}</h3>
            <p className="text-gray-500 leading-relaxed text-sm">
              {feature.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default SecondPage;