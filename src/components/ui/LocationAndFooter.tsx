"use client";

import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Clock, Phone, ThumbsUp, Mail, ArrowRight } from "lucide-react";
import Link from "next/link";
import { useState, useEffect } from "react";

const servicesList = [
  "রুট ক্যানেল ট্রিটমেন্ট (আরসিটি)",
  "স্কেলিং ও পলিশিং",
  "ফিলিং ও কসমেটিক ডেন্টিস্ট্রি",
  "ডেন্টাল ইমপ্ল্যান্ট",
  "ব্রেসেস ও অ্যালাইনার্স",
  "দাঁত তোলা",
  "ক্রাউন ও ব্রিজ"
];

export default function LocationAndFooter() {
  const [showSticky, setShowSticky] = useState(false);

  // Show sticky call button on mobile after scrolling past hero
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowSticky(true);
      } else {
        setShowSticky(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* 1. Location Block */}
      <section className="py-24 bg-white relative">
        <div className="container mx-auto px-6 md:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-2xl mx-auto mb-16"
          >
            <h2 className="text-[#D4A855] font-semibold tracking-wider uppercase text-sm mb-3">
              যোগাযোগ
            </h2>
            <h3 className="text-3xl md:text-4xl font-bold text-[#0B1F1C]">
              আমাদের চেম্বার
            </h3>
          </motion.div>

          <div className="max-w-6xl mx-auto bg-[#F7FAF9] rounded-[2.5rem] p-4 md:p-8 lg:p-12 border border-[#E3E9E7] shadow-[0_20px_50px_rgba(11,31,28,0.04)] grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-16">
            
            {/* Left: Info Cards */}
            <div className="lg:col-span-2 space-y-6 flex flex-col justify-center">
              {/* Address */}
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex gap-5 bg-white p-6 rounded-3xl shadow-sm border border-[#E3E9E7]/50"
              >
                <div className="bg-[#E6F4F1] w-14 h-14 rounded-2xl flex items-center justify-center shrink-0">
                  <MapPin className="w-6 h-6 text-[#0F6E5C]" />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-[#0B1F1C] mb-2">ঠিকানা</h4>
                  <p className="text-[#5C6B68] leading-relaxed">
                    ৬১, দারুস সালাম, মিরপুর, ঢাকা-১২১৬
                    <br />
                    <span className="text-sm">(দারুস সালাম জামে মসজিদ কবরস্থান রোড)</span>
                  </p>
                </div>
              </motion.div>

              {/* Hours */}
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="flex gap-5 bg-white p-6 rounded-3xl shadow-sm border border-[#E3E9E7]/50"
              >
                <div className="bg-[#E6F4F1] w-14 h-14 rounded-2xl flex items-center justify-center shrink-0">
                  <Clock className="w-6 h-6 text-[#0F6E5C]" />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-[#0B1F1C] mb-2">রোগী দেখার সময়</h4>
                  <ul className="space-y-1 text-[#5C6B68]">
                    <li className="flex justify-between gap-4">
                      <span>রবি - বৃহস্পতি:</span>
                      <span className="font-medium text-[#0B1F1C]">সন্ধ্যা ৬টা - রাত ১১টা</span>
                    </li>
                    <li className="flex justify-between gap-4">
                      <span>শুক্র - শনি:</span>
                      <span className="font-medium text-[#0B1F1C]">সকাল ১০টা - রাত ১১টা</span>
                    </li>
                  </ul>
                </div>
              </motion.div>
            </div>

            {/* Right: Embedded Map (Stylized container) */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="lg:col-span-3 h-[350px] md:h-[450px] bg-[#E3E9E7] rounded-3xl overflow-hidden relative shadow-inner"
            >
              {/* Replace the src with actual Google Maps embed link */}
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3651.047535790408!2d90.3551!3d23.7813!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjPCsDQ2JzUyLjciTiA5MMKwMjEnMTguNCJF!5e0!3m2!1sen!2sbd!4v1620000000000!5m2!1sen!2sbd"
                width="100%"
                height="100%"
                style={{ border: 0, filter: "grayscale(20%) contrast(90%)" }} // Aesthetic map styling
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0"
              ></iframe>
            </motion.div>

          </div>
        </div>
      </section>

      {/* 2. Footer */}
      <footer className="bg-[#0F6E5C] text-white pt-16 md:pt-20 pb-28 md:pb-10 relative overflow-hidden">
        {/* Subtle background flair */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none"></div>

        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 mb-16">
            
            {/* Brand & Contact */}
            <div className="lg:col-span-5 space-y-6">
              <h3 className="text-2xl font-bold tracking-wide">সাবা ডেন্টাল পয়েন্ট</h3>
              <p className="text-white/70 max-w-sm leading-relaxed">
                আপনার হাসির যত্নে বিশ্বস্ত সেবা। আধুনিক প্রযুক্তিতে সম্পূর্ণ ব্যথামুক্ত এবং নিরাপদ ডেন্টাল চিকিৎসা।
              </p>
              
              <div className="space-y-3 pt-4">
                <a href="tel:01XXXXXXXXX" className="flex items-center gap-3 text-white/90 hover:text-[#D4A855] transition-colors">
                  <Phone className="w-5 h-5" />
                  <span>+880 1XXX-XXXXXX</span>
                </a>
                <a href="mailto:info@sabadental.com" className="flex items-center gap-3 text-white/90 hover:text-[#D4A855] transition-colors">
                  <Mail className="w-5 h-5" />
                  <span>info@sabadental.com</span>
                </a>
              </div>
            </div>

            {/* Services Links */}
            <div className="lg:col-span-4">
              <h4 className="text-[#D4A855] font-semibold uppercase tracking-wider mb-6">সার্ভিসসমূহ</h4>
              <ul className="space-y-3">
                {servicesList.map((service, idx) => (
                  <li key={idx}>
                    <Link href="#" className="flex items-center gap-2 text-white/70 hover:text-white transition-colors group">
                      <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                      <span>{service}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Socials */}
            <div className="lg:col-span-3">
              <h4 className="text-[#D4A855] font-semibold uppercase tracking-wider mb-6">সোশ্যাল মিডিয়া</h4>
              <p className="text-white/70 mb-4">আমাদের আপডেট পেতে ফেসবুকে যুক্ত থাকুন।</p>
              <a
                href="#"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-white/10 hover:bg-[#D4A855] text-white rounded-xl backdrop-blur-sm border border-white/10 transition-colors"
              >
                <ThumbsUp className="w-5 h-5" />
                <span>Facebook Page</span>
              </a>
            </div>

          </div>

          <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-white/50 text-sm">
            <p>© {new Date().getFullYear()} Saba Dental Point. All rights reserved.</p>
            <p>Developed with aesthetic precision.</p>
          </div>
        </div>
      </footer>

      {/* 3. Mobile Sticky "Call Now" Button */}
      <AnimatePresence>
        {showSticky && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            className="fixed bottom-0 left-0 w-full p-4 bg-white/80 backdrop-blur-md border-t border-[#E3E9E7] shadow-[0_-10px_20px_rgba(0,0,0,0.05)] z-50 md:hidden flex justify-center"
          >
            <a
              href="tel:01XXXXXXXXX"
              className="w-full max-w-sm flex items-center justify-center gap-2 px-6 py-3.5 bg-[#0F6E5C] text-white font-bold rounded-xl active:scale-95 transition-transform"
            >
              <Phone className="w-5 h-5" />
              এখনই কল করুন
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
