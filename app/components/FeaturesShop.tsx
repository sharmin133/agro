import Image from "next/image";
import Link from "next/link";

const FeaturesShop = () => {
  return (
    <section className="w-full py-24 ">
      <div className=" ">
        {/* Two Product Cards */}
<div className="relative -mb-36 z-10 w-full max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 px-6 pb-20">
  {/* Card A */}
  <div className="relative rounded-xl overflow-hidden shadow-lg">
    <div className="w-full h-[250px] relative">
      <Image
        src="/image/card1.png"
        alt="Product 1"
        fill
        className="object-cover object-center"
      />
      {/* overlay gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
      {/* content */}
      <div className="absolute left-4 bottom-16 flex flex-col gap-3">
        <div className="text-white">
          <h3 className="text-lg font-semibold">100% ORGANIC</h3>
          <p className="text-sm text-white/90">Healthy Products
Everyday</p>
        </div>
        <Link
          href="/shop"
          className="inline-block bg-white text-green-800 py-2 px-4 rounded-md font-medium shadow-sm hover:bg-green-600 transition"
        >
          Order Now
        </Link>
      </div>
    </div>
  </div>

  {/* Card B */}
  <div className="relative rounded-xl overflow-hidden shadow-lg">
    <div className="w-full h-[250px] relative">
      <Image
        src="/image/card2.png"
        alt="Product 2"
        fill
        className="object-cover object-center"
      />
      {/* overlay gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
      {/* content */}
      <div className="absolute left-4 bottom-16 flex flex-col gap-3">
        <div className="text-white">
          <h3 className="text-lg font-semibold">100% ORGANIC</h3>
          <p className="text-sm text-white/90">Quality Organic
Food Store</p>
        </div>
        <Link
          href="/shop"
          className="inline-block bg-white text-green-800 py-2 px-4 rounded-md font-medium shadow-sm hover:bg-green-600 transition"
        >
          Order Now
        </Link>
      </div>
    </div>
  </div>
</div>


        {/* shop card */}
        <div className="relative rounded-xl overflow-hidden shadow-xl">
          <div className="w-full h-[220px] md:h-[300px] lg:h-[360px] relative">
            <Image
              src="/image/shop.png"
              alt="Promo"
              fill
              className="object-cover object-center"
              priority
            />
            {/* dark overlay */}
            <div className="absolute inset-50" />
            {/* content */}
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 px-6">
              <div className="text-center md:text-left text-white max-w-xl">
                <h2 className="text-2xl md:text-4xl text-green-200 font-bold mb-2">Be Healthy & Eat Only Fresh
Organic Vagetables</h2>
                <p className="text-sm md:text-base text-white/90">
                  Carefully selected farm-fresh vegetables and fruits — delivered fast and fresh.
                </p>
              </div>

              <div>
                <Link 
                  href="/shop"
                  className="inline-block bg-green-600 text-white py-3 px-6 rounded-md shadow-md hover:bg-green-800 hover:text-black transition"
                >
                  Shop Now
                </Link>
              </div>
            </div>
          </div>
        </div>

      

      </div>
    </section>
  );
};

export default FeaturesShop;
