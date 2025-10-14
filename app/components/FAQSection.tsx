"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface FAQItem {
  question: string;
  answer: string;
}

const faqs: FAQItem[] = [
  {
    question: "What steps do I need to follow to create a new account on your platform?",
    answer:
      "To create an account, click the Sign Up button on the top-right corner, enter your name, email, and password, and then verify your email. Once confirmed, you can log in and start exploring our products immediately.",
  },
  {
    question: "How can I browse products and add them to my shopping cart?",
    answer:
      "Browse through our shop and select a product you like. On the product detail page, choose the quantity and click the 'Add to Cart' button. You must be logged in to add items. You can view your cart anytime to update quantities or remove items.",
  },
  {
    question: "Is the platform secure and how is my personal information protected?",
    answer:
      "Absolutely! We use advanced encryption protocols to store your data securely. Your personal information, payment details, and order history are never shared with third parties without your consent.",
  },
  {
    question: "What are the different ways I can contact customer support if I have issues?",
    answer:
      "You can reach our support team via the Contact page, live chat, or email at support@yourdomain.com. We typically respond within 24 hours. For urgent issues, please call our support hotline during business hours.",
  },
  {
    question: "Do you offer a refund or exchange policy, and what are the conditions?",
    answer:
      "Yes, we have a 30-day refund and exchange policy. If your product arrives damaged or not as described, contact our support within 30 days with your order details and photos for assistance.",
  },
  {
    question: "Are there any special instructions for using promo codes or discounts on my purchase?",
    answer:
      "Yes! During checkout, enter the promo code in the designated field. Discounts are applied instantly. Make sure the promo code is valid and hasn’t expired. Only one promo code can be used per order.",
  },
];

const FAQSection = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const toggle = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
      <section className="flex justify-center bg-green-50">
    <div className="w-full  py-16 px-4 max-w-[1920px] ">
      <h2 className="text-3xl md:text-5xl font-extrabold text-green-800 mb-12 text-center">
        Frequently Asked Questions
      </h2>
      <div className="md:mx-24 divide-y divide-green-200">
        {faqs.map((faq, index) => (
          <div key={index} className="py-4">
            <button
              onClick={() => toggle(index)}
              className="w-full flex justify-between items-center text-left text-green-700 text-lg font-medium py-3 hover:text-green-900 transition"
            >
              {faq.question}
              <motion.span
                animate={{ rotate: activeIndex === index ? 45 : 0 }}
                transition={{ duration: 0.3 }}
                className="ml-4"
              >
                {activeIndex === index ? <Minus size={20} /> : <Plus size={20} />}
              </motion.span>
            </button>
            <AnimatePresence initial={false}>
              {activeIndex === index && (
                <motion.div
                  key="content"
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                  className="mt-2 text-gray-700 text-base overflow-hidden"
                >
                  <p className="leading-relaxed">{faq.answer}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </div>
    </section>
  );
};

export default FAQSection;
