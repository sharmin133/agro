
"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

const FeaturesShop = () => {
  const containerVariants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.15 } },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <section className="flex justify-center">


      <div
      className="relative w-full bg-fixed bg-center bg-cover max-w-[1920px]"
      style={{ backgroundImage: "url('/image/shop.jpg')" }}
    >
      {/* Glass overlay */}
      <div className="w-full min-h-screen flex flex-col items-center justify-center px-4 py-24 bg-black/20 backdrop-blur-sm">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="w-full max-w-7xl mx-auto flex flex-col items-center gap-16"
        >
          {/* Heading */}
          <div className="flex flex-col gap-3 items-center justify-between text-center text-white">
            <h2 className="text-3xl md:text-5xl font-bold drop-shadow-lg mb-3">
              Fresh & Organic Products
            </h2>

                          <p className="text-lg md:text-2xl  drop-shadow-sm max-w-xl  mx-auto">
              Healthy, fresh, and carefully selected organic products delivered to your doorstep.
            </p>
          
           <Link
    href="/shop"
    className="inline-block bg-green-600 text-white py-3 px-6 rounded-md shadow-md hover:bg-green-800 transition text-base md:text-lg"
  >
    Shop Now
  </Link>

          </div>

          {/* Two Product Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 w-full">
            {[
              { title: "100% Organic", description: "Healthy Products Everyday", image: "/image/card1.png" },
              { title: "Quality Organic", description: "Farm-Fresh Vegetables & Fruits", image: "/image/card2.png" },
            ].map((item, index) => (
              <motion.div
                key={index}
                variants={cardVariants}
                className={`relative rounded-xl overflow-hidden shadow-lg bg-white/20 backdrop-blur-md border border-white/30 ${index === 0 ? 'md:mb-32' : 'md:mt-32'}`}
              >
                <div className={`w-full h-96 sm:h-[28rem] relative`}>
                  <Image src={item.image} alt={item.title} fill className="object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 px-4 text-white text-center">
                    <h3 className="font-semibold text-2xl sm:text-3xl">{item.title}</h3>
                    <p className="text-base sm:text-lg">{item.description}</p>
                    <Link
                      href="/shop"
                      className="mt-3 inline-block bg-white text-green-800 py-2 px-4 rounded-md font-medium hover:bg-green-600 transition text-base sm:text-lg"
                    >
                      Order Now
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
    </section>
  );
};

export default FeaturesShop;
