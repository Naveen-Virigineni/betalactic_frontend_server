
import { MapPin, Mail } from 'lucide-react';
import Logo from './logoIcon.jsx';
const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white pt-16 pb-8 px-8 md:px-24 lg:px-32 font-sans text-gray-600">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Column 1: Brand & Contact */}
          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-2 text-black font-bold text-2xl">
              <Logo />
            </div>
            
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 mt-1 shrink-0" />
                <p>123 Gulmohar Avenue, Mumbai, MH 400001</p>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 shrink-0" />
                <p>help@contact.in</p>
              </div>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="text-gray-900 font-bold mb-6">Quick Links</h4>
            <ul className="space-y-4">
              <li><a href="#" className="hover:text-black transition-colors">Terms & Conditions</a></li>
              <li><a href="#" className="hover:text-black transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-black transition-colors">About us</a></li>
              <li><a href="#" className="hover:text-black transition-colors">Why us</a></li>
              <li><a href="#" className="hover:text-black transition-colors">Contact Us</a></li>
            </ul>
          </div>

          {/* Column 3: Useful Links */}
          <div>
            <h4 className="text-gray-900 font-bold mb-6">Useful Links</h4>
            <ul className="space-y-4">
              <li><a href="#" className="hover:text-black transition-colors">NSE</a></li>
              <li><a href="#" className="hover:text-black transition-colors">AMFI</a></li>
              <li><a href="#" className="hover:text-black transition-colors">SEBI</a></li>
              <li><a href="#" className="hover:text-black transition-colors">RBI</a></li>
              <li><a href="#" className="hover:text-black transition-colors">IRDA</a></li>
            </ul>
          </div>

          {/* Column 4: App Download */}
          <div>
            <h4 className="text-gray-900 font-bold mb-6">Get the app</h4>
            <div className="space-y-4">
              <a href="#" className="block transition-transform hover:scale-105">
                <img 
                  src="https://upload.wikimedia.org/wikipedia/commons/3/3c/Download_on_the_App_Store_Badge.svg" 
                  alt="Download on App Store" 
                  className="h-10"
                />
              </a>
              <a href="#" className="block transition-transform hover:scale-105">
                <img 
                  src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg" 
                  alt="Get it on Google Play" 
                  className="h-10"
                />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-200 pt-8">
          <p className="text-sm">© {currentYear} All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;