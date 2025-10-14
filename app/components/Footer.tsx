"use client";

import Link from "next/link";
import Image from "next/image";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedin,
} from "react-icons/fa";
import { SlLocationPin, SlPhone } from "react-icons/sl";

const Footer = () => {
  const exploreLinks = [
    { title: "About", href: "/about" },
    { title: "Services", href: "/about" },
    { title: "Meet the Farmers", href: "/about" },
    { title: "Latest News", href: "/about" },
    { title: "Contact", href: "/contact" },
  ];

  const newsItems = [
    {
      title: "Bringing Food Production Back To Cities",
      date: "July 20, 2025",
      href: "#",
    },
    {
      title: "The Future of Farming: Smart Irrigation Solutions",
      date: "July 15, 2025",
      href: "#",
    },
  ];

  const socialLinks = [
    {
      icon: FaFacebookF,
      href: "https://www.facebook.com/zettabyteincorp/",
      label: "Facebook",
    },
    {
      icon: FaTwitter,
      href: "https://x.com/Zettabyteincorp",
      label: "Twitter",
    },
    {
      icon: FaLinkedin,
      href: "https://www.linkedin.com/company/zettabyteincorp",
      label: "Pinterest",
    },
    {
      icon: FaInstagram,
      href: "https://www.instagram.com/zettabyteincorp/#",
      label: "Instagram",
    },
  ];

  return (
    <footer className="bg-green-200 lg:flex lg:justify-center text-black">
      <div className="md:mx-24 lg:mx-auto max-w-[1920px]   px-6 py-16">
        {/* Top section */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 border-b border-black/10 pb-12">
          {/* Column 1: About / Logo (centered on mobile) */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <Image
                src="/image/zettaAgro.png"
                alt="Logo"
                width={96}
                height={96}
                className="rounded-full"
                priority
              />
            </div>
            <p className="text-sm leading-relaxed mb-6 max-w-xs">
              Cultivating innovation and technology to build a sustainable and
              connected future.
            </p>
            <div className="flex justify-center md:justify-start space-x-3">
              {socialLinks.map(({ icon: Icon, href, label }, index) => (
                <Link
                  key={index}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-10 h-10 flex items-center justify-center rounded-full bg-green-800 text-white text-lg transition hover:bg-green-700 hover:text-black"
                >
                  <Icon />
                </Link>
              ))}
            </div>
          </div>

          {/* Remaining Columns (Contact, Explore, News) - mobile: 2 cols */}
          <div className="grid grid-cols-1 md:grid-cols-3 md:col-span-3 gap-8">
            {/* Contact */}
            <div>
              <h3 className="text-green-700 text-xl font-semibold mb-6 border-b-2 border-green-600 w-fit pb-1">
                Contact
              </h3>
              <div className="space-y-3 mb-6">
                <p className="flex items-center text-sm">
                  <SlPhone className="text-green-700 mr-2" />
                  <a href="tel:+8801711530552" className="hover:text-green-900">
                    +8801711530552
                  </a>
                </p>

                <p className="flex items-start text-sm">
                  <SlLocationPin className="text-green-700 mr-2 mt-1" />
                  <span>
                    Road # 19, House # 268, Mohakhali DOHS,
                    <br />
                    Dhaka, Bangladesh Office -1212
                  </span>
                </p>
              </div>

              <form className="hidden md:flex md:w-80">
                <input
                  type="email"
                  placeholder="Your Email"
                  className="py-2 md:py-3 px-2 
               md:px-4 rounded-l-md text-black border-dashed border-gray-400 border-b-1
                bg-white focus:outline-none text-sm md:text-base"
                />

                <button
                  type="submit"
                  className="bg-green-700 text-black py-2 md:py-3 px-2
                md:px-4 rounded-r-md hover:bg-green-900 hover:text-black transition text-sm md:text-base border-dashed border-gray-400 border-b-1"
                >
                  {" "}
                  Subscribe{" "}
                </button>
              </form>
            </div>

            {/* Explore */}
            <div>
              <h3 className="text-green-700 text-xl font-semibold mb-6 border-b-2 border-green-600 w-fit pb-1">
                Explore
              </h3>
              <ul className="space-y-3">
                {exploreLinks.map((item) => (
                  <li key={item.title}>
                    <Link
                      href={item.href}
                      className="flex items-center text-sm hover:text-green-900 transition"
                    >
                      <span className="mr-2 text-green-700">•</span>
                      {item.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* News */}
            <div>
              <h3 className="text-green-700 text-xl font-semibold mb-6 border-b-2 border-green-600 w-fit pb-1">
                News
              </h3>
              <div className="space-y-4">
                {newsItems.map((item, index) => (
                  <div key={index}>
                    <Link
                      href={item.href}
                      className="block text-black font-semibold hover:text-green-900 transition"
                    >
                      {item.title}
                    </Link>
                    <span className="text-green-800 text-sm">{item.date}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Footer Bottom Section */}
        <div className="flex justify-center items-center mt-12 text-sm text-center md:text-left">
          &copy; {new Date().getFullYear()}{" "}
          <Link
            href="https://www.zettabyteincorp.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-green-800 hover:text-green-900 font-semibold"
          >
            ZettaByte Technology Incorporation
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
