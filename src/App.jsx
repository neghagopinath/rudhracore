import Header from "./components/Header";
import CategoryNavbar from "./components/CategoryNavbar";
import Hero from "./components/Hero";
import PromoCards from "./components/PromoCards";
import Categories from "./components/Categories";
import FeaturedProducts from "./components/FeaturedProducts";
import WhyChoose from "./components/WhyChoose";
import BestSellers from "./components/BestSellers";
import Testimonials from "./components/Testimonials";
import OurStory from "./components/OurStory";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <Header />
      <CategoryNavbar />
      <Hero />
      <PromoCards />
      <Categories />
      <FeaturedProducts />
      <WhyChoose />
        <BestSellers />
        <Testimonials/>
        <OurStory />
        <Footer/>
    </>
  );
}

export default App;