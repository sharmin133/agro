 "use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

const FeaturesShop = () => {
  const containerVariants = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.15, // each card appears with delay
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: -30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
  <section className="flex justify-center bg-green-50">

      <div className="w-full py-24 max-w-[1920px]">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="show"
      >
        {/* Two Product Cards */}
        <div className="relative -mb-16 md:-mb-24 z-10 w-full max-w-5xl mx-auto grid grid-cols-2 gap-2 px-4 sm:px-6 pb-12">
          {/* Card A */}
          <motion.div variants={cardVariants} className="relative rounded-xl overflow-hidden shadow-lg">
            <div className="w-full h-36 sm:h-48 relative">
              <Image
                src="/image/card1.png"
                alt="Product 1"
                fill
                className="object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 px-2">
                <div className="text-center text-white">
                  <h3 className="text-xs sm:text-sm md:text-base lg:text-lg font-semibold">100% ORGANIC</h3>
                  <p className="text-[10px] sm:text-xs md:text-sm lg:text-base text-white/90">
                    Healthy Products Everyday
                  </p>
                </div>
                <Link
                  href="/shop"
                  className="inline-block bg-white text-green-800 py-1 px-2 sm:py-2 sm:px-3 rounded-md font-medium shadow-sm hover:bg-green-600 transition text-[10px] sm:text-xs md:text-sm lg:text-base"
                >
                  Order Now
                </Link>
              </div>
            </div>
          </motion.div>

          {/* Card B */}
          <motion.div variants={cardVariants} className="relative rounded-xl overflow-hidden shadow-lg">
            <div className="w-full h-36 sm:h-48 relative">
              <Image
                src="/image/card2.png"
                alt="Product 2"
                fill
                className="object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 px-2">
                <div className="text-center text-white">
                  <h3 className="text-xs sm:text-sm md:text-base lg:text-lg font-semibold">100% ORGANIC</h3>
                  <p className="text-[10px] sm:text-xs md:text-sm lg:text-base text-white/90">
                    Quality Organic Food Store
                  </p>
                </div>
                <Link
                  href="/shop"
                  className="inline-block bg-white text-green-800 py-1 px-2 sm:py-2 sm:px-3 rounded-md font-medium shadow-sm hover:bg-green-600 transition text-[10px] sm:text-xs md:text-sm lg:text-base"
                >
                  Order Now
                </Link>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Shop Card */}
        <motion.div variants={cardVariants} className="relative rounded-xl overflow-hidden shadow-xl">
          <div className="w-full h-[220px] md:h-[300px] lg:h-[400px] relative">
            <Image
              src="/image/shop.jpg"
              alt="Promo"
              fill
              className="object-cover object-center"
              priority
            />
            <div className="absolute inset-0 bg-black/30" />
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 px-6">
              <div className="text-center md:text-left text-white max-w-xl">
                <h2 className="text-2xl md:text-4xl font-bold mb-2">
                  Be Healthy & Eat Only Fresh Organic Vegetables
                </h2>
                <p className="text-sm md:text-base text-white/90">
                  Carefully selected farm-fresh vegetables and fruits — delivered fast and fresh.
                </p>
              </div>
              <div>
                <Link 
                  href="/shop"
                  className="inline-block bg-green-600 text-white py-3 px-6 rounded-md shadow-md hover:bg-green-800  transition"
                >
                  Shop Now
                </Link>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  </section>
  );
};

export default FeaturesShop;
