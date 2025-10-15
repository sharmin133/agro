"use client";

import Image from "next/image";
import NavbarWrapper from "../components/NavbarWrapper";
import Footer from "../components/Footer";

const AboutUs = () => {
  return (
    <div><NavbarWrapper></NavbarWrapper>
  <section className="flex justify-center bg-gradient-to-b from-white via-green-50 to-green-100">

      <div className="w-full max-w-[1920px] bg-gradient-to-b from-white via-green-50 to-green-100 ">
      {/* Hero Section */}
      <div className=" md:mx-24 px-6 py-20 flex flex-col md:flex-row items-center gap-12">
        <div className="md:w-1/2 relative w-full h-96 md:h-[500px] rounded-xl overflow-hidden shadow-lg">
          <Image
            src="/image/agro.jpg"
            alt="About ZettaAgro"
            width={800}
            height={500}
            className="object-cover object-center w-full h-full"
          />
        </div>

        <div className="md:w-1/2 flex flex-col gap-6">
          <h1 className="text-5xl font-extrabold text-black">
            About <span className="text-green-800">ZettaAgro</span>
          </h1>
          <p className="text-gray-700 text-lg md:text-xl leading-relaxed">
            At <span className="font-semibold text-green-800">ZettaAgro</span>, we provide innovative solutions to empower agricultural teams. Our platform simplifies operations and helps teams work smarter and more efficiently.
          </p>
          <p className="text-gray-700 text-lg md:text-xl leading-relaxed">
            We are committed to innovation, transparency, and excellence in supporting the agricultural sector with modern technology and reliable services.
          </p>
          <button className="self-start bg-green-600 text-white py-3 px-7 rounded-lg shadow-lg hover:bg-green-800 hover:text-black transition font-semibold text-lg">
            Learn More
          </button>
        </div>
      </div>

      {/* Mission & Vision Section */}
      <div className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-start">
          <div className="flex flex-col gap-6">
            <h2 className="text-4xl font-bold text-green-700">Our Mission</h2>
            <p className="text-gray-700 text-lg md:text-xl leading-relaxed">
              To empower agricultural teams with tools and technology that make their operations efficient, reliable, and innovative.
            </p>
          </div>
          <div className="flex flex-col gap-6">
            <h2 className="text-4xl font-bold text-green-700">Our Vision</h2>
            <p className="text-gray-700 text-lg md:text-xl leading-relaxed">
              To be the most trusted and innovative solution in the agricultural sector, driving progress and sustainability for every team we support.
            </p>
          </div>
        </div>
      </div>

      {/* Features Cards */}
      <div className="max-w-7xl mx-auto px-6 py-20">
        <h2 className="text-3xl md:text-5xl font-bold text-green-700 mb-12 text-center"> <span className="text-3xl md:text-5xl font-bold mb-5 text-black drop-shadow-lg" >Why Choose</span> ZettaAgro</h2>
        <div className="grid md:grid-cols-3 gap-10">
          <div className="bg-green-100 p-8 rounded-2xl shadow-lg flex flex-col items-center text-center hover:scale-105 transition">
            <h3 className="text-2xl font-bold text-green-800 mb-3">Innovation</h3>
            <p className="text-gray-700 text-lg">
              We provide modern solutions that keep agricultural teams ahead in technology and efficiency.
            </p>
          </div>
          <div className="bg-green-100 p-8 rounded-2xl shadow-lg flex flex-col items-center text-center hover:scale-105 transition">
            <h3 className="text-2xl font-bold text-green-800 mb-3">Reliability</h3>
            <p className="text-gray-700 text-lg">
              Our platform ensures dependable services and smooth operations for every team we support.
            </p>
          </div>
          <div className="bg-green-100 p-8 rounded-2xl shadow-lg flex flex-col items-center text-center hover:scale-105 transition">
            <h3 className="text-2xl font-bold text-green-800 mb-3">Transparency</h3>
            <p className="text-gray-700 text-lg">
              We promote clear and efficient processes, helping teams focus on what they do best—farming.
            </p>
          </div>
        </div>
      </div>

      {/* Call To Action Section */}
  <div className="bg-gradient-to-r from-green-200 via-green-100 to-green-200 py-20 text-center text-white">
  <h2 className="text-3xl md:text-5xl font-bold mb-5 text-black drop-shadow-lg">
    Experience the Innovation of <span className="text-green-700">ZettaAgro</span>
  </h2>
  <p className="text-lg md:text-xl mb-8 text-green-100 max-w-3xl mx-auto leading-relaxed">
    Join agricultural teams who rely on ZettaAgro for smarter, more efficient operations.
  </p>
  <button className="bg-green-700 text-black
   py-4 px-10 rounded-xl font-semibold hover:bg-white hover:text-green-800 transition duration-300 shadow-lg">
    Get Started
  </button>
</div>

    </div>
  </section>
  <Footer></Footer>
  </div>
  );
};

export default AboutUs;
