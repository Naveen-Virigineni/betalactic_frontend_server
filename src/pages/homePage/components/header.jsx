import { useState } from 'react';
import Logo from './logoIcon.jsx';
import { useNavigate } from 'react-router-dom';

const header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  return (
    <nav className="relative flex items-center justify-between px-[8%] py-4 bg-white border-b border-gray-100">
      {/* Left: Logo and Desktop Nav */}
      <div className="flex items-center gap-8">
        <div className="flex items-center gap-2">
          <Logo />
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          <button onClick={() => navigate('/')} className="px-4 py-1.5 text-sm font-semibold text-slate-900 bg-white border border-gray-200 rounded-md shadow-sm">
            Home
          </button>
          <button onClick={() => navigate('/why-us')} className="text-sm font-medium text-gray-500 hover:text-slate-900 transition-colors">
            Why us
          </button>
          <button onClick={()=>navigate('/contact-us')} className="text-sm font-medium text-gray-500 hover:text-slate-900 transition-colors">
            Contact Us
          </button>
        </div>
      </div>

      {/* Right: Desktop Auth & Mobile Toggle */}
      <div className="flex items-center gap-3">
        {/* Desktop Auth */}
        <div className="hidden md:flex items-center gap-3">
          <button className="px-5 py-2 text-sm font-semibold text-slate-900 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-all">
            Log in
          </button>
          <button className="px-5 py-2 text-sm font-semibold text-white bg-[#111111] rounded-lg hover:bg-black transition-all">
            Sign Up
          </button>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 text-gray-900 focus:outline-none"
          aria-label="Toggle Menu"
        >
          <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="fixed inset-0 z-50 bg-white flex flex-col md:hidden">
          <div className="flex items-center justify-between px-[8%] py-4 border-b border-gray-100">
            <div className="flex items-center gap-2">
              <Logo />
            </div>
            <button onClick={() => setIsOpen(false)} className="p-2">
              <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div className="flex flex-col mt-4">
            <a href="/" className="px-8 py-4 text-lg font-medium text-gray-800 bg-gray-50 border-r-4 border-black">
              Home
            </a>

            <a href="/about" className="px-8 py-4 text-lg font-medium text-gray-600 hover:bg-gray-50">
              About us
            </a>
            <a onClick={()=>navigate('/why-us')} className="px-8 py-4 text-lg font-medium text-gray-600 hover:bg-gray-50">
              Why us
            </a>
            <button onClick={()=>navigate('/contact-us')} className="px-8 py-4 text-lg font-medium text-gray-600 hover:bg-gray-50">
              Contact Us
            </button>
          </div>
          <div className="mt-4 px-6">
             <div className="border-t border-gray-400 border-dashed w-full"></div>
          </div>
          <div className="px-6 py-6  flex flex-col gap-4">
            <button className="w-full py-4 font-bold text-white bg-black rounded-xl text-lg shadow-lg active:scale-95 transition-transform">
              Sign Up
            </button>
            <button className="w-full py-4 font-bold text-black bg-white border-2 border-gray-100 rounded-xl text-lg active:scale-95 transition-transform">
              Log in
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default header;