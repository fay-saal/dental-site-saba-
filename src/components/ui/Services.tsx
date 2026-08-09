"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Activity, Smile, Gem, Crown, Syringe, Scissors } from "lucide-react";

const services = [
  {
    id: 1,
    title: "রুট ক্যানেল ট্রিটমেন্ট (আরসিটি)",
    description: "আধুনিক প্রযুক্তিতে সম্পূর্ণ ব্যথামুক্ত এবং নিরাপদ রুট ক্যানেল ট্রিটমেন্ট।",
    icon: <Activity className="w-8 h-8 text-[#0F6E5C]" />,
    className: "md:col-span-2 bg-[#E6F4F1]/50 border-[#E3E9E7]",
    iconBg: "bg-white",
  },
  {
    id: 2,
    title: "স্কেলিং ও পলিশিং",
    description: "ঝকঝকে ও সুস্থ দাঁতের জন্য নিয়মিত স্কেলিং।",
    icon: <Sparkles className="w-8 h-8 text-[#D4A855]" />,
    className: "bg-white border-[#E3E9E7]",
    iconBg: "bg-[#F7FAF9]",
  },
  {
    id: 3,
    title: "ফিলিং ও কসমেটিক ডেন্টিস্ট্রি",
    description: "দাঁতের গর্ত পূরণ ও হাসির সৌন্দর্য বৃদ্ধি।",
    icon: <Smile className="w-8 h-8 text-[#0F6E5C]" />,
    className: "bg-white border-[#E3E9E7]",
    iconBg: "bg-[#F7FAF9]",
  },
  {
    id: 4,
    title: "ডেন্টাল ইমপ্ল্যান্ট",
    description: "হারানো দাঁতের স্থায়ী, মজবুত ও সম্পূর্ণ প্রাকৃতিক সমাধান।",
    icon: <Gem className="w-8 h-8 text-[#D4A855]" />,
    className: "md:col-span-2 bg-[#0F6E5C] border-[#0F6E5C] text-white",
    iconBg: "bg-white/10",
    isDark: true,
  },
  {
    id: 5,
    title: "ব্রেসেস ও অ্যালাইনার্স",
    description: "আঁকাবাঁকা দাঁত সোজা করার আধুনিক চিকিৎসা।",
    icon: <Scissors className="w-8 h-8 text-[#0F6E5C]" />,
    className: "bg-white border-[#E3E9E7]",
    iconBg: "bg-[#F7FAF9]",
  },
  {
    id: 6,
    title: "দাঁত তোলা",
    description: "নিরাপদ ও সংক্রমণমুক্ত উপায়ে দাঁত তোলা।",
    icon: <Syringe className="w-8 h-8 text-[#D4A855]" />,
    className: "bg-white border-[#E3E9E7]",
    iconBg: "bg-[#F7FAF9]",
  },
  {
    id: 7,
    title: "ক্রাউন ও ব্রিজ",
    description: "ভাঙা বা দুর্বল দাঁতের সুরক্ষায় মজবুত ক্রাউন।",
    icon: <Crown className="w-8 h-8 text-[#0F6E5C]" />,
    className: "bg-white border-[#E3E9E7]",
    iconBg: "bg-[#F7FAF9]",
  },
];

export default function Services() {
  const containerVars = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVars = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
  };

  return (
    <section className="py-16 md:py-24 bg-[#F7FAF9]">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center max-w-2xl mx-auto mb-12 md:mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[#D4A855] font-semibold tracking-wider uppercase text-sm mb-3"
          >
            আমাদের সেবাসমূহ
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-4xl font-bold text-[#0B1F1C]"
          >
            উন্নত প্রযুক্তিতে বিশ্বমানের ডেন্টাল চিকিৎসা
          </motion.h3>
        </div>

        <motion.div
          variants={containerVars}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map((service) => (
            <motion.div
              key={service.id}
              variants={itemVars}
              whileHover={{ scale: 1.02, y: -4 }}
              className={`relative overflow-hidden group rounded-3xl p-8 border ${service.className} transition-all duration-300 shadow-sm hover:shadow-xl`}
            >
              <div className="flex flex-col h-full justify-between z-10 relative">
                <div>
                  <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 ${service.iconBg}`}>
                    {service.icon}
                  </div>
                  <h4 className={`text-xl font-bold mb-3 ${service.isDark ? "text-white" : "text-[#0B1F1C]"}`}>
                    {service.title}
                  </h4>
                  <p className={`text-sm leading-relaxed ${service.isDark ? "text-white/80" : "text-[#5C6B68]"}`}>
                    {service.description}
                  </p>
                </div>
                
                <div className="mt-8 flex items-center">
                  <span className={`text-sm font-semibold flex items-center group-hover:underline underline-offset-4 ${service.isDark ? "text-[#D4A855]" : "text-[#0F6E5C]"}`}>
                    Learn more
                    <ArrowRight className="w-4 h-4 ml-1 transform group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </div>

              {/* Subtle background flair for bento cards on hover */}
              {!service.isDark && (
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#E6F4F1] to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-0 pointer-events-none"></div>
              )}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
