import React from 'react'
import Link from 'next/link'
import { 
  HiPhone, 
  HiMail, 
  HiLocationMarker,
  HiChat,
  HiGlobe,
  HiClock
} from 'react-icons/hi'
import { FaTelegram, FaWhatsapp, FaInstagram, FaGithub } from 'react-icons/fa'

export default function page() {
  return (
    <section className="mx-auto mt-20 max-w-7xl px-6">
      <div className="rounded-3xl bg-linear-to-b from-white/95 to-white/90 p-10 shadow-xl shadow-primary/5 backdrop-blur-sm border border-primary/10">
        
        <div className="mb-10 flex items-center gap-3">
          <div className="h-3 w-3 rounded-full bg-primary animate-pulse" />
          <span className="text-sm font-medium uppercase tracking-[0.25em] text-primary">
            ارتباط با من
          </span>
        </div>

        <div className="grid items-start gap-12 lg:grid-cols-1">
          <div className="space-y-8">
            <h2 className="text-2xl lg:text-4xl font-black text-gray-900 sm:text-5xl">
              خوشحال می‌شم با من{' '}
              <span className="bg-linear-to-r from-primary to-violet-400 bg-clip-text text-transparent">
                در ارتباط باشی
              </span>
            </h2>

            <p className="text-md lg:text-lg leading-9 text-gray-700">
              اگر سوالی داری، یا نیاز به مشاوره داری، یا هر چیز دیگه‌ای، 
              خیالت راحت باش. من همیشه در دسترس هستم تا کمکت کنم.
              برای تهیه دوره یا مشاوره بهم پیام بده
            </p>

            <div className="space-y-4">
              <ContactItem 
                icon={FaWhatsapp}
                label="واتساپ"
                value="۰۹۲۳۳۲۴۶۴۹۱"
                link="https://wa.me/989233246491"
                color="from-green-500 to-green-400"
              />
              <ContactItem 
                icon={FaTelegram}
                label="تلگرام"
                value="@Err123e"
                link="https://t.me/Err123e"
                color="from-blue-500 to-blue-400"
              />
              <ContactItem 
                icon={HiPhone}
                label="تلفن"
                value="۰۹۲۳۳۲۴۶۴۹۱"
                link="tel:09233246491"
                color="from-purple-500 to-pink-400"
              />
            </div>

            <div className="pt-4">
              <p className="mb-4 text-sm font-medium text-gray-700">شبکه‌های اجتماعی:</p>
              <div className="flex gap-4">
                <SocialIcon href="https://t.me/Err123e" icon={FaTelegram} label="تلگرام" />
                <SocialIcon href="https://wa.me/989233246491" icon={FaWhatsapp} label="واتساپ" />
                <SocialIcon href="https://github.com/undefinedUser1381" icon={FaGithub} label="گیت‌هاب" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function ContactItem({ icon: Icon, label, value, link, color }: any) {
  return (
    <Link
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex items-center gap-4 rounded-2xl border border-gray-200/50 bg-white/80 p-4 transition-all duration-300 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 hover:-translate-y-1"
    >
      <div className={`rounded-xl bg-linear-to-br ${color} p-3 text-white shadow-lg transition-all duration-300 group-hover:scale-110`}>
        <Icon className="h-6 w-6" />
      </div>
      <div>
        <p className="text-sm text-gray-500">{label}</p>
        <p className="font-semibold text-gray-900">{value}</p>
      </div>
    </Link>
  )
}

function SocialIcon({ href, icon: Icon, label }: any) {
  return (
    <Link
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="rounded-full bg-white/80 p-3 text-gray-600 transition-all duration-300 hover:bg-primary hover:text-white hover:scale-110 hover:shadow-lg hover:shadow-primary/30"
    >
      <Icon className="h-5 w-5" />
    </Link>
  )
}