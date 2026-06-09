import { Wrench, Zap, PhoneCall } from "lucide-react";

const features = [
  {
    icon: <Wrench className="w-7 h-7" />,
    title: "Done-For-You Delivery",
    desc: "Hosting, domains, updates, and the headaches? Handled. We manage the tech stack so you don't have to.",
  },
  {
    icon: <Zap className="w-7 h-7" />,
    title: "Built for Real Results",
    desc: "We don't just build digital brochures. Every page is optimized for speed, SEO, and generating high-quality leads.",
  },
  {
    icon: <PhoneCall className="w-7 h-7" />,
    title: "Local & Accessible",
    desc: "No support tickets into the void. We are local Oklahomans providing direct, immediate support when you need it.",
  },
];

export function WhyUs() {
  return (
    <section className="px-6 py-24 bg-slate-50 text-slate-800 overflow-hidden relative">
      {/* Background warm orb */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-3/4 bg-gradient-to-b from-orange-200/40 to-transparent blur-[100px] rounded-full pointer-events-none"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <span className="text-orange-600 font-bold tracking-wider uppercase text-sm mb-4 block">
            The Smarter Way
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold mb-6 text-slate-900 tracking-tight">
            Stop fighting with your website.
          </h2>
          <p className="text-lg text-slate-600">
            Get a custom-built, lead-generating machine without the agency price
            tag or the DIY frustration.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          {features.map((feat, idx) => (
            <div
              key={idx}
              // Stagger the middle column down slightly for a dynamic look
              className={`relative group bg-white rounded-2xl p-8 border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 hover:border-orange-200 transition-all duration-500 ease-out ${idx === 1 ? "md:mt-12" : ""}`}
            >
              {/* Top border highlight on hover */}
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-orange-400 to-amber-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-t-2xl"></div>

              <div className="w-14 h-14 bg-orange-50 text-orange-500 rounded-xl flex items-center justify-center mb-6 border border-orange-100 group-hover:bg-orange-500 group-hover:text-white transition-colors duration-500 shadow-sm">
                {feat.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-orange-600 transition-colors duration-300">
                {feat.title}
              </h3>
              <p className="text-slate-600 leading-relaxed text-sm">
                {feat.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
