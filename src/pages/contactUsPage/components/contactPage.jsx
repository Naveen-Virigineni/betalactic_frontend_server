import { useState } from 'react'; 
import ContactImage from './images/contactImage.png';

const contactPage = () => {
  const [loading, setLoading] = useState(false);
  // NEW: State to handle the visual feedback message
  const [status, setStatus] = useState({ type: '', message: '' });

  const handleContactForm = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: '', message: '' }); // Reset status on new attempt

    const formData = {
      firstName: document.getElementById('firstName').value,
      lastName: document.getElementById('lastName').value,
      email: document.getElementById('email').value,
      phone: document.getElementById('phone').value,
      message: document.getElementById('message').value,
    };

    try {
      console.log("Attempting to connect to backend...");
      const response = await fetch('https://betalactic-backend-server.onrender.com/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      console.log("Succesfully connected to backend");
      const data = await response.json();
      if (data.success) {
        // Success Styling
        setStatus({ type: 'success', message: 'Thank you! Your message has been sent.' });
        e.target.reset(); 
      } else {
        // Error Styling from Backend
        setStatus({ type: 'error', message: 'Oops! ' + (data.error || 'Something went wrong.') });
      }
    } catch (error) {
      setStatus({ type: 'error', message: 'Connection failed. Please check if the server is running.' });
    } finally {
      setLoading(false);
      // Optional: Clear the message after 5 seconds
      setTimeout(() => setStatus({ type: '', message: '' }), 5000);
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col justify-center py-12 px-6 lg:px-20">
      <div className="max-w-7xl mx-auto w-full">
        <div className="flex flex-col-reverse lg:flex-row items-center gap-12 lg:gap-20">
          
          <div className="w-full lg:w-1/2">
            <h1 className="text-4xl lg:text-5xl font-bold text-[#0f172a] mb-2">Grow your wealth</h1>
            <p className="text-gray-500 text-lg mb-8">
              You can reach us anytime via <span className="text-gray-700 font-medium">help@contact.in</span>
            </p>

            <form className="space-y-5" onSubmit={handleContactForm}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">First name *</label>
                  <input id="firstName" type="text" placeholder="First name" className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gray-200" required />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Last name *</label>
                  <input id="lastName" type="text" placeholder="Last name" className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gray-200" required />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Email *</label>
                <input id="email" type="email" placeholder="you@company.com" className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gray-200" required />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Phone number</label>
                <div className="flex border border-gray-300 rounded-lg overflow-hidden focus-within:ring-2 focus-within:ring-gray-200">
                  <div className="flex items-center px-3 bg-white border-r border-gray-300">
                    <span className="text-sm text-gray-600 mr-1">IND</span>
                  </div>
                  <input id="phone" type="tel" placeholder="+91 00000-00000" className="w-full px-4 py-3 focus:outline-none" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Message *</label>
                <textarea id="message" rows="4" placeholder="Leave us a message..." className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gray-200 resize-none" required></textarea>
              </div>

              {/* BEAUTIFIED FEEDBACK SECTION */}
              {status.message && (
                <div className={`p-4 rounded-lg text-sm font-medium transition-all duration-300 ${
                  status.type === 'success' 
                    ? 'bg-green-50 text-green-700 border border-green-200' 
                    : 'bg-red-50 text-red-700 border border-red-200'
                }`}>
                  {status.message}
                </div>
              )}

              <button 
                type="submit"
                disabled={loading}
                className={`w-full bg-[#111111] text-white font-bold py-4 rounded-lg transition-colors ${loading ? 'opacity-50 cursor-not-allowed' : 'hover:bg-black'}`}
              >
                {loading ? (
                  <span className="flex items-center justify-center">
                    {/* Optional: Simple CSS Spinner */}
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Sending...
                  </span>
                ) : "Get Started"}
              </button>
            </form>
          </div>

          <div className="w-full lg:w-1/2 flex justify-center lg:justify-end">
            <div className="w-full max-w-[550px]">
              <img src={ContactImage} alt="Contact" className="w-full h-auto object-contain" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default contactPage;