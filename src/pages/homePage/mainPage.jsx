import Header from './components/header.jsx';
import HeroSection from './components/heroSection.jsx';
import FirstPage from './components/firstPage.jsx';
import SecondPage from './components/secondPage.jsx';
import ThirdPage from './components/thirdPage.jsx';
import Footer from './components/footer.jsx';
function mainPage() {
    return (
        <>
            <Header />
            <br/>
            <HeroSection />
            <FirstPage />
            <SecondPage />
            <ThirdPage />
            <Footer />
        </>
    );
}
export default mainPage;