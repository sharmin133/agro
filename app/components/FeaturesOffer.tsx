"use client";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import Image from "next/image";
import { Star } from "lucide-react";
import Slider from "react-slick";
import { useEffect, useState } from "react";
import { getProducts } from "@/app/actions/getProductActions";
import { TbCoinTaka } from "react-icons/tb";
import { PiCurrencyInrDuotone } from "react-icons/pi";
import { FaDollarSign } from "react-icons/fa";
import { useCurrency } from "@/app/context/CurrencyContext";

interface ProductType {
  id: number;
  name: string;
  price: number;
  rating: number;
  image: string;
  category: { name: string };
}

const FeaturesOffer = () => {
  const [hotDeals, setHotDeals] = useState<ProductType[]>([]);
  const { currency } = useCurrency();

  // Conversion rates (update to match ShopPage)
  const conversionRates: Record<string, number> = {
    BDT: 1,
    USD: 0.0082,
    INR: 0.73,
  };

  useEffect(() => {
    const fetchProducts = async () => {
      const products = await getProducts();
      setHotDeals(products.slice(0, 8));
    };
    fetchProducts();
  }, []);

  const getCurrencySymbol = () => {
    if (currency === "BDT") return <TbCoinTaka />;
    if (currency === "USD") return <FaDollarSign />;
    if (currency === "INR") return <PiCurrencyInrDuotone />;
    return "";
  };

  const settings = {
    dots: true,
    infinite: true,
    speed: 600,
    slidesToShow: 4,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2500,
    responsive: [
      { breakpoint: 1280, settings: { slidesToShow: 3 } },
      { breakpoint: 1024, settings: { slidesToShow: 2 } },
      { breakpoint: 640, settings: { slidesToShow: 1 } },
    ],
  };

  if (!hotDeals.length) return null;

  return (
    <section className="w-full py-16 bg-gradient-to-r from-green-200 via-green-50 to-green-200">
      <div className="md:mx-24 px-6">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-green-800 mb-12 text-center">
          Special Offer - Today’s Hot Deals
        </h2>

        <Slider {...settings}>
          {hotDeals.map((product) => (
            <div key={product.id} className="px-2 sm:px-3">
              <div className="relative bg-gradient-to-b from-white to-green-50/50 backdrop-blur-sm rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transform transition hover:scale-105">
                {/* Product Image */}
                <div className="relative w-full h-48 md:h-64">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover object-center rounded-t-3xl"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent rounded-t-3xl"></div>
                </div>

                {/* Product Info */}
                <div className="p-4 sm:p-5 flex flex-col gap-1">
                  <h3 className="text-base sm:text-lg font-bold text-black">
                    {product.name}
                  </h3>
                  <p className="text-green-700 font-bold text-lg items-center gap-2 flex">
                    {getCurrencySymbol()}{" "}
                    {(product.price * conversionRates[currency]).toFixed(2)}
                  </p>

                  <div className="flex items-center gap-1">
                    {Array.from({ length: product.rating }).map((_, i) => (
                      <Star key={i} className="text-yellow-400" fill="currentColor" />
                    ))}
                    {Array.from({ length: 5 - product.rating }).map((_, i) => (
                      <Star key={i + product.rating} className="text-gray-300" />
                    ))}
                  </div>
                </div>

                {/* Bottom Accent */}
                <div className="absolute bottom-0 left-0 w-full h-2 bg-gradient-to-r from-green-400 to-green-600 rounded-b-3xl"></div>
              </div>
            </div>
          ))}
        </Slider>

        {/* Custom Dot Styling */}
        <style jsx global>{`
          .slick-dots {
            bottom: -64px !important;
          }
          .slick-dots li {
            margin: 0 6px;
          }
          .slick-dots li button {
            width: 10px;
            height: 10px;
            padding: 0;
            border-radius: 50%;
            background: #d1d5db;
            border: none;
            transition: all 0.3s ease;
          }
          .slick-dots li.slick-active button {
            background: #16a34a;
            transform: scale(1.2);
          }
          .slick-dots li button:before {
            content: "";
          }
        `}</style>
      </div>
    </section>
  );
};

export default FeaturesOffer;
