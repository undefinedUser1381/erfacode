export function FeatureCard({
  icon: Icon,
  title,
  description,
  color,
  delay,
}: {
  icon: any;
  title: string;
  description: string;
  color: string;
  delay: number;
}) {
  return (
    <div
      className="group relative rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm transition-all duration-500 hover:scale-[1.02] hover:border-primary/30 hover:bg-white/10 hover:shadow-2xl hover:shadow-primary/5"
    >
      <div className="absolute inset-0 rounded-2xl bg-linear-to-br from-primary/5 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

      <div
        className={`relative mb-5 inline-flex rounded-2xl bg-linear-to-br ${color} p-3 text-white shadow-lg`}
      >
        <Icon className="h-6 w-6" />
      </div>

      <h3 className="relative mb-3 text-xl font-bold text-black">{title}</h3>

      <p className="relative text-sm leading-relaxed text-black">
        {description}
      </p>

      <div
        className={`absolute bottom-0 left-1/2 h-0.5 w-0 -translate-x-1/2 bg-linear-to-r ${color} transition-all duration-500 group-hover:w-3/4`}
      />
    </div>
  );
}
