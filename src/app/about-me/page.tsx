import Image from "next/image";
import {
  HiCode,
  HiDesktopComputer,
  HiGlobe,
  HiUserGroup,
  HiLightBulb,
} from "react-icons/hi";

export default function page() {
  return (
    <section className="mx-auto mt-20 max-w-7xl px-4 sm:px-6">
      <div className="rounded-3xl bg-linear-to-b from-white/95 to-white/90 p-6 sm:p-8 md:p-10 shadow-xl shadow-primary/5 backdrop-blur-sm border border-primary/10">
        
        <div className="mb-8 sm:mb-10 flex items-center gap-3">
          <div className="h-3 w-3 rounded-full bg-primary animate-pulse shrink-0" />
          <span className="text-xs sm:text-sm font-medium uppercase tracking-[0.25em] text-primary">
            درباره من
          </span>
        </div>

        <div className="grid items-center gap-10 lg:gap-12 lg:grid-cols-2">
          <div className="space-y-5 sm:space-y-6 order-2 lg:order-1">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-gray-900 lg:text-5xl">
              سلام! من{" "}
              <span className="bg-linear-to-r from-primary to-violet-400 bg-clip-text text-transparent">
                عرفان
              </span>{" "}
              هستم
            </h2>

            <p className="text-base sm:text-lg leading-7 sm:leading-9 text-gray-700">
              من عرفانم، یه برنامه‌نویس و توسعه‌دهنده وب که عاشق کدنویسی و خلق
              کردن چیزای جدیدم و میخام این حس جذاب رو به توهم منتقل کنم. چندین 
              ساله که توی حوزه طراحی و پیاده‌سازی انواع پروژه‌های وب فعالیت 
              می‌کنم و با تکنولوژی‌های مختلفی کار کردم. از همون روز اولی که کد 
              نوشتن رو شروع کردم، به این نتیجه رسیدم که بهترین راه برای یادگیری، 
              ساختن پروژه‌های واقعیه. به همین خاطر تصمیم گرفتم تمام تجربه و 
              دانشی که در این سال‌ها به دست آوردم رو به زبانی ساده و قابل فهم 
              بهت منتقل کنم تا تو هم بتونی مثل من عاشق کدنویسی بشی و پروژه‌های 
              باحال بسازی.
            </p>

            <p className="text-base sm:text-lg leading-7 sm:leading-9 text-gray-700">
              هدف من اینه که دانش و تجربم رو به زبانی ساده و قابل فهم بهت منتقل
              کنم تا تو هم بتونی مثل من عاشق کدنویسی بشی و پروژه‌های باحال
              بسازی.
            </p>

            <div className="grid grid-cols-1 xs:grid-cols-2 gap-3 sm:gap-4">
              <SkillItem icon={HiCode} label="HTML & CSS" />
              <SkillItem icon={HiCode} label="JavaScript" />
              <SkillItem icon={HiCode} label="React & Next.js" />
              <SkillItem icon={HiDesktopComputer} label="Tailwind CSS" />
              <SkillItem icon={HiUserGroup} label="Team Leadership" />
              <SkillItem icon={HiGlobe} label="Responsive Design" />
            </div>

            <div className="grid grid-cols-3 gap-3 sm:gap-4 rounded-2xl bg-white/70 p-4 sm:p-6 border border-gray-200/50">
              <div className="text-center">
                <p className="text-xl sm:text-2xl font-bold text-primary">۵+</p>
                <p className="text-xs sm:text-sm text-gray-500">سال تجربه</p>
              </div>
              <div className="text-center">
                <p className="text-xl sm:text-2xl font-bold text-primary">۲۰+</p>
                <p className="text-xs sm:text-sm text-gray-500">پروژه موفق</p>
              </div>
              <div className="text-center">
                <p className="text-xl sm:text-2xl font-bold text-primary">۱۰+</p>
                <p className="text-xs sm:text-sm text-gray-500">دانشجو</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 sm:mt-12 rounded-2xl border border-primary/10 bg-white/80 p-6 sm:p-8 text-center">
          <HiLightBulb className="mx-auto mb-3 sm:mb-4 h-10 w-10 sm:h-12 sm:w-12 text-primary" />
          <p className="text-lg sm:text-xl font-medium text-gray-700">
            "من به این اعتقاد دارم که بهترین راه برای یادگیری، ساختن چیزهای
            واقعیه. پس بیا با هم بسازیم."
          </p>
        </div>
      </div>
    </section>
  );
}

function SkillItem({ icon: Icon, label }: any) {
  return (
    <div className="flex items-center gap-2 rounded-xl bg-white/80 p-2.5 sm:p-3 border border-gray-200/50 transition-all duration-300 hover:border-primary/30 hover:shadow-md">
      <Icon className="h-4 w-4 sm:h-5 sm:w-5 text-primary shrink-0" />
      <span className="text-xs sm:text-sm font-medium text-gray-700 truncate">{label}</span>
    </div>
  );
}