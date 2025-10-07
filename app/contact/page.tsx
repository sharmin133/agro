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
    <section className="w-full min-h-screen bg-gradient-to-b from-white via-green-50 to-green-100 py-16">
      <div className="max-w-7xl mx-auto px-6">
        <h1 className="text-4xl md:text-5xl font-bold text-green-800 mb-12 text-center">
          Get in Touch
        </h1>

        {/* Contact Info */}
        <div className="text-center mb-12 text-green-900 font-medium text-xl space-y-1">
          <p className="text-xl">Dhaka, Bangladesh Office</p>
          <p>Road # 19, House # 268, Mohakhali DOHS, Dhaka -1212</p>
          <p>📞 +8801711530552</p>
          
        </div>

        <div className="flex flex-col lg:flex-row gap-10">
          {/* Left: Contact Form */}
          <div className="flex-1 bg-white p-8 rounded-xl shadow-lg border border-green-200">
            {isSubmitSuccessful && (
              <p className="text-center text-green-700 font-semibold mb-6">
                ✅ Your message has been sent successfully!
              </p>
            )}

            <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6">
              <div className="flex flex-col md:flex-row gap-6">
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
                className="bg-green-700 text-white py-3 px-6 rounded-lg shadow-md hover:bg-black hover:text-white transition font-semibold"
              >
                Send Message
              </button>
            </form>
          </div>

          {/* Right: Map */}
          <div className="flex-1 h-[520px] rounded-xl overflow-hidden shadow-lg border border-green-200">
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

