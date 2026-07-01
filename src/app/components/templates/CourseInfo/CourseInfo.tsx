import React from 'react'
import Image from 'next/image'
import { HiCheckCircle } from 'react-icons/hi'
import Link from 'next/link'

export default function CourseInfo() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <div className="space-y-8">
          <div className="flex items-center gap-3">
            <div className="h-3 w-3 rounded-full bg-primary animate-pulse" />
            <span className="text-sm font-medium uppercase tracking-[0.25em] text-primary">
              درباره دوره
            </span>
          </div>

          <h2 className="text-4xl font-black text-gray-900 sm:text-5xl">
            دوره <span className="bg-linear-to-r from-primary to-violet-400 bg-clip-text text-transparent">وب از صفر</span>
          </h2>

          <p className="text-lg leading-9 text-gray-700">
            این دوره مخصوص کساییه که می‌خوان برنامه‌نویسی وب رو از پایه شروع کنن. 
            خیلی ساده و عمیق، HTML، CSS و JavaScript رو یاد می‌گیری تا بتونی 
            سایت‌های حرفه‌ای بسازی.
          </p>

          <div className="space-y-4">
            <FeatureItem text="آموزش HTML از صفر تا پروژه" />
            <FeatureItem text="CSS مدرن و Flexbox/Grid" />
            <FeatureItem text="آموزش جاوااسکریپت ریشه ای" />
            <FeatureItem text="پروژه‌های عملی و واقعی" />
            <FeatureItem text="مناسب برای افراد مبتدی" />
          </div>

          <div className="grid grid-cols-3 gap-4 rounded-2xl bg-white/70 p-6 border border-gray-200/50">
            <div className="text-center">
              <p className="text-2xl font-bold text-primary">۵۰+</p>
              <p className="text-sm text-gray-500">جلسه آموزشی</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-primary">۱۰</p>
              <p className="text-sm text-gray-500">پروژه عملی</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-primary">۱۰۰%</p>
              <p className="text-sm text-gray-500">ایجاد خلاقیت و رشد شما برای ادامه مسیر</p>
            </div>
          </div>

          <Link href={"/good-to-know"} className="rounded-2xl bg-linear-to-r from-primary to-violet-500 px-8 py-4 text-lg font-bold text-white transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-primary/40">
            مشاهده 
          </Link>
        </div>

        <div className="relative">
          <div className="relative rounded-3xl overflow-hidden border border-gray-200/50 shadow-2xl shadow-primary/10">
            <Image
              src="/images/htmlcssjs.png"
              alt="دوره وب از صفر"
              width={600}
              height={400}
              className="w-full h-auto object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

function FeatureItem({ text }: { text: string }) {
  return (
    <div className="flex items-center gap-3">
      <HiCheckCircle className="h-6 w-6 text-primary" />
      <span className="text-gray-700">{text}</span>
    </div>
  )
}