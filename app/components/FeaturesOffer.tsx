"use client";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import Image from "next/image";
import { FiStar } from "react-icons/fi";
import Slider from "react-slick";
import productsData from "../data/products.json";

const hotDeals = productsData.slice(0, 10);

const FeaturesOffer = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 600,
    slidesToShow: 4,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 3 } },
      { breakpoint: 768, settings: { slidesToShow: 2 } },
      { breakpoint: 480, settings: { slidesToShow: 1 } },
    ],
  };

  return (
    <section className="w-full py-12 bg-yellow-50">
      <div className=" mx-24 px-6">
        <h2 className="text-3xl font-bold text-green-700 mb-8 text-center">
          Special Offer - Today’s Hot Deals
        </h2>

        <Slider {...settings}>
          {hotDeals.map((product, index) => (
            <div key={index} className="px-3">
              <div className="bg-white shadow-lg rounded-xl overflow-hidden flex flex-col">
                <div className="relative w-full h-64">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover object-center"
                  />
                </div>

                <div className="p-4 flex flex-col gap-2">
                  <h3 className="text-lg font-semibold text-green-700">{product.name}</h3>
                  <p className="text-green-800 font-bold">${product.price}</p>

                  <div className="flex text-yellow-400">
                    {Array.from({ length: product.rating }, (_, i) => (
                      <FiStar key={i} />
                    ))}
                    {Array.from({ length: 5 - product.rating }, (_, i) => (
                      <FiStar key={i + product.rating} className="text-gray-300" />
                    ))}
                  </div>

                  
                
                </div>
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </section>
  );
};

export default FeaturesOffer;
