"use client";

import { motion, useInView } from "framer-motion";
import { Award, Stethoscope, GraduationCap, Users } from "lucide-react";
import { useEffect, useRef, useState } from "react";

// Simple count up animation that converts numbers to Bengali digits
const CountUp = ({ to, suffix = "" }: { to: number; suffix?: string }) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      // Calculate a good step increment based on the target value
      const increment = to > 100 ? Math.ceil(to / 40) : 1; 
      const duration = 1500;
      const stepTime = Math.abs(Math.floor(duration / (to / increment)));
      
      const timer = setInterval(() => {
        start += increment;
        if (start >= to) {
          setCount(to);
          clearInterval(timer);
        } else {
          setCount(start);
        }
      }, stepTime);
      return () => clearInterval(timer);
    }
  }, [isInView, to]);

  const bengaliNumbers = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
  const toBengali = (num: number) =>
    num
      .toString()
      .split("")
      .map((digit) => bengaliNumbers[parseInt(digit)])
      .join("");

  return (
    <span ref={ref}>
      {toBengali(count)}
      {suffix}
    </span>
  );
};

export default function TrustBar() {
  const items = [
    {
      icon: <Award className="w-8 h-8 text-[#D4A855]" strokeWidth={1.5} />,
      title: "BMDC নিবন্ধিত",
      subtitle: "Reg: ১০৪৯৪",
      animated: false,
    },
    {
      icon: <Stethoscope className="w-8 h-8 text-[#D4A855]" strokeWidth={1.5} />,
      title: "ডেন্টাল সার্জন",
      subtitle: "ওরাল এন্ড ম্যাক্সিলোফেসিয়াল",
      animated: false,
    },
    {
      icon: <GraduationCap className="w-8 h-8 text-[#D4A855]" strokeWidth={1.5} />,
      title: "উচ্চতর ডিগ্রি",
      subtitle: "BDS, BCS (Health)",
      animated: false,
    },
    {
      icon: <Users className="w-8 h-8 text-[#D4A855]" strokeWidth={1.5} />,
      title: "রোগী সেবা",
      subtitle: <CountUp to={5000} suffix="+" />,
      animated: true,
    },
  ];

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.3 },
    },
  };

  const itemAnim = {
    hidden: { opacity: 0, y: 20 },
    show: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.6, ease: "easeOut" as const } 
    },
  };

  return (
    <section className="relative -mt-10 z-20 px-6 md:px-12">
      <div className="container mx-auto">
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="bg-white rounded-2xl shadow-xl shadow-[#0B1F1C]/5 border border-[#E3E9E7] p-8 max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 divide-y md:divide-y-0 md:divide-x divide-[#E3E9E7]/50"
        >
          {items.map((item, idx) => (
            <motion.div
              key={idx}
              variants={itemAnim}
              className={`flex items-center space-x-4 space-x-reverse ${
                idx !== 0 ? "pt-6 md:pt-0 md:pl-8" : ""
              }`}
            >
              <div className="flex-shrink-0 p-3 bg-[#E6F4F1] rounded-xl ml-4">
                {item.icon}
              </div>
              <div className="flex flex-col text-left">
                <h4 className="text-[#5C6B68] text-sm font-medium mb-1">
                  {item.title}
                </h4>
                <div className="text-xl font-bold text-[#0B1F1C]">
                  {item.subtitle}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
