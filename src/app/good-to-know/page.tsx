import Link from "next/link";

export default function page() {
  return (
    <section className="mx-auto mt-20 max-w-7xl px-4 sm:px-6">
      <div className="rounded-3xl bg-linear-to-b from-white/95 to-white/90 p-6 sm:p-8 md:p-10 shadow-xl shadow-primary/5 backdrop-blur-sm border border-primary/10">
        
        <div className="mb-8 sm:mb-10 flex items-center gap-3">
          <div className="h-3 w-3 rounded-full bg-primary animate-pulse shrink-0" />
          <span className="text-xs sm:text-sm font-medium uppercase tracking-[0.25em] text-primary">
            چرا این دوره؟
          </span>
        </div>

        <h2 className="max-w-3xl text-2xl sm:text-3xl md:text-4xl font-black leading-tight text-gray-900 lg:text-5xl">
          فقط آموزش کدنویسی نیست...
          <br />
          <span className="bg-linear-to-r from-primary to-violet-400 bg-clip-text text-transparent">
            کار روی اصل قضیه یعنی قوت خلاقیته
          </span>
        </h2>

        <p className="mt-4 sm:mt-6 max-w-3xl text-base sm:text-lg leading-7 sm:leading-9 text-gray-700">
          این دوره بهت کمک می‌کنه که نه تنها مبانی وب و برنامه‌نویسی رو درک کنی،
          بلکه می‌تونی خلاقیتت رو هم پرورش بدی و چیزهایی خلق کنی که بهش افتخار
          کنی. اگر دوست داری ایده‌هات رو به واقعیت تبدیل کنی، این دقیقاً همون
          جاییه که باید شروع کنی.
        </p>

        <div className="mt-8 sm:mt-10 md:mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          <TechCard
            emoji="🏗️"
            title="HTML"
            color="from-orange-500 to-orange-400"
            topics={[
              "ساختار صفحات وب",
              "تگ‌های کاربردی",
              "فرم‌ها و ورودی‌ها",
              "سئو و دسترسی‌پذیری"
            ]}
          />
          <TechCard
            emoji="🎨"
            title="CSS"
            color="from-blue-500 to-blue-400"
            topics={[
              "استایل‌دهی حرفه‌ای",
              "Flexbox و Grid",
              "تریک ها و ترفند",
              "طراحی واکنش‌گرا"
            ]}
          />
          <TechCard
            emoji="⚡"
            title="JavaScript"
            color="from-yellow-500 to-yellow-400"
            topics={[
              "توابع و رویدادها",
              "دستکاری DOM",
              "کار با BOM",
              "پروژه‌های عملی"
            ]}
          />
        </div>

        <div className="mt-8 sm:mt-10 md:mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          <FeatureCard
            emoji="🧠"
            title="یادگیری عمیق"
            description="هر چیزی رو از پایه و ریشه‌ای یاد می‌گیری. نه اینکه فقط حفظ کنی و بعد یادت بره."
            iconColor="from-blue-500 to-cyan-400"
          />
          <FeatureCard
            emoji="💻"
            title="پروژه محور"
            description="پروژه های باحال و متناسب و الگوریتمیک"
            iconColor="from-purple-500 to-pink-400"
          />
          <FeatureCard
            emoji="🎯"
            title="بنیه قوی"
            description="هدف اینه که با یه پایه محکم، برای هر چیز دیگه‌ای توی وب آماده باشی."
            iconColor="from-orange-500 to-red-400"
          />
          <FeatureCard
            emoji="❤️"
            title="لحن صمیمانه و دوستانه"
            description="خیلی با لحن دوستانه و صمیمانه پیش میبریم مدتی که باهم هستیم رو"
            iconColor="from-green-500 to-green-400"
          />
        </div>

        <div className="mt-8 sm:mt-10 md:mt-12 text-center">
          <Link
            href={"/contact-me"}
            className="group relative inline-flex items-center justify-center w-full sm:w-auto overflow-hidden rounded-2xl bg-linear-to-r from-primary to-violet-500 px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-lg font-bold text-white transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-primary/40"
          >
            <span className="absolute inset-0 -translate-x-full bg-linear-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
            <span className="relative">همین حالا شروع کن</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

function TechCard({ emoji, title, color, topics }: any) {
  return (
    <div className="group rounded-2xl border border-primary/10 bg-white/80 p-5 sm:p-7 transition-all duration-300 hover:border-primary/30 hover:bg-white hover:shadow-xl hover:shadow-primary/5 hover:-translate-y-1">
      <div
        className={`mb-4 sm:mb-5 inline-flex rounded-2xl bg-linear-to-br ${color} p-3 sm:p-4 text-2xl sm:text-3xl shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:rotate-3`}
      >
        {emoji}
      </div>

      <h3 className="text-xl sm:text-2xl font-bold text-gray-900">{title}</h3>

      <ul className="mt-3 sm:mt-4 space-y-1.5 sm:space-y-2">
        {topics.map((topic: string, index: number) => (
          <li key={index} className="flex items-start gap-2 text-xs sm:text-sm text-gray-600">
            <span className="h-1.5 w-1.5 rounded-full bg-primary mt-1.5 sm:mt-2 shrink-0" />
            <span className="leading-relaxed">{topic}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function FeatureCard({ emoji, title, description, iconColor }: any) {
  return (
    <div className="group rounded-2xl border border-primary/10 bg-white/80 p-5 sm:p-7 transition-all duration-300 hover:border-primary/30 hover:bg-white hover:shadow-xl hover:shadow-primary/5 hover:-translate-y-1">
      <div
        className={`mb-4 sm:mb-5 inline-flex rounded-2xl bg-linear-to-br ${iconColor} p-3 sm:p-4 text-2xl sm:text-3xl shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:rotate-3`}
      >
        {emoji}
      </div>

      <h3 className="text-lg sm:text-xl font-bold text-gray-900">{title}</h3>

      <p className="mt-2 sm:mt-3 text-sm sm:text-base leading-7 sm:leading-8 text-gray-600">
        {description}
      </p>
    </div>
  );
}