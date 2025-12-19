

const landingPage = () => {
  return (
    <div className="min-h-screen bg-white font-sans text-slate-900">
      {/* Navigation */}
      <nav className="flex items-center justify-between px-8 py-6 max-w-7xl mx-auto">
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-2 font-bold text-xl">
            <div className="w-6 h-6 bg-black flex items-center justify-center transform rotate-45">
              <div className="w-2 h-2 bg-white rounded-full"></div>
            </div>
            Acme Corp
          </div>
          <div className="hidden md:flex gap-6 text-sm font-medium text-gray-600">
            <a href="#" className="bg-gray-100 px-3 py-1 rounded-md text-black">Home</a>
            <a href="#" className="hover:text-black transition">Why us</a>
            <a href="#" className="hover:text-black transition">Contact Us</a>
          </div>
        </div>
        <div className="flex gap-4">
          <button className="px-5 py-2 text-sm font-semibold hover:bg-gray-50 rounded-lg border border-gray-200">
            Log in
          </button>
          <button className="px-5 py-2 text-sm font-semibold bg-black text-white rounded-lg hover:bg-gray-800 transition">
            Sign Up
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-8 pt-20 pb-12 flex flex-col lg:flex-row items-center gap-16">
        
        {/* Left Content */}
        <div className="lg:w-1/2">
          <h1 className="text-5xl lg:text-6xl font-bold leading-tight tracking-tight mb-8">
            Unlock Your Financial Potential Today with Proven Methods from Acme Corp
          </h1>
          <p className="text-gray-500 text-lg mb-10 max-w-lg leading-relaxed">
            At Acme Corp, we empower you to strategically build, expand, and safeguard 
            your financial future through tailored planning and smart investment choices.
          </p>
          <div className="flex gap-4">
            <button className="px-8 py-3 font-semibold border border-gray-300 rounded-lg hover:bg-gray-50 transition">
              Contact us
            </button>
            <button className="px-8 py-3 font-semibold bg-[#1a1a1a] text-white rounded-lg hover:bg-black transition">
              Get Started
            </button>
          </div>
        </div>

        {/* Right Graphic Section */}
        <div className="lg:w-1/2 relative">
          <div className="relative z-10 rounded-2xl border-[12px] border-slate-900 shadow-2xl overflow-hidden bg-white">
            {/* Mock Dashboard UI */}
            <div className="p-6 bg-white">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <p className="text-sm text-gray-500">Dashboard</p>
                  <h2 className="text-3xl font-bold">$18,880 <span className="text-green-500 text-sm font-normal">↑ 7.4%</span></h2>
                </div>
                <div className="flex gap-2 text-[10px] text-gray-400">
                  <span>12 months</span> <span>30 days</span> <span>7 days</span>
                </div>
              </div>
              {/* Simple SVG Chart Line */}
              <svg className="w-full h-32 text-purple-500" viewBox="0 0 400 100" fill="none">
                <path d="M0 80 Q 50 70, 100 85 T 200 60 T 300 40 T 400 20" stroke="currentColor" strokeWidth="3" fill="none" />
                <path d="M0 80 Q 50 70, 100 85 T 200 60 T 300 40 T 400 20 V 100 H 0 Z" fill="currentColor" fillOpacity="0.1" />
              </svg>
              
              <div className="grid grid-cols-2 gap-4 mt-6">
                <div className="p-4 border border-dashed border-gray-200 rounded-xl text-xs text-gray-400">
                  Create your first member
                </div>
                <div className="p-4 border border-dashed border-gray-200 rounded-xl text-xs text-gray-400">
                  Create a new post
                </div>
              </div>
            </div>
          </div>

          {/* Floating Mobile Phone Mockup */}
          <div className="absolute -left-12 bottom-[-20px] z-20 w-56 hidden md:block">
            <div className="rounded-[2.5rem] border-[8px] border-slate-900 bg-white shadow-2xl overflow-hidden aspect-[9/19]">
              <div className="p-4">
                <div className="w-8 h-8 bg-purple-100 rounded-lg mb-4"></div>
                <p className="text-[10px] text-gray-400">Dashboard</p>
                <p className="text-lg font-bold mb-4">$18,880</p>
                <div className="space-y-3">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="h-2 bg-gray-100 rounded-full w-full"></div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

      </main>
    </div>
  );
};

export default landingPage;