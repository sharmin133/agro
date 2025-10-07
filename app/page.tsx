
import Banner from "./components/Banner";
import FeatureBatches from "./components/FeaturesBatchs";
import FeaturesShop from "./components/FeaturesShop";
import FeaturedProduct from "./components/FeaturesProduct";
import FeaturesOffer from "./components/FeaturesOffer";

export default function Home() {
  return (
  <div className="bg-[#F2F2F2]">
   <Banner></Banner>
<FeatureBatches></FeatureBatches>
<FeaturesOffer></FeaturesOffer>
<FeaturesShop></FeaturesShop>
<FeaturedProduct></FeaturedProduct>

  </div>
  );
}

