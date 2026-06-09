import { Home, Briefcase, ArrowRight, Users } from "lucide-react";
import { Card } from "@/components/ui/card";

const cards = [
  {
    icon: <Home size={24} />,
    title: "Home Services",
    desc: "Plumbers, HVAC, electricians, roofers, and contractors who need the phone to ring.",
    delay: "delay-200",
  },
  {
    icon: <Briefcase size={24} />,
    title: "Professional Services",
    desc: "Law firms, accountants, consultants, and clinics that need to look the part online.",
    delay: "delay-300",
  },
  {
    icon: <Users size={24} />,
    title: "Communities",
    desc: "Churches, non-profits, and local organizations who need a simple, dependable home online.",
    delay: "delay-400",
  },
];

export function Audience() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16 animate-fade-in-up">
          <span className="text-orange-500 font-bold tracking-widest uppercase text-sm mb-4 block">
            Who We Serve
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight max-w-2xl mx-auto">
            Proudly partnering with local businesses.
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {cards.map((card, idx) => (
            <div
              key={idx}
              className={`group relative bg-white rounded-2xl p-8 border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-2 animate-fade-in-up ${card.delay} overflow-hidden`}
            >
              {/* Animated bottom border on hover */}
              <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-blue-900 to-blue-700 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />

              <div className="w-12 h-12 rounded-xl bg-blue-900 text-white flex items-center justify-center mb-6 shadow-md transition-transform duration-500 group-hover:rotate-6">
                {card.icon}
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">
                {card.title}
              </h3>
              <p className="text-slate-600 leading-relaxed mb-6">{card.desc}</p>

              <div className="flex items-center text-blue-900 font-semibold text-sm opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
                Learn more <ArrowRight size={16} className="ml-2" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
