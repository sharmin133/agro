import Image from "next/image";
import Link from "next/link";

const Banner = () => {
  return (
    <section className="relative w-full h-[500px] md:h-[600px] lg:h-[700px]">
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
        <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-green-200 drop-shadow-lg mb-4">
          Fresh & Organic Produce
        </h1>
        <p className="text-sm md:text-lg text-green-50 drop-shadow-md mb-6 max-w-xl">
          Delivering farm fresh fruits, vegetables, and grains directly to your doorstep.
        </p>
       <Link
  href="/shop"
  className="bg-green-600 text-white py-3 px-6 rounded-md font-semibold hover:bg-green-800 hover:text-black transition duration-200"
>
  Shop Now
</Link>

      </div>
    </section>
  );
};

export default Banner;
