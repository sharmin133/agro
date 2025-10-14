"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

const Banner = () => {
  return (
    <section className="flex justify-center">


      <div className="relative max-w-[1920px] w-full h-[500px] md:h-[600px] lg:h-[700px]">
      {/* Background Image */}
      <Image
        src="/image/banner.jpg"
        alt="AgroFarm Banner"
        fill
        className="object-cover object-center filter brightness-30 clip-top-diagonal" 
        priority
      />

      {/* Overlay Text */}
      <div className="absolute inset-0 flex flex-col justify-center items-center text-center px-4">
        {/* Animated Heading */}
        <motion.h1
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="text-3xl md:text-5xl lg:text-6xl font-bold text-green-200 drop-shadow-lg mb-4"
        >
          Pure, Fresh & Naturally Grown
        </motion.h1>

        {/* Animated Paragraph */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
          className="text-sm md:text-lg text-green-50 drop-shadow-md mb-6 max-w-xl"
        >
          Delivering farm fresh fruits, vegetables, and grains directly to your doorstep.
        </motion.p>

        {/* Animated Button */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 1, ease: "easeOut" }}
        >
          <Link
            href="/shop"
            className="bg-green-600 text-white py-3 px-6 rounded-md font-semibold hover:bg-green-800  transition duration-200"
          >
            Shop Now
          </Link>
        </motion.div>
      </div>
      </div>
    </section>
    
  );
};

export default Banner;
