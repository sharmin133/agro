"use client";

import { useForm, SubmitHandler } from "react-hook-form";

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
    <section className="w-full min-h-screen bg-green-100 py-12">
      <div className="max-w-7xl mx-auto px-6">
        <h1 className="text-3xl md:text-4xl font-bold text-green-800 mb-12 text-center">
          Contact Us
        </h1>

        <div className="flex flex-col lg:flex-row ">
          {/* Left: Contact Form */}
          <div className="flex-1">
            {isSubmitSuccessful && (
              <p className="text-center text-green-700 font-semibold mb-6">
                Your message has been sent successfully!
              </p>
            )}

            <form
              onSubmit={handleSubmit(onSubmit)}
              className="bg-white p-8 rounded-xl shadow-lg flex flex-col gap-12"
            >
              <div className="flex flex-col md:flex-row gap-8">
                <input
                  type="text"
                  placeholder="Your Name"
                  {...register("name", { required: "Name is required" })}
                  className={`flex-1 px-4 py-3 rounded-lg border focus:outline-none focus:ring-2 focus:ring-green-400 ${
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
                  className={`flex-1 px-4 py-3 rounded-lg border focus:outline-none focus:ring-2 focus:ring-green-400 ${
                    errors.email ? "border-red-500" : "border-green-300"
                  }`}
                />
              </div>
              {errors.name && <p className="text-red-500 text-sm">{errors.name.message}</p>}
              {errors.email && <p className="text-red-500 text-sm">{errors.email.message}</p>}

              <input
                type="text"
                placeholder="Subject"
                {...register("subject", { required: "Subject is required" })}
                className={`px-4 py-3 rounded-lg border focus:outline-none focus:ring-2 focus:ring-green-400 ${
                  errors.subject ? "border-red-500" : "border-green-300"
                }`}
              />
              {errors.subject && <p className="text-red-500 text-sm">{errors.subject.message}</p>}

              <textarea
                placeholder="Your Message"
                rows={6}
                {...register("message", { required: "Message is required" })}
                className={`px-4 py-3 rounded-lg border focus:outline-none focus:ring-2 focus:ring-green-400 ${
                  errors.message ? "border-red-500" : "border-green-300"
                }`}
              />
              {errors.message && <p className="text-red-500 text-sm">{errors.message.message}</p>}

              <button
                type="submit"
                className="bg-green-700 text-white py-3 px-6 rounded-lg shadow-md hover:bg-yellow-400 hover:text-green-800 transition font-semibold"
              >
                Send Message
              </button>
            </form>

            {/* Contact Info */}
            <div className="mt-10 text-green-800 font-medium space-y-1">
              <p>Email: info@greenbloom.com</p>
              <p>Phone: +880 123 456 789</p>
              <p>Address: 123 Green Street, Dhaka, Bangladesh</p>
            </div>
          </div>

          {/* Right: Company Map */}
          <div className="flex-1 h-[500px] rounded-xl overflow-hidden shadow-lg">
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
  );
};

export default ContactPage;

