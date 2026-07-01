"use client"
import { TestimonialCard } from "./TestimonialsCard";

export default function Testimonials() {
    const testimonials = [
        {
          id: 1,
          name: "احمد رضایی",
          rating: 5,
          date: "۲ ماه پیش",
          text: "دوره ErfaCode واقعاً زندگی من رو تغییر داد. قبل از این دوره هیچی از برنامه‌نویسی نمی‌دونستم ولی الان به عنوان توسعه‌دهنده فرانت‌اند در دیجیکالا مشغول به کارم. تدریس بی‌نظیر و پروژه‌های عملی خیلی کمکم کرد."
        },
        {
          id: 2,
          name: "سارا محمدی",
          rating: 5,
          date: "۳ ماه پیش",
          text: "بهترین دوره‌ای که تا حالا شرکت کردم! استاد خیلی روان و ساده مفاهیم رو توضیح می‌ده. پروژه‌هایی که توی دوره انجام دادم رو توی پورتفولیوم گذاشتم و چند تا پروژه خوب گرفتم."
        },
        {
          id: 3,
          name: "علی کریمی",
          rating: 5,
          date: "۱ ماه پیش",
          text: "دوره فوق‌العاده‌ای بود. از صفر تا صد وب رو یاد گرفتم. بخش پروژه‌محور دوره خیلی عالی بود و باعث شد مطالب رو کامل درک کنم. پیشنهاد می‌کنم به همه دوستانی که می‌خوان برنامه‌نویسی رو شروع کنن."
        },
        {
          id: 4,
          name: "مریم حسینی",
          rating: 4.5,
          date: "۴ ماه پیش",
          text: "خیلی از دوره راضی هستم. محتوای به‌روز و کاربردی. فقط کاش تعداد پروژه‌ها بیشتر بود ولی در کل عالی بود. تیم پشتیبانی هم خیلی سریع پاسخگو هستن."
        },
        {
          id: 5,
          name: "محمد نوری",
          rating: 5,
          date: "۲ هفته پیش",
          text: "دوره ErfaCode به من کمک کرد تا ایده‌های استارتاپیم رو عملی کنم. الان خودم می‌تونم وب‌سایت‌های حرفه‌ای طراحی کنم و نیازی به برنامه‌نویس ندارم. واقعاً ممنون از تیم ErfaCode."
        },
        {
          id: 6,
          name: "زهرا رحیمی",
          rating: 5,
          date: "۱ ماه پیش",
          text: "به عنوان یک مدرس برنامه‌نویسی، دوره ErfaCode رو به همه دانشجوهام پیشنهاد می‌دم. روش تدریس و محتوای دوره بی‌نظیره. خودم هم از این دوره خیلی چیزها یاد گرفتم."
        }
      ];

  return (
    <section className="relative overflow-hidden py-12">
      <div className="absolute right-1/4 top-40 h-96 w-96 rounded-full bg-primary/5 blur-[150px]" />
      <div className="absolute bottom-20 left-1/4 h-80 w-80 rounded-full bg-violet-500/5 blur-[120px]" />

      <div className="absolute right-10 top-20 h-3 w-3 rounded-full bg-primary/20 blur-sm" />
      <div className="absolute left-20 bottom-40 h-4 w-4 rounded-full bg-violet-500/20 blur-sm" />
      <div className="absolute right-1/3 bottom-1/4 h-2 w-2 rounded-full bg-primary/30 blur-[2px]" />

      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-3xl text-center">

          <h2 className="text-3xl leading-20 font-black text-gray-900 sm:text-5xl">
            دانشجوها در مورد <span className="bg-linear-to-r from-primary to-violet-400 bg-clip-text text-transparent">ErfaCode</span> چی می‌گن؟
          </h2>

          <p className="mt-6 text-lg text-gray-700">
            بیش از 50 دانشجو به ما اعتماد کردن. بعضی از نظراتشون رو بخون.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <TestimonialCard 
              key={testimonial.id} 
              testimonial={testimonial} 
            />
          ))}
        </div>
      </div>
    </section>
  );
}
