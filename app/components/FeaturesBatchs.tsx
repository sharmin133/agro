import { FiRefreshCcw, FiTruck, FiMapPin } from "react-icons/fi";

const FeatureBatches = () => {
  const features = [
    {
      icon: <FiRefreshCcw />,
      title: "Return Policy",
      description: "Easy returns within 30 days",
    },
    {
      icon: <FiTruck />,
      title: "Free Shipping",
      description: "On all orders over $45",
    },
    {
      icon: <FiMapPin />,
      title: "Store Locator",
      description: "Find your nearest store",
    },
  ];

  return (
    <div className="relative -mt-12 z-10 w-full max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 px-6 pb-20">
      {features.map((feature, idx) => (
        <div
          key={idx}
          className="relative bg-gradient-to-b from-white to-green-100 border border-transparent rounded-2xl p-4 flex flex-col items-center text-center shadow-md transition transform hover:scale-105 hover:shadow-2xl hover:border-green-400"
        >
          {/* Icon with circular background */}
          <div className="bg-green-200 rounded-full p-4 mb-5 text-green-700 text-4xl flex items-center justify-center shadow-inner">
            {feature.icon}
          </div>
          <h3 className="font-bold text-black text-xl mb-2">{feature.title}</h3>
          <p className="text-gray-600 text-sm">{feature.description}</p>

          {/* Optional accent bar */}
          <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-16 h-1 bg-green-600 rounded-full"></div>
        </div>
      ))}
    </div>
  );
};

export default FeatureBatches;
