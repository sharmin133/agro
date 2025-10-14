"use client";
import Banner from "./components/Banner";
import FAQSection from "./components/FAQSection";
import FeatureBatches from "./components/FeaturesBatchs";
import FeaturesOffer from "./components/FeaturesOffer";
import FeaturedProduct from "./components/FeaturesProduct";
import FeaturesShop from "./components/FeaturesShop";
import Footer from "./components/Footer";
import NavbarWrapper from "./components/NavbarWrapper";
import PeopleSay from "./components/PeopleSay";


export default function Home() {
  return (
  <div className="bg-[#F2F2F2]">
    <NavbarWrapper></NavbarWrapper>
   <Banner/>
<FeatureBatches/>
<FeaturesOffer/>
<FeaturesShop/>
<FeaturedProduct/>
<PeopleSay/>
<FAQSection/>
<Footer></Footer>
  </div>

 
  );
}

