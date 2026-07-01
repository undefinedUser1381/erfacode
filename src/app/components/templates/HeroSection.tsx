import Image from "next/image"; 
import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="relative container overflow-hidden min-h-screen flex items-center">
      <div className="absolute left-1/4 top-20 h-96 w-96 rounded-full bg-primary/20 blur-[150px]" />
      <div className="absolute right-1/4 bottom-20 h-80 w-80 rounded-full bg-primary/10 blur-[120px]" />
      
      <div className="absolute left-10 top-40 h-4 w-4 rounded-full bg-primary/30 blur-sm" />
      <div className="absolute right-20 bottom-40 h-6 w-6 rounded-full bg-primary/20 blur-md" />
      <div className="absolute left-1/2 top-1/4 h-2 w-2 rounded-full bg-primary/40 blur-[2px]" />

      <div className="mx-auto flex max-w-7xl flex-col-reverse items-center gap-12 px-6 lg:flex-row lg:gap-20">
        <div className="flex-1 text-center lg:text-right">
          <h1 className="text-5xl font-black leading-28 sm:text-6xl lg:text-7xl">
            وب از صفر
            <span className="block text-primary">یاد بگیر و بساز</span>
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-9 text-zinc-400 lg:mx-0 lg:ml-auto">
            HTML، CSS و JavaScript را فقط حفظ نکن... یاد بگیر وب چگونه کار می‌کند
            و پروژه‌های واقعی بساز.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4 lg:justify-start">
            <Link href={"/contact-me"} className="rounded-2xl cursor-pointer bg-primary px-8 py-4 font-bold text-white transition-all duration-300 hover:scale-105 hover:bg-[#7c3aed]">
              شروع یادگیری
            </Link>

            <Link href={"/benefits"} className="rounded-2xl border cursor-pointer border-zinc-700 px-8 py-4 font-bold text-black transition-all duration-300 hover:border-[#8b5cf6] hover:text-white hover:bg-[#8b5cf6]/10">
              مشاهده مقدمه دوره
            </Link>
          </div>

          <div className="mt-12 flex flex-wrap justify-center gap-8 lg:justify-start">
            <div>
              <p className="text-2xl font-bold">۵۰+</p>
              <p className="text-sm text-zinc-500">جلسه آموزشی</p>
            </div>
            <div>
              <p className="text-2xl font-bold">10</p>
              <p className="text-sm text-zinc-500">پروژه عملی</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-primary">رایگان</p>
              <p className="text-sm text-zinc-500">دسترسی مادام‌العمر</p>
            </div>
          </div>
        </div>

        <div className="flex-1 flex justify-center lg:justify-end pt-30">
          <div className="relative">
            <div className="absolute -inset-4 rounded-3xl bg-primary/20 blur-2xl" />
            
            <div className="relative rounded-2xl overflow-hidden border border-primary/20 shadow-2xl shadow-primary/10">
              <Image
                src="/images/hero.png"
                alt="Web Development Hero"
                width={600}
                height={500}
                className="object-cover w-full h-auto"
                loading="eager"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}