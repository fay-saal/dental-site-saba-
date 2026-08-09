"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { CheckCircle2, Loader2, MessageCircle, CalendarDays, Clock, User, Phone, ChevronDown } from "lucide-react";

const servicesList = [
  "রুট ক্যানেল ট্রিটমেন্ট (আরসিটি)",
  "স্কেলিং ও পলিশিং",
  "ফিলিং ও কসমেটিক ডেন্টিস্ট্রি",
  "ডেন্টাল ইমপ্ল্যান্ট",
  "ব্রেসেস ও অ্যালাইনার্স",
  "দাঁত তোলা",
  "ক্রাউন ও ব্রিজ"
];

export default function BookingForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("submitting");

    // We use a FormData object to extract all values easily
    const formData = new FormData(e.currentTarget);
    
    // Web3Forms required access key (Placeholder for the template)
    formData.append("access_key", "YOUR_WEB3FORMS_ACCESS_KEY_HERE"); 

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });
      
      const data = await response.json();
      
      if (data.success) {
        setStatus("success");
        // Reset form after a few seconds if desired, or leave at success
        setTimeout(() => {
          setStatus("idle");
          (e.target as HTMLFormElement).reset();
        }, 5000);
      } else {
        setStatus("error");
        setTimeout(() => setStatus("idle"), 3000);
      }
    } catch (error) {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 3000);
    }
  };

  return (
    <section className="py-16 md:py-24 bg-white relative overflow-hidden">
      {/* Premium Background Blurs */}
      <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-gradient-to-tr from-[#E6F4F1] to-transparent rounded-full opacity-60 blur-3xl -z-10 -translate-y-1/2 -translate-x-1/2 pointer-events-none"></div>

      <div className="container mx-auto px-6 md:px-12">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-16 items-center">
          
          {/* Left Column: Text & WhatsApp Fallback */}
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-[#D4A855] font-semibold tracking-wider uppercase text-sm mb-3">
                অ্যাপয়েন্টমেন্ট
              </h2>
              <h3 className="text-3xl md:text-5xl font-bold text-[#0B1F1C] leading-tight mb-6">
                আপনার হাসির জন্য <br/> <span className="text-[#0F6E5C]">সময় নির্ধারণ করুন</span>
              </h3>
              <p className="text-[#5C6B68] text-lg leading-relaxed max-w-md">
                খুব সহজেই অনলাইনে ফর্ম পূরণ করে আপনার সিরিয়াল নিশ্চিত করুন। আমাদের প্রতিনিধি দ্রুত আপনার সাথে যোগাযোগ করবেন।
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="p-6 bg-[#F7FAF9] border border-[#E3E9E7] rounded-3xl"
            >
              <h4 className="text-[#0B1F1C] font-bold text-xl mb-2">জরুরী প্রয়োজন?</h4>
              <p className="text-[#5C6B68] text-sm mb-6">
                আপনি চাইলে সরাসরি হোয়াটসঅ্যাপে মেসেজ পাঠিয়েও বুকিং সম্পন্ন করতে পারেন।
              </p>
              <motion.a
                href="https://wa.me/8801XXXXXXXXX" // Replace with actual number
                target="_blank"
                rel="noopener noreferrer"
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center justify-center gap-2 w-full md:w-auto px-8 py-3.5 bg-[#25D366] text-white font-semibold rounded-full shadow-lg shadow-[#25D366]/25 hover:bg-[#20BD5A] transition-colors"
              >
                <MessageCircle className="w-5 h-5" />
                WhatsApp -এ বুক করুন
              </motion.a>
            </motion.div>
          </div>

          {/* Right Column: Glassmorphism Booking Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="relative"
          >
            {/* Form Container with solid background + glassmorphism border style */}
            <div className="bg-white p-6 md:p-10 rounded-[2.5rem] shadow-[0_20px_50px_rgba(11,31,28,0.06)] border border-[#E3E9E7] relative z-10">
              <h4 className="text-2xl font-bold text-[#0B1F1C] mb-8">বুকিং ফর্ম</h4>
              
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Name */}
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-[#5C6B68]">
                    <User className="w-5 h-5" />
                  </div>
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="আপনার নাম"
                    className="w-full pl-12 pr-4 py-4 bg-[#F7FAF9] border border-[#E3E9E7] rounded-xl text-[#0B1F1C] placeholder-[#5C6B68]/60 focus:outline-none focus:ring-2 focus:ring-[#0F6E5C]/30 focus:border-[#0F6E5C] transition-all"
                  />
                </div>

                {/* Phone */}
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-[#5C6B68]">
                    <Phone className="w-5 h-5" />
                  </div>
                  <input
                    type="tel"
                    name="phone"
                    required
                    placeholder="মোবাইল নম্বর"
                    className="w-full pl-12 pr-4 py-4 bg-[#F7FAF9] border border-[#E3E9E7] rounded-xl text-[#0B1F1C] placeholder-[#5C6B68]/60 focus:outline-none focus:ring-2 focus:ring-[#0F6E5C]/30 focus:border-[#0F6E5C] transition-all"
                  />
                </div>

                {/* Service Dropdown */}
                <div className="relative">
                  <select
                    name="service"
                    required
                    defaultValue=""
                    className="w-full px-4 py-4 bg-[#F7FAF9] border border-[#E3E9E7] rounded-xl text-[#0B1F1C] focus:outline-none focus:ring-2 focus:ring-[#0F6E5C]/30 focus:border-[#0F6E5C] appearance-none transition-all cursor-pointer"
                  >
                    <option value="" disabled className="text-[#5C6B68]">
                      সার্ভিস নির্বাচন করুন
                    </option>
                    {servicesList.map((service, index) => (
                      <option key={index} value={service}>
                        {service}
                      </option>
                    ))}
                  </select>
                  <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none text-[#5C6B68]">
                    <ChevronDown className="w-5 h-5" />
                  </div>
                </div>

                {/* Date & Time Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-[#5C6B68]">
                      <CalendarDays className="w-5 h-5" />
                    </div>
                    <input
                      type="date"
                      name="date"
                      required
                      className="w-full pl-12 pr-4 py-4 bg-[#F7FAF9] border border-[#E3E9E7] rounded-xl text-[#0B1F1C] focus:outline-none focus:ring-2 focus:ring-[#0F6E5C]/30 focus:border-[#0F6E5C] transition-all"
                    />
                  </div>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-[#5C6B68]">
                      <Clock className="w-5 h-5" />
                    </div>
                    <input
                      type="time"
                      name="time"
                      required
                      className="w-full pl-12 pr-4 py-4 bg-[#F7FAF9] border border-[#E3E9E7] rounded-xl text-[#0B1F1C] focus:outline-none focus:ring-2 focus:ring-[#0F6E5C]/30 focus:border-[#0F6E5C] transition-all"
                    />
                  </div>
                </div>

                {/* Submit Button with Micro-interaction Feedback */}
                <motion.button
                  type="submit"
                  disabled={status === "submitting" || status === "success"}
                  whileTap={status === "idle" ? { scale: 0.97 } : {}}
                  className="relative w-full h-14 mt-4 rounded-xl font-bold text-lg overflow-hidden disabled:opacity-90 transition-all shadow-lg shadow-[#0F6E5C]/20"
                >
                  <AnimatePresence mode="wait">
                    {status === "idle" && (
                      <motion.div
                        key="idle"
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: -20, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="absolute inset-0 flex items-center justify-center bg-[#0F6E5C] text-white"
                      >
                        বুকিং কনফার্ম করুন
                      </motion.div>
                    )}
                    {status === "submitting" && (
                      <motion.div
                        key="submitting"
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: -20, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="absolute inset-0 flex items-center justify-center bg-[#0A4A3E] text-white"
                      >
                        <Loader2 className="w-6 h-6 animate-spin" />
                      </motion.div>
                    )}
                    {status === "success" && (
                      <motion.div
                        key="success"
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: -20, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="absolute inset-0 flex items-center justify-center bg-[#2E9E6E] text-white gap-2"
                      >
                        <CheckCircle2 className="w-6 h-6" />
                        বুকিং সম্পন্ন হয়েছে!
                      </motion.div>
                    )}
                    {status === "error" && (
                      <motion.div
                        key="error"
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: -20, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="absolute inset-0 flex items-center justify-center bg-red-500 text-white"
                      >
                        দুঃখিত, আবার চেষ্টা করুন
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.button>
              </form>
            </div>
            
            {/* Decorative element behind form */}
            <div className="absolute -bottom-6 -right-6 w-full h-full bg-[#E6F4F1] rounded-[2.5rem] -z-10"></div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
