
import Banner from "./components/Banner";
import FeatureBatches from "./components/FeaturesBatchs";
import FeaturesShop from "./components/FeaturesShop";
import FeaturedProduct from "./components/FeaturesProduct";
import FeaturesOffer from "./components/FeaturesOffer";
import PeopleSay from "./components/PeopleSay";
import FAQSection from "./components/FAQSection";

export default function Home() {
  return (
  <div className="bg-[#F2F2F2]">
   <Banner/>
<FeatureBatches/>
<FeaturesOffer/>
<FeaturesShop/>
<FeaturedProduct/>
<PeopleSay/>
<FAQSection/>

  </div>
  );
}

