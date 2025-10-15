"use client";

import { useForm, SubmitHandler } from "react-hook-form";
import Image from "next/image";
import { Phone } from "lucide-react";
import Footer from "../components/Footer";
import NavbarWrapper from "../components/NavbarWrapper";

interface ContactFormInputs {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const ContactPage = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitSuccessful },
    reset,
  } = useForm<ContactFormInputs>();

  const onSubmit: SubmitHandler<ContactFormInputs> = (data) => {
    console.log(data);
    reset();
  };

  return (
      <div>
          <NavbarWrapper></NavbarWrapper>
  <section className="flex justify-center bg-gray-50 ">


      <div className="w-full max-w-[1920px] min-h-screen bg-gray-50">
      {/* Banner */}
      <div className="relative w-full h-80 md:h-[500px]">
        <Image
          src="/image/storm.jpg"
          alt="Contact Banner"
          fill
          className="object-cover object-center filter brightness-50 clip-top-diagonal" 
        priority
        />
        <div className="absolute inset-0  bg-opacity-40 flex flex-col justify-center items-center text-center px-6">
          <h1 className="text-4xl md:text-6xl font-bold text-green-200 mb-4">
            Get in Touch
          </h1>
          <p className="text-white text-lg md:text-xl max-w-2xl">
            We would love to hear from you! Reach out with your queries, feedback, or
            partnership ideas and our team will respond promptly.
          </p>
        </div>
      </div>

      <div className=" md:mx-24 px-6 py-16 grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Contact Info */}
        <div className="bg-white p-6 rounded-xl shadow-lg border border-green-200 flex flex-col gap-4">
          <h2 className="text-2xl font-semibold text-green-800 mb-2">Contact Info</h2>
          <p className="text-green-900 font-medium text-lg">Dhaka, Bangladesh Office</p>
          <p>Road #19, House #268, Mohakhali DOHS, Dhaka - 1212</p>
          <p className="flex items-center"><Phone fill="pink"  size={16} /> +8801711530552</p>
          <p>✉️ info@zettabyte.com</p>
        </div>

        {/* Contact Form */}
        <div className="bg-white p-6 rounded-xl shadow-lg  border-dashed border-green-200">
          {isSubmitSuccessful && (
            <p className="text-center text-green-700 font-semibold mb-6">
              ✅ Your message has been sent successfully!
            </p>
          )}
          <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
            <input
              type="text"
              placeholder="Your Name"
              {...register("name", { required: "Name is required" })}
              className={`px-4 py-3 rounded-lg border focus:outline-none focus:ring-2  border-dashed  border-b-1 focus:ring-green-400 ${
                errors.name ? "border-red-500" : "border-green-300"
              }`}
            />
            <input
              type="email"
              placeholder="Your Email"
              {...register("email", {
                required: "Email is required",
                pattern: { value: /^\S+@\S+$/i, message: "Invalid email" },
              })}
              className={`px-4 py-3 rounded-lg border focus:outline-none  border-dashed  border-b-1  focus:ring-2 focus:ring-green-400 ${
                errors.email ? "border-red-500" : "border-green-300"
              }`}
            />
            <input
              type="text"
              placeholder="Subject"
              {...register("subject", { required: "Subject is required" })}
              className={`px-4 py-3 rounded-lg   border-dashed   focus:outline-none focus:ring-2 focus:ring-green-400 ${
                errors.subject ? "border-red-500" : "border-green-300"
              }`}
            />
            <textarea
              placeholder="Your Message"
              rows={6}
              {...register("message", { required: "Message is required" })}
              className={`px-4 py-3 rounded-lg border border-dashed  focus:outline-none focus:ring-2 focus:ring-green-400 ${
                errors.message ? "border-red-500" : "border-green-300"
              }`}
            />
            <button
              type="submit"
              className="bg-green-700 text-white py-3 px-6 rounded-lg shadow-md hover:bg-black hover:text-white transition font-semibold"
            >
              Send Message
            </button>
          </form>
        </div>

        {/* Map */}
        <div className="h-96 lg:h-full rounded-xl overflow-hidden shadow-lg border border-green-200">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3650.975092021494!2d90.39108957602372!3d23.783901287488103!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755c730e38030c5%3A0x8a9289bbaff9cf35!2sZettabyte%20Technology%20Incorporation!5e0!3m2!1sen!2sbd!4v1759741641958!5m2!1sen!2sbd"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>
    </div>
  </section>
 <Footer></Footer>
   </div>
  );
};

export default ContactPage;
