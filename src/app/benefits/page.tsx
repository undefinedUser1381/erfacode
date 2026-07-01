import Link from "next/link";
import {
  HiClock,
  HiUserGroup,
  HiLightBulb,
  HiChip,
  HiShieldCheck,
  HiSparkles,
} from "react-icons/hi";

export default function page() {
  return (
    <section className="mx-auto mt-20 max-w-7xl px-4 sm:px-6">
      <div className="rounded-3xl bg-linear-to-b from-white/95 to-white/90 p-6 sm:p-8 md:p-10 shadow-xl shadow-primary/5 backdrop-blur-sm border border-primary/10">
        
        <div className="mb-8 sm:mb-10 flex items-center gap-3">
          <div className="h-3 w-3 rounded-full bg-primary animate-pulse shrink-0" />
          <span className="text-xs sm:text-sm font-medium uppercase tracking-[0.25em] text-primary">
            مزایا
          </span>
        </div>

        <div className="mb-8 sm:mb-10 md:mb-12 text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black text-gray-900">
            با شرکت در این دوره{" "}
            <span className="bg-linear-to-r from-primary to-violet-400 bg-clip-text text-transparent">
              چیزایی که به دست میاری
            </span>
          </h2>
          <p className="mt-3 sm:mt-4 text-base sm:text-lg text-gray-600">
            یه سری مزیت‌های خوب که باعث می‌شه ارزشش رو داشته باشه
          </p>
        </div>

        <div className="mb-8 sm:mb-10 md:mb-12 rounded-2xl overflow-hidden border border-primary/20 shadow-xl shadow-primary/10 bg-black/5 aspect-video">
          <iframe
            src="https://www.aparat.com/video/video/embed/videohash/tjgy0td/vt/frame"
            allowFullScreen
            className="w-full h-full"
            title="ویدیوی مقدمه دوره"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
          <BenefitCard
            icon={HiLightBulb}
            title="یادگیری اصولی"
            description="از پایه و ریشه، همه چیز رو یاد می‌گیری. نه اینکه فقط حفظ کنی و بعد یادت بره."
            color="from-yellow-500 to-orange-400"
          />
          <BenefitCard
            icon={HiClock}
            title="دسترسی مادام‌العمر"
            description="یه بار ثبت‌نام کن و تا آخر عمر به همه محتواها دسترسی داشته باش."
            color="from-blue-500 to-cyan-400"
          />
          <BenefitCard
            icon={HiUserGroup}
            title="پشتیبانی ۲۴/۷"
            description="هر وقت سوالی داشتی، آماده ایم تا کمکت کنیم."
            color="from-green-500 to-emerald-400"
          />
          <BenefitCard
            icon={HiSparkles}
            title="پروژه‌های واقعی"
            description="چیزهایی که می‌سازی، مثل سکوی پرتاب برات عمل میکنن و نهایت آمادگی رو دارن برات."
            color="from-indigo-500 to-purple-400"
          />
        </div>

        <div className="mt-8 sm:mt-10 md:mt-12 text-center">
          <Link
            href={"/contact-me"}
            className="group relative inline-flex items-center justify-center w-full sm:w-auto overflow-hidden rounded-2xl bg-linear-to-r from-primary to-violet-500 px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-lg font-bold text-white transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-primary/40"
          >
            <span className="absolute inset-0 -translate-x-full bg-linear-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
            <span className="relative">همین حالا شروع کن 🚀</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

function BenefitCard({ icon: Icon, title, description, color }: any) {
  return (
    <div className="group rounded-2xl border border-primary/10 bg-white/80 p-5 sm:p-7 transition-all duration-300 hover:border-primary/30 hover:bg-white hover:shadow-xl hover:shadow-primary/5 hover:-translate-y-1">
      <div className="flex flex-col sm:flex-row items-start gap-4 sm:gap-5">
        <div
          className={`rounded-2xl bg-linear-to-br ${color} p-3 sm:p-3.5 text-white shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:rotate-3 shrink-0`}
        >
          <Icon className="h-6 w-6 sm:h-7 sm:w-7" />
        </div>
        <div>
          <h3 className="text-base sm:text-lg md:text-xl font-bold text-gray-900">
            {title}
          </h3>
          <p className="mt-1.5 sm:mt-2 text-sm sm:text-base text-gray-600 leading-relaxed">
            {description}
          </p>
        </div>
      </div>
    </div>
  );
}