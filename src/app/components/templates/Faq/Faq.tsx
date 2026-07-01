"use client"

import Link from "next/link";
import { useState } from "react";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";
import { FiHelpCircle } from "react-icons/fi";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: "آیا برای شرکت در دوره نیاز به دانش قبلی دارم؟",
      answer: "خیر! این دوره از صفر تا صد طراحی شده و کاملاً مبتدی‌پسند است. فقط کافی است علاقه به یادگیری داشته باشید. همه چیز از پایه و با ساده‌ترین روش ممکن آموزش داده می‌شود."
    },
    {
      question: "مدت زمان دوره چقدر است؟",
      answer: "دوره شامل 30+ جلسه آموزشی است که هر جلسه بین 10 تا 15 دقیقه طول می‌کشد. بسته به سرعت یادگیری شما، می‌توانید دوره را در 1 تا 2 ماه به اتمام برسانید."
    },
    {
      question: "چطور می‌توانم سوالاتم را بپرسم؟",
      answer: "شما به گروه پشتیبانی اختصاصی در تلگرام دسترسی دارید و میتوانید بصورت شبانه روزی از مشاوره و پشتیبانی بهره مند باشید"
    },
    {
      question: "چه تکنولوژی‌هایی در این دوره آموزش داده می‌شود؟",
      answer: "HTML، CSS، JavaScript. همچنین با اصول طراحی وب و بهینه‌سازی سایت آشنا می‌شوید. اصولی ترین مباحث هستند که شما رو آماده برای ورود به مراحل خفن تر میکنن"
    }
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="relative overflow-hidden py-24">
      <div className="absolute left-1/4 top-40 h-96 w-96 rounded-full bg-primary/5 blur-[150px]" />
      <div className="absolute bottom-20 right-1/4 h-80 w-80 rounded-full bg-violet-500/5 blur-[120px]" />

      <div className="mx-auto max-w-4xl px-6">
        <div className="mx-auto max-w-3xl text-center">

          <h2 className="text-4xl font-black text-gray-900 sm:text-5xl">
            پاسخ به{' '}
            <span className="bg-linear-to-r from-primary to-violet-400 bg-clip-text text-transparent">
              سوالات شما
            </span>
          </h2>

          <p className="mt-6 text-lg text-gray-700">
            سوالات رایجی که اکثر دانشجوها می‌پرسن رو اینجا جمع کردیم. اگر سوال دیگه‌ای داری، با ما تماس بگیر.
          </p>
        </div>

        <div className="mt-12 space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="group rounded-2xl border border-gray-200/50 bg-white/70 backdrop-blur-sm transition-all duration-300 hover:border-primary/30 hover:bg-white/90 hover:shadow-lg hover:shadow-primary/5"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="flex w-full items-center justify-between gap-4 px-6 py-5 text-right"
              >
                <div className="flex items-start gap-4">
                  <FiHelpCircle className="mt-1 h-5 w-5 shrink-0 text-primary" />
                  <span className="text-base font-semibold text-gray-900">
                    {faq.question}
                  </span>
                </div>
                <span className="shrink-0 text-primary transition-transform duration-300">
                  {openIndex === index ? (
                    <FaChevronUp className="h-5 w-5" />
                  ) : (
                    <FaChevronDown className="h-5 w-5" />
                  )}
                </span>
              </button>

              <div
                className={`overflow-hidden transition-all duration-500 ease-in-out ${
                  openIndex === index ? "max-h-96" : "max-h-0"
                }`}
              >
                <div className="px-6 pb-6 pt-0 text-right">
                  <div className="border-t border-gray-200/30 pt-4 text-sm leading-relaxed text-gray-600">
                    {faq.answer}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-gray-600">
            هنوز سوالی داری؟{' '}
            <Link href="/contact-me" className="font-semibold text-primary transition hover:text-violet-500 hover:underline">
              بهم توی فضای مجازی پیام بده
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}