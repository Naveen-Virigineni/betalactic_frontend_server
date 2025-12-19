import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './pages/homePage/mainPage.jsx';
import WhyUsPage from './pages/whyUsPage/mainPage.jsx';
import ContactPage from './pages/contactUsPage/main.jsx';
function App() {
  
  return (
    <>
      <Router>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/why-us" element={<WhyUsPage />} />
          <Route path="/contact-us" element={<ContactPage />} />
        </Routes>
      </Router>
    </>
  )
}

export default App
