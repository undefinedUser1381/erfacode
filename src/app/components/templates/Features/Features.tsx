"use client"

import { 
  FiCode, 
  FiPocket, 
  FiUsers, 
  FiAward, 
  FiClock, 
  FiBriefcase 
} from "react-icons/fi";
import { FeatureCard } from "./FeaturesCard";

export default function Features() {
  const features = [
    {
      icon: FiCode,
      title: "آموزش عملی",
      description: "به جای حفظ کردن، با پروژه‌های واقعی و چالش‌های عملی، برنامه‌نویسی رو یاد می‌گیری.",
      color: "from-blue-500 to-cyan-400"
    },
    {
      icon: FiPocket,
      title: "پروژه‌محور",
      description: "در طول دوره ۱۰ پروژه واقعی انجام میدیم که تورو آماده میکنه برای پروژه های سرسخت تر و چالشی تر. همچنین تو این دوره مسعله الگوریتمی هم حل میکنیم که خیلی کمک کنندست",
      color: "from-purple-500 to-pink-400"
    },
    {
      icon: FiUsers,
      title: "جامعه فعال",
      description: "به جامعه ما میای و تبادل نظر میکنیم .",
      color: "from-green-500 to-emerald-400"
    },
    {
      icon: FiAward,
      title: "خلاقیت پروری",
      description: "با گذروندن این دوره و کد زدن خلاقیت تو و ذهنت پرورش پیدا میکنه",
      color: "from-yellow-500 to-orange-400"
    },
    {
      icon: FiClock,
      title: "دسترسی مادام‌العمر",
      description: "محتوای دوره برای همیشه در دسترسته. هر وقت خواستی می‌تونی مرور کنی.",
      color: "from-red-500 to-rose-400"
    },
    {
      icon: FiBriefcase,
      title: "آماده برای ادامه مسیر",
      description: "مهارت‌هایی که یاد می‌گیری کاملاً ریشه ای هستن و تورو برای ادامه مسیر قوی میکنه.",
      color: "from-indigo-500 to-purple-400"
    }
  ];

  return (
    <section className="relative overflow-hidden py-24">
      <div className="absolute left-1/4 top-40 h-96 w-96 rounded-full bg-primary/5 blur-[150px]" />
      <div className="absolute bottom-20 right-1/4 h-80 w-80 rounded-full bg-violet-500/5 blur-[120px]" />
      
      <div className="absolute left-10 top-20 h-3 w-3 rounded-full bg-primary/20 blur-sm" />
      <div className="absolute right-20 bottom-40 h-4 w-4 rounded-full bg-violet-500/20 blur-sm" />
      <div className="absolute left-1/3 bottom-1/4 h-2 w-2 rounded-full bg-primary/30 blur-[2px]" />

      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-3xl text-center"> 
          <h2 className="text-4xl font-black text-gray-900 sm:text-5xl">
            چرا <span className="bg-linear-to-r from-primary to-violet-400 bg-clip-text text-transparent">ErfaCode</span> رو انتخاب کنی؟
          </h2>
          
          <p className="mt-6 text-lg text-gray-700">
            دوره‌ای که فراتر از یک آموزش ساده است. همه چیز رو برای موفقیت‌ت آماده کردیم.
          </p>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <FeatureCard
              key={index}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
              color={feature.color}
              delay={index * 100}
            />
          ))}
        </div>
      </div>
    </section>
  );
}