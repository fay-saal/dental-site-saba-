"use client";

import { motion, useScroll, useTransform, type Variants } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";
import { CheckCircle2, ChevronRight, Star } from "lucide-react";

// Premium word stagger animation
const StaggeredText = ({ text, className = "" }: { text: string, className?: string }) => {
  const words = text.split(" ");
  
  const container: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.12, delayChildren: 0.1 },
    },
  };

  const child: Variants = {
    hidden: { opacity: 0, y: 40, filter: "blur(8px)" },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: { type: "tween", ease: [0.16, 1, 0.3, 1], duration: 0.8 },
    },
  };

  return (
    <motion.span
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className={`inline-flex flex-wrap gap-[0.3em] ${className}`}
    >
      {words.map((word, idx) => (
        <motion.span variants={child} key={idx} className="inline-block">
          {word}
        </motion.span>
      ))}
    </motion.span>
  );
};

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);

  // Parallax and progressive blur effects linked to scroll
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const blur = useTransform(scrollYProgress, [0, 1], ["blur(0px)", "blur(12px)"]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0.4]);

  return (
    <section
      ref={containerRef}
      className="relative w-full min-h-[90vh] bg-[#F7FAF9] flex items-center overflow-hidden"
    >
      {/* Decorative Background Elements */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gradient-to-bl from-[#E6F4F1] via-transparent to-transparent rounded-full opacity-70 blur-3xl -z-10 translate-x-1/4 -translate-y-1/4 pointer-events-none"></div>

      <div className="container mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-center relative z-10 pt-24 md:pt-32 lg:pt-0">
        
        {/* Left Side: Text & CTAs */}
        <div className="flex flex-col items-start justify-center space-y-8 relative z-20">
          
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-[#E3E9E7] shadow-sm"
          >
            <span className="flex h-2 w-2 rounded-full bg-[#0F6E5C] animate-pulse"></span>
            <span className="text-sm font-semibold text-[#0B1F1C]">সাবা ডেন্টাল পয়েন্ট</span>
            <div className="h-4 w-px bg-[#E3E9E7] mx-1"></div>
            <div className="flex text-[#D4A855]">
              <Star className="w-3.5 h-3.5 fill-current" />
              <Star className="w-3.5 h-3.5 fill-current" />
              <Star className="w-3.5 h-3.5 fill-current" />
              <Star className="w-3.5 h-3.5 fill-current" />
              <Star className="w-3.5 h-3.5 fill-current" />
            </div>
          </motion.div>

          <div className="w-full">
            <h1 className="text-[2.75rem] leading-[1.1] md:text-6xl lg:text-[4.5rem] font-bold text-[#0B1F1C] tracking-tight flex flex-col">
              <StaggeredText text="আপনার হাসির" />
              <StaggeredText text="যত্নে বিশ্বস্ত সেবা" className="text-[#0F6E5C]" />
            </h1>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
            className="p-5 bg-white/70 backdrop-blur-xl rounded-2xl border border-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] inline-flex flex-col w-full max-w-sm relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-1 h-full bg-[#0F6E5C]"></div>
            <h3 className="text-xl font-bold text-[#0B1F1C]">
              ডাঃ মোঃ আবু হানিফ সাগর
            </h3>
            <p className="text-sm text-[#5C6B68] font-medium mt-1">
              (বিডিএস, বিসিএস) • ওরাল সার্জন
            </p>
            <div className="mt-3 flex items-center gap-1.5 text-xs font-semibold text-[#0F6E5C] bg-[#E6F4F1] w-fit px-2.5 py-1 rounded-md">
              <CheckCircle2 className="w-3.5 h-3.5" />
              BMDC Reg: ১০৪৯৪
            </div>
          </motion.div>

          {/* Call to Actions */}
          <motion.div
            className="flex flex-wrap gap-4 pt-2 w-full"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
          >
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              className="group px-8 py-4 bg-[#0F6E5C] text-white font-semibold rounded-full shadow-[0_10px_40px_rgba(15,110,92,0.3)] hover:shadow-[0_10px_40px_rgba(15,110,92,0.4)] transition-all flex items-center gap-2"
            >
              সিরিয়াল বুক করুন
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.02, backgroundColor: "#ffffff" }}
              whileTap={{ scale: 0.97 }}
              className="px-8 py-4 bg-transparent text-[#0B1F1C] font-semibold rounded-full border-2 border-[#E3E9E7] hover:border-[#0F6E5C] transition-all"
            >
              বিস্তারিত জানুন
            </motion.button>
          </motion.div>
        </div>

        {/* Right Side: Hero Image with Progressive Blur & Parallax */}
        <div className="relative h-[400px] sm:h-[500px] md:h-[600px] lg:h-[800px] w-full flex items-end justify-center">
          {/* Glowing aura blob behind doctor */}
          <div className="absolute inset-0 bg-gradient-to-tr from-[#0F6E5C]/20 to-[#D4A855]/20 rounded-full blur-[80px] scale-90 opacity-80 pointer-events-none"></div>
          
          <motion.div
            style={{ y, filter: blur, opacity }}
            className="relative h-full w-full max-w-lg lg:max-w-xl origin-bottom z-10"
          >
            {/* mix-blend-darken hides the white background from AI generated placeholder */}
            <Image
              src="/doctor-real.png"
              alt="ডাঃ মোঃ আবু হানিফ সাগর"
              fill
              className="object-contain object-bottom mix-blend-darken opacity-95"
              priority
              quality={100}
            />
          </motion.div>

          {/* Floating UI Element (Parallax Upwards) */}
          <motion.div
            style={{ y: useTransform(scrollYProgress, [0, 1], ["0%", "-50%"]) }}
            className="absolute top-1/4 -left-8 md:left-0 z-20 bg-white/80 backdrop-blur-md p-4 rounded-2xl shadow-xl border border-white/50 hidden md:flex items-center gap-3"
          >
            <div className="bg-green-100 p-2 rounded-full">
              <Star className="w-5 h-5 text-green-600 fill-current" />
            </div>
            <div>
              <p className="text-sm font-bold text-gray-900">100% ব্যথামুক্ত</p>
              <p className="text-xs text-gray-500">আধুনিক চিকিৎসা</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
