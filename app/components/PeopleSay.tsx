"use client";

import Slider from "react-slick";
import Image from "next/image";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

interface Review {
  id: number;
  name: string;
  role: string;
  avatar: string;
  text: string;
}

const reviews: Review[] = [
  { id: 1, name: "Sajjad Hossain", role: "Farmer", avatar: "/image/f1.jpg", text: "ZettaAgro has transformed how I manage my crops efficiently!" },
  { id: 2, name: "Tanvir Ahmed", role: "Agriculture Consultant", avatar: "/image/f2.jpg", text: "The insights provided by ZettaAgro are unmatched." },
  { id: 3, name: "Riyad Hossain", role: "Field Manager", avatar: "/image/f3.jpg", text: "I can track and optimize field operations like never before." },
  { id: 4, name: "Arif Chowdhury", role: "Farm Owner", avatar: "/image/f4.jpg", text: "ZettaAgro has made my farming process more efficient and organized." },
  { id: 5, name: "Sadia Islam", role: "Agritech Specialist", avatar: "/image/f5.jpg", text: "Simple, intuitive, super effective, powerful, smart, and efficient! " },
 
];

const PeopleSay = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 800,
    slidesToShow: 3,
    slidesToScroll: 1,
    arrows: true,
    autoplay: true,
    autoplaySpeed: 3000,
    pauseOnHover: true,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 2 } },
      { breakpoint: 768, settings: { slidesToShow: 1 } },
    ],
  };

  return (
  <section className="flex justify-center bg-green-50">

    <div className="w-full py-16 sm:py-20 max-w-[1920px]">
      <div className="mx-4 md:mx-24 px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-start lg:items-center gap-10 lg:gap-12">
        {/* Left Text */}
        <div className="lg:w-1/3 w-full mb-8 lg:mb-0 text-center lg:text-left">
          <h2 className="text-3xl md:text-5xl font-bold text-green-800 mb-4">
            People Say About Us
          </h2>
          <p className="text-gray-700 text-base sm:text-lg md:text-xl">
            Our clients and partners share their experiences using ZettaAgro. 
            See how we’ve helped them optimize and innovate in the field.
          </p>
        </div>

        {/* Right Carousel */}
        <div className="lg:w-2/3 w-full">
          <Slider {...settings}>
            {reviews.map((review) => (
              <div key={review.id} className="px-2 sm:px-3 h-full">
                <div className="bg-gradient-to-r from-green-50 to-green-400 rounded-xl shadow-lg p-4 sm:p-6 flex flex-col justify-between border-l-4 border-green-600 transition transform hover:scale-105 h-[200px]  md:h-[220px]">
                  <div className="flex items-center gap-3 sm:gap-4">
                    <div className="w-12 h-12 sm:w-16 sm:h-16 relative rounded-full overflow-hidden border-2 border-green-400">
                      <Image src={review.avatar} alt={review.name} fill className="object-cover" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-green-800 text-sm sm:text-lg">{review.name}</h3>
                      <p className="text-xs sm:text-sm text-gray-500">{review.role}</p>
                    </div>
                  </div>
                  <p className="text-gray-700 text-sm sm:text-base mt-2 flex-grow">
                    {review.text}
                  </p>
                </div>
              </div>
            ))}
          </Slider>
        </div>
      </div>
    </div>
  </section>
  );
};

export default PeopleSay;
