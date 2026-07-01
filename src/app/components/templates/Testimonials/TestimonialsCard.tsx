
export function TestimonialCard({
  testimonial,
  colorClass,
  initials,
}: any) {
  return (
    <div className="group relative rounded-2xl border border-gray-200/50 bg-white/70 p-6 backdrop-blur-sm transition-all duration-500 hover:scale-[1.02] hover:border-primary/30 hover:bg-white/90 hover:shadow-2xl hover:shadow-primary/10">
      <div className="flex items-start gap-4">
        <div
          className={`flex h-14 w-14 shrink-0 items-center bg-primary/50 justify-center rounded-full bg-linear-to-br ${colorClass} text-xl font-bold text-white shadow-lg`}
        >
          {initials}
        </div>

        <div className="flex-1 min-w-0">
          <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <span className="text-xs truncate">{testimonial.company}</span>
          </div>
        </div>
      </div>
      <p className="relative mt-4 text-sm leading-relaxed text-gray-700 line-clamp-4">
        "{testimonial.text}"
      </p>

      <div className="absolute bottom-0 left-1/2 h-0.5 w-0 -translate-x-1/2 bg-linear-to-r from-primary to-violet-400 transition-all duration-500 group-hover:w-3/4" />
    </div>
  );
}
