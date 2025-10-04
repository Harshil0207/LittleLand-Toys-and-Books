import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";
import Home from "./Home/Home";
import AboutUs from "./AboutUs/AboutUs";
import ProductList from "./Product/ProductList";
import ProductDetail from "./Product/ProductDetail";
import ContactUs from "./ContactUs/ContactUs";
import Plans from "./Plans/Plans";
import HowItWorks from "./HowItWorks/HowItWorks";
import TermsAndConditions from "./TermsAndConditions/TermsAndConditions";
import WhatsappButton from "./components/WhatsApp/WhatsappButton";
import ScrollToTop from "./components/ScrollToTop/ScrollToTop";
import LottieError from "./components/Error/LottieError";

function App() {
  return (
    <>
      <Router>
        <ScrollToTop />
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/product/:category" element={<ProductList />} />
          <Route
            path="/product-details/:type/:category/:id"
            element={<ProductDetail />}
          />
          <Route path="/plans" element={<Plans />} />
          <Route path="/how-it-works" element={<HowItWorks />} />
          <Route path="/about-us" element={<AboutUs />} />
          <Route path="/contact-us" element={<ContactUs />} />
          <Route
            path="/terms-and-conditions"
            element={<TermsAndConditions />}
          />
          <Route path="*" element={<div className="min-h-[60vh] flex items-center justify-center"><LottieError title="Page not found" description="The page you are looking for doesn't exist." /></div>} />
        </Routes>
        <WhatsappButton />
        <Footer />
      </Router>
    </>
  );
}

export default App;
