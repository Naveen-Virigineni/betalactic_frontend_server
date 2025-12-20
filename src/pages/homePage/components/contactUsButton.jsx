import { useNavigate } from 'react-router-dom';
function contactUsButton() {
    const navigate = useNavigate();
    return (
        <button onClick={()=>navigate("/contact-us")} className="w-full sm:w-auto px-10 py-4 bg-white border border-gray-300 text-gray-900 font-semibold rounded-xl shadow-sm hover:bg-gray-50 transition-all order-2 sm:order-1">
              Contact us
        </button>
    )
}
export default contactUsButton;