import { FiRefreshCcw, FiTruck, FiMapPin } from "react-icons/fi";

const FeatureBatches = () => {
  return (
    <div className="relative -mt-12 z-10 w-full max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 px-6 pb-20">
      {/* Card 1 */}
      <div className="bg-white shadow-lg rounded-xl p-6 flex flex-col items-center text-center">
        <FiRefreshCcw className="text-green-600 text-3xl mb-3" />
        <h3 className="font-semibold text-green-700 text-lg">Return Policy</h3>
        <p className="text-gray-500 text-sm">Easy returns within 30 days</p>
      </div>

      {/* Card 2 */}
      <div className="bg-white shadow-lg rounded-xl p-6 flex flex-col items-center text-center">
        <FiTruck className="text-green-600 text-3xl mb-3" />
        <h3 className="font-semibold text-green-600 text-lg">Free Shipping</h3>
        <p className="text-gray-500 text-sm">On all orders over $45</p>
      </div>

      {/* Card 3 */}
      <div className="bg-white shadow-lg rounded-xl p-6 flex flex-col items-center text-center">
        <FiMapPin className="text-green-600 text-3xl mb-3" />
        <h3 className="font-semibold text-green-700 text-lg">Store Locator</h3>
        <p className="text-gray-500 text-sm">Find your nearest store</p>
      </div>
    </div>
  );
};

export default FeatureBatches;
