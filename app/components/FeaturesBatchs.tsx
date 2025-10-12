"use client";

import { RefreshCcw, Truck, MapPin } from "lucide-react";

const FeatureBatches = () => {
  const features = [
    {
      icon: <RefreshCcw size={24} className="text-green-700" />,
      title: "Return Policy",
      description: "Easy returns within 30 days",
    },
    {
      icon: <Truck size={24} className="text-green-700" />,
      title: "Free Shipping",
      description: "On all orders over $45",
    },
    {
      icon: <MapPin size={24} className="text-green-700" />,
      title: "Store Locator",
      description: "Find your nearest store",
    },
  ];

  return (
    <div className="relative -mt-12 z-10 w-full max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4 px-4 sm:px-6 pb-16 justify-items-center">
      {features.map((feature, idx) => (
        <div
          key={idx}
          className="relative bg-gradient-to-b from-white to-green-100 border border-transparent rounded-2xl p-2 sm:p-3 flex flex-col items-center text-center shadow-md transition transform hover:scale-105 hover:shadow-2xl hover:border-green-400 w-full max-w-xs"
        >
          {/* Icon with circular background */}
          <div className="bg-green-200 rounded-full p-2 sm:p-3 mb-2 sm:mb-3 flex items-center justify-center shadow-inner">
            {feature.icon}
          </div>
          <h3 className="font-bold text-black text-base sm:text-lg mb-1">{feature.title}</h3>
          <p className="text-gray-600 text-xs sm:text-sm">{feature.description}</p>

          {/* Optional accent bar */}
          <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-10 h-1 bg-green-600 rounded-full"></div>
        </div>
      ))}
    </div>
  );
};

export default FeatureBatches;
