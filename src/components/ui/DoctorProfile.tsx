"use client";

import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import { ChevronDown, Stethoscope, Award, CheckCircle2 } from "lucide-react";

export default function DoctorProfile() {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      {/* Background Dimensional Layering */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gradient-to-bl from-[#E6F4F1] via-white to-transparent rounded-full opacity-70 blur-3xl -z-10 translate-x-1/3 -translate-y-1/3 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-gradient-to-tr from-[#D4A855]/10 via-white to-transparent rounded-full opacity-50 blur-3xl -z-10 -translate-x-1/3 translate-y-1/3 pointer-events-none"></div>

      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[#D4A855] font-semibold tracking-wider uppercase text-sm mb-3"
          >
            আমাদের বিশেষজ্ঞ
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-4xl font-bold text-[#0B1F1C]"
          >
            আপনার সেবায় নিয়োজিত
          </motion.h3>
        </div>

        <div className="max-w-5xl mx-auto">
          {/* Glassmorphism Card Container */}
          <motion.div 
            layout
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="relative bg-white/60 backdrop-blur-2xl border border-white shadow-[0_20px_40px_rgba(11,31,28,0.08)] rounded-[2.5rem] p-6 md:p-12 lg:p-16 flex flex-col lg:flex-row items-center gap-12 lg:gap-20"
          >
            {/* Subtle inner border for glass effect */}
            <div className="absolute inset-0 rounded-[2.5rem] border border-[#E3E9E7]/50 pointer-events-none"></div>
            
            {/* Left: Dimensional Overlapping Image */}
            <div className="relative w-full max-w-[320px] lg:w-1/2 flex justify-center shrink-0">
              {/* Solid shape in background */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#0F6E5C] to-[#0A4A3E] rounded-3xl transform -rotate-3 scale-95 shadow-xl shadow-[#0F6E5C]/20"></div>
              
              {/* Foreground Image - breaks out of the bounds slightly */}
              <div className="relative h-[400px] w-full z-10 transform translate-y-[-20px] lg:translate-y-[-40px]">
                <Image
                  src="/doctor-real.png" // Real user uploaded image
                  alt="ডাঃ মোঃ আবু হানিফ সাগর"
                  fill
                  className="object-contain object-bottom drop-shadow-2xl mix-blend-darken"
                  priority
                />
              </div>

              {/* Floating Badge overlapping the image */}
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4, duration: 0.5 }}
                className="absolute -bottom-6 -right-2 sm:-right-6 md:-right-10 z-20 bg-white p-3 md:p-4 rounded-2xl shadow-lg border border-[#E3E9E7] flex items-center gap-2 md:gap-3"
              >
                <div className="bg-[#E6F4F1] p-2 rounded-full">
                  <CheckCircle2 className="w-6 h-6 text-[#0F6E5C]" />
                </div>
                <div>
                  <p className="text-xs text-[#5C6B68] font-medium uppercase tracking-wide">রেজিস্ট্রেশন</p>
                  <p className="text-[#0B1F1C] font-bold text-lg">BMDC ১০৪৯৪</p>
                </div>
              </motion.div>
            </div>

            {/* Right: Info & Minimal Card Expand */}
            <div className="w-full lg:w-1/2 z-10 flex flex-col justify-center">
              <motion.div layout className="space-y-6">
                <div>
                  <motion.div layout className="inline-flex items-center gap-2 px-3 py-1 bg-[#E6F4F1] text-[#0F6E5C] rounded-full text-sm font-semibold mb-4">
                    <Stethoscope className="w-4 h-4" />
                    <span>ডেন্টাল সার্জন</span>
                  </motion.div>
                  <motion.h4 layout className="text-3xl md:text-4xl font-bold text-[#0B1F1C] mb-2">
                    ডাঃ মোঃ আবু হানিফ সাগর
                  </motion.h4>
                  <motion.div layout className="flex items-center gap-2 text-[#D4A855] font-medium text-lg">
                    <Award className="w-5 h-5" />
                    <span>বিডিএস, বিসিএস (হেলথ)</span>
                  </motion.div>
                </div>

                <motion.div layout className="h-px w-16 bg-[#E3E9E7]"></motion.div>

                {/* Always visible short intro */}
                <motion.p layout className="text-[#5C6B68] leading-relaxed text-lg">
                  মুখ ও দাঁতের যেকোনো জটিল রোগের উন্নত চিকিৎসা প্রদানে প্রতিশ্রুতিবদ্ধ। আধুনিক ও ব্যথামুক্ত উপায়ে রোগীদের সেবা দেওয়াই আমার মূল লক্ষ্য।
                </motion.p>

                {/* Expandable Bio Section (Skiper UI: Minimal Card Expand) */}
                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="pt-2 text-[#5C6B68] leading-relaxed space-y-4">
                        <p>
                          দীর্ঘদিনের অভিজ্ঞতার আলোকে রুট ক্যানেল, ডেন্টাল ইমপ্ল্যান্ট এবং কসমেটিক ডেন্টিস্ট্রিতে তিনি বিশেষ পারদর্শিতা অর্জন করেছেন। তিনি নিয়মিত দেশ-বিদেশের বিভিন্ন সেমিনারে অংশ নিয়ে আধুনিক ডেন্টাল চিকিৎসায় নিজেকে হালনাগাদ রাখেন।
                        </p>
                        <p>
                          রোগীর সুরক্ষা ও হাইজিনকে তিনি সর্বোচ্চ অগ্রাধিকার দিয়ে থাকেন। সম্পূর্ণ জীবাণুমুক্ত পরিবেশে, আধুনিক যন্ত্রপাতির মাধ্যমে তিনি চিকিৎসা প্রদান করেন।
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Expand Toggle Button */}
                <motion.button
                  layout
                  onClick={() => setIsExpanded(!isExpanded)}
                  whileTap={{ scale: 0.97 }}
                  className="group flex items-center gap-2 text-[#0F6E5C] font-semibold hover:text-[#0A4A3E] transition-colors mt-2"
                >
                  {isExpanded ? "সংক্ষিপ্ত করুন" : "আরও জানুন"}
                  <motion.div
                    animate={{ rotate: isExpanded ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <ChevronDown className="w-5 h-5 group-hover:translate-y-0.5 transition-transform" />
                  </motion.div>
                </motion.button>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
