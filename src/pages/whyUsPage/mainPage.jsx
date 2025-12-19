import Header from '../homePage/components/header.jsx';
import FirstPage from './components/firstPage.jsx';
import SecondPage from './components/secondPage.jsx';
import ThirdPage from './components/thirdPage.jsx';
import Footer from '../homePage/components/footer.jsx';
function mainPage(){
    return (
        <>
            <Header />
            <FirstPage />
            <SecondPage />
            <ThirdPage />
            <Footer />
        </>
    )
}
export default mainPage;