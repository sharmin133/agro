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
  {
    id: 1,
    name: "Alice Johnson",
    role: "Farmer",
    avatar: "/image/1.jpg",
    text: "ZettaAgro has transformed how I manage my crops efficiently!"
  },
  {
    id: 2,
    name: "Bob Smith",
    role: "Agriculture Consultant",
    avatar:"/image/2.jpg",

    text: "The insights provided by ZettaAgro are unmatched."
  },
  {
    id: 3,
    name: "Carla Williams",
    role: "Field Manager",
    avatar: "/image/3.jpg",
    
    text: "I can track and optimize field operations like never before."
  },
  {
    id: 4,
    name: "David Brown",
    role: "Farm Owner",
      avatar: "/image/4.jpg",

    text: "A must-have tool for modern farming. Highly recommend!"
  },
  {
    id: 5,
    name: "Emma Davis",
    role: "Agritech Specialist",
        avatar: "/image/5.jpg",

    text: "Simple, intuitive, and super effective!"
  },
  {
    id: 6,
    name: "Frank Miller",
    role: "Agriculture Expert",
        avatar: "/image/6.jpg",
    text: "The team at ZettaAgro really understands our needs."
  },
  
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
      { breakpoint: 768, settings: { slidesToShow: 1 } }
    ]
  };

  return (
    <section className="w-full py-20 ">
      <div className=" mx-24 px-6 flex flex-col lg:flex-row items-center gap-12">
        {/* Left Text */}
        <div className="lg:w-1/3 mb-10 lg:mb-0">
          <h2 className="text-3xl md:text-5xl font-bold text-green-800 mb-4">
            People Say About Us
          </h2>
          <p className="text-gray-700 text-xl">
            Our clients and partners share their experiences using ZettaAgro. 
            See how we’ve helped them optimize and innovate in the field.
          </p>
        </div>

        {/* Right Carousel */}
        <div className="lg:w-2/3 w-full">
          <Slider {...settings}>
            {reviews.map((review) => (
              <div key={review.id} className="p-4">
                <div className="bg-gradient-to-r from-green-50 to-green-400 rounded-xl shadow-lg p-6 flex flex-col gap-4 h-80 border-l-4 border-green-600 transition transform hover:scale-105">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 relative rounded-full overflow-hidden border-2 border-green-400">
                      <Image
                        src={review.avatar}
                        alt={review.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <h3 className="font-semibold text-green-800 text-lg">{review.name}</h3>
                      <p className="text-sm text-gray-500">{review.role}</p>
                    </div>
                  </div>
                  {/* Force text to stay within same height */}
                  <p className="text-gray-700 text-base lg:text-lg mt-2 overflow-hidden">
                    {review.text}
                  </p>
                </div>
              </div>
            ))}
          </Slider>
        </div>
      </div>
    </section>
  );
};

export default PeopleSay;
