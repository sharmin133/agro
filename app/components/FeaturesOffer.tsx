"use client";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import Image from "next/image";
import { FaStar } from "react-icons/fa6";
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
    autoplaySpeed: 2500,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 3 } },
      { breakpoint: 768, settings: { slidesToShow: 2 } },
      { breakpoint: 480, settings: { slidesToShow: 1 } },
    ],
  };

  return (
    <section className="w-full py-16 bg-gradient-to-r from-green-200 via-green-50 to-green-200">
      <div className=" mx-24 px-6">
        <h2 className="text-3xl md:text-5xl font-bold text-green-800 mb-12 text-center">
          Special Offer - Today’s Hot Deals
        </h2>

        <Slider {...settings}>
          {hotDeals.map((product, index) => (
            <div key={index} className="px-3">
              <div className="relative bg-gradient-to-b from-white to-green-50/50 backdrop-blur-sm rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transform transition hover:scale-105">
                
                {/* Product Image */}
                <div className="relative w-full h-64">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover object-center rounded-t-3xl"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent rounded-t-3xl"></div>
                </div>

                {/* Product Info */}
                <div className="p-5 flex flex-col gap-2">
                  <h3 className="text-lg font-bold text-black">{product.name}</h3>
                  <p className="text-green-700 font-bold text-lg">${product.price}</p>

                  <div className="flex items-center gap-1">
                    {Array.from({ length: product.rating }, (_, i) => (
                      <FaStar key={i} className="text-yellow-400" />
                    ))}
                    {Array.from({ length: 5 - product.rating }, (_, i) => (
                      <FaStar key={i + product.rating} className="text-gray-300" />
                    ))}
                  </div>
                </div>

                {/* Bottom Layer Accent */}
                <div className="absolute bottom-0 left-0 w-full h-2 bg-gradient-to-r from-green-400 to-green-600 rounded-b-3xl"></div>
              </div>
            </div>
          ))}
        </Slider>

        {/* Custom Dot Style */}
        <style jsx global>{`
          .slick-dots {
            bottom: -25px;
          }
          .slick-dots li {
            margin: 0 6px;
          }
          .slick-dots li button {
            width: 12px;
            height: 12px;
            padding: 0;
            border-radius: 50%;
            background: white;
            border: 1px solid #16a34a; /* green-600 */
          }
          .slick-dots li.slick-active button {
            background: #16a34a; /* active green */
          }
        `}</style>
      </div>
    </section>
  );
};

export default FeaturesOffer;
