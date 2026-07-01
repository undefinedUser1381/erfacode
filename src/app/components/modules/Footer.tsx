import React from 'react'
import Link from 'next/link'
import { 
  FaGithub, 
  FaLinkedin, 
  FaTwitter, 
  FaYoutube,
  FaTelegram,
  FaInstagram,
  FaWhatsapp,
  FaPhone
} from 'react-icons/fa'
import { FiSend, FiMapPin, FiPhone, FiMail } from 'react-icons/fi'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="relative overflow-hidden border-t border-gray-200/50 bg-white/70 backdrop-blur-xl">
      <div className="absolute left-1/4 bottom-0 h-64 w-64 rounded-full bg-primary/5 blur-[100px]" />
      <div className="absolute right-1/4 top-0 h-48 w-48 rounded-full bg-violet-500/5 blur-[80px]" />

      <div className="relative mx-auto max-w-7xl px-6 pt-16 pb-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <Link href="/" className="inline-block text-2xl font-black">
              <span className="bg-linear-to-r from-primary to-violet-400 bg-clip-text text-transparent">
                Erfa
              </span>
              <span className="text-gray-800">Code</span>
            </Link>
            
            <p className="text-sm leading-relaxed text-gray-600 max-w-xs">
              دوره آموزش برنامه‌نویسی وب از صفر تا صد. 
              با پروژه‌های عملی و تدریس حرفه‌ای، مسیر یادگیری رو برایت آسان کردیم.
            </p>
            
            <div className="flex gap-3 pt-2">
              <SocialIcon href="https://github.com/undefinedUser1381" icon={FaGithub} label="گیت‌هاب" />
              <SocialIcon href="https://www.linkedin.com/in/erfan-ghezi-23bb8b364/" icon={FaLinkedin} label="لینکدین" />
              <SocialIcon href="https://t.me/@Err123e" icon={FaTelegram} label="تلگرام" />
              <SocialIcon href="https://wa.me/989233246491" icon={FaWhatsapp} label="واتساپ" />
              <SocialIcon href="tel:+989233246491" icon={FaPhone} label="تلفن" />
            </div>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-bold uppercase tracking-wider text-gray-800">
              دسترسی سریع
            </h4>
            <ul className="space-y-3">
              <FooterLink href="/benefits">مزایای دوره</FooterLink>
              <FooterLink href="/good-to-know">فلسفه دوره</FooterLink>
              <FooterLink href="/about-me">من کیم</FooterLink>
              <FooterLink href="/contact-me">ارتباط با من</FooterLink>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-bold uppercase tracking-wider text-gray-800">
              پشتیبانی
            </h4>
            <ul className="space-y-3">
              <FooterLink href="/faq">سوالات متداول</FooterLink>
              <FooterLink href="/contact-me">تماس با پشتیبانی</FooterLink>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-bold uppercase tracking-wider text-gray-800">
              ارتباط با من
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-sm text-gray-600">
                <FiPhone className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                <span>0923-324-6491</span>
              </li>
              <li className="flex items-start gap-3 text-sm text-gray-600">
                <FiMail className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                <span>errfan8113@gmail.com</span>
              </li>
              <li className="flex items-start gap-3 text-sm text-gray-600">
                <FiSend className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                <span>پاسخگویی ۲۴ ساعته</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  )
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <Link
        href={href}
        className="text-sm text-gray-600 transition duration-300 hover:text-primary hover:translate-x-1 inline-block"
      >
        {children}
      </Link>
    </li>
  )
}

function SocialIcon({ href, icon: Icon, label }: { href: string; icon: any; label: string }) {
  return (
    <Link
      href={href}
      aria-label={label}
      className="rounded-full bg-gray-100/80 p-2.5 text-gray-600 transition-all duration-300 hover:bg-primary hover:text-white hover:scale-110 hover:shadow-lg hover:shadow-primary/30"
    >
      <Icon className="h-4 w-4" />
    </Link>
  )
}