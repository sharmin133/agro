

"use client";

import Link from 'next/link';
import Image from 'next/image';
import { FaFacebookF, FaTwitter, FaInstagram, FaPinterestP, FaRegEnvelope } from 'react-icons/fa';
import { SlLocationPin, SlPhone } from 'react-icons/sl';

// --- Data definitions (as before) ---
interface NavItem {
  title: string;
  href: string;
}

const exploreLinks: NavItem[] = [
  { title: 'About', href: '/about' },
  { title: 'Services', href: '/services' },
  { title: 'Our Projects', href: '/projects' },
  { title: 'Meet the Farmers', href: '/farmers' },
  { title: 'Latest News', href: '/news' },
  { title: 'Contact', href: '/contact' },
];

const newsItems = [
  {
    title: 'Bringing Food Production Back To Cities',
    date: 'July 5, 2026',
    href: '#',
  },
  {
    title: 'The Future of Farming: Smart Irrigation Solutions',
    date: 'July 5, 2006',
    href: '#',
  },
];

const Footer: React.FC = () => {
  return (
    // Use the new dark background and off-white text
    <footer className="bg-green-700">
      <div className="container mx-auto px-4 py-20 ">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-4  border-b border-text-light/10 pb-16">
          {/* Column 1: Logo & Text */}
          <div>
            {/* Logo placeholder. Ensure the logo itself is styled with Green/White/Yellow */}
            <div className="flex items-center space-x-2 mb-4">
            <Image src="/image/logo.png" alt="Logo" width={80} height={80} />
            </div>
            <p className="text-sm leading-relaxed mb-6">
              There are many variations of passages of lorem ipsum available, but the majority suffered.
            </p>
            <div className="flex space-x-3">
              {/* Social Icons - White/Off-White icons on a Yellow/Green background on hover */}
              {[FaTwitter, FaFacebookF, FaPinterestP, FaInstagram].map((Icon, index) => (
                <Link 
                  key={index} 
                  href="#" 
                  // Background is text-light/10 (light transparent)
                  className="w-8 h-8 flex items-center justify-center rounded-full bg-text-light/10 text-white transition duration-300
                             hover:bg-secondary-yellow hover:text-dark-bg" // Yellow hover background
                >
                  <Icon className="text-sm" />
                </Link>
              ))}
            </div>
          </div>

          {/* Column 2: Explore */}
          <div className='md:pl-10'>
            {/* Header with White text and Green underline */}
            <h3 className="text-text-header text-xl font-semibold mb-6 border-b-2 border-primary-green w-fit pb-1">Explore</h3>
            <ul className="space-y-3">
              {exploreLinks.map((item) => (
                <li key={item.title}>
                  <Link 
                    href={item.href} 
                    className="flex items-center text-sm hover:text-primary-green transition duration-200" // Text hovers to Green
                  >
                    <span className="mr-3 text-secondary-yellow text-xs">•</span>{/* Yellow bullet point */}
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: News */}
          <div>
            {/* Header with White text and Green underline */}
            <h3 className="text-text-header text-xl font-semibold mb-6 border-b-2 border-primary-green w-fit pb-1">News</h3>
            <div className="space-y-6">
              {newsItems.map((item, index) => (
                <div key={index}>
                  <Link 
                    href={item.href} 
                    className="text-text-header text-base font-semibold block hover:text-primary-green transition duration-200 leading-snug" // Title hovers to Green
                  >
                    {item.title}
                  </Link>
                  <span className="text-sm text-secondary-yellow mt-1 block">{item.date}</span> {/* Yellow Date */}
                </div>
              ))}
            </div>
          </div>

          {/* Column 4: Contact & Subscribe */}
          <div>
            {/* Header with White text and Green underline */}
            <h3 className="text-text-header text-xl font-semibold mb-6 border-b-2 border-primary-green w-fit pb-1">Contact</h3>
            <div className="space-y-4 mb-8">
              {/* Contact details with Green icons */}
              <p className="flex items-center text-sm">
                <SlPhone className="text-primary-green mr-3 text-lg" />
                <a href="tel:6668880000" className="hover:text-primary-green">666 888 0000</a>
              </p>
              <p className="flex items-center text-sm">
                <FaRegEnvelope className="text-primary-green mr-3 text-lg" />
                <a href="mailto:needhelp@company.com" className="hover:text-primary-green">needhelp@company.com</a>
              </p>
              <p className="flex items-start text-sm">
                <SlLocationPin className="text-primary-green mr-3 mt-1 text-lg flex-shrink-0" />
                <span>
                  80 brooklyn golden street line<br />
                  New York, USA
                </span>
              </p>
            </div>
            
            {/* Email Subscription Box */}
            <form className="flex">
              <input
                type="email"
                placeholder="Your Email Address"
                // Input is white text on white background (default)
                className="py-3 px-4 flex-grow rounded-l-md focus:outline-none bg-white text-dark-bg text-sm"
              />
              <button
                type="submit"
                // Button is Primary Green with a Yellow hover
                className="bg-primary-green text-white py-3 px-4 rounded-r-md transition duration-200 hover:bg-secondary-yellow hover:text-dark-bg"
                aria-label="Subscribe"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-8.707l-3-3a1 1 0 00-1.414 1.414L10.586 9H7a1 1 0 100 2h3.586l-1.293 1.293a1 1 0 101.414 1.414l3-3a1 1 0 000-1.414z" clipRule="evenodd" />
                </svg>
              </button>
            </form>
          </div>
        </div>
        
        {/* Bottom Bar - White text */}
        <div className="flex flex-col md:flex-row justify-between items-center pt-8 text-sm text-text-light">
          <p className="mb-4 md:mb-0">
            &copy; All Copyright 2024 by shawnexic Themes
          </p>
          <div className="flex space-x-6">
            {/* Links hover to Green */}
            <Link href="/terms" className="hover:text-primary-green transition duration-200">Terms of Use</Link>
            <Link href="/privacy" className="hover:text-primary-green transition duration-200">Privacy Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;