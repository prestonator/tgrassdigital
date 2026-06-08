import { Wrench, Scale, Church } from "lucide-react";
import { StackingProjectCard, type StackingProject } from "../components/StackingProjectCard";

const STACKING_PROJECTS: StackingProject[] = [
  {
    id: "01",
    title: "Red Dirt Plumbing Co.",
    category: "Home Services",
    description: "A no-nonsense site that turns 2 a.m. Google searches into booked calls.",
    metric: "3.4× more booked calls",
    icon: Wrench,
    bg: "bg-[#F9F8F6]",
    text: "text-[#1E3B2D]",
    accent: "text-[#C45A36]",
  },
  {
    id: "02",
    title: "Hartwell Family Law",
    category: "Professional Services",
    description: "Quiet authority, fast load, and an intake form that actually qualifies leads.",
    metric: "+58% qualified consults",
    icon: Scale,
    bg: "bg-[#1E3B2D]",
    text: "text-[#F4F1EA]",
    accent: "text-[#DCA744]",
  },
  {
    id: "03",
    title: "Cross Timbers Church",
    category: "Communities",
    description: "A warm online front door — sermons, events, and giving in one place.",
    metric: "1hr update turnaround",
    icon: Church,
    bg: "bg-[#DCA744]",
    text: "text-[#1E3B2D]",
    accent: "text-[#1E3B2D]",
  },
];

export function StackingWork() {
  return (
    <section id="work" className="pt-32 pb-48 px-6 bg-[#1E3B2D] text-[#F4F1EA]">
      <div className="max-w-7xl mx-auto">
        <div className="mb-24 text-center">
          <h2 className="text-5xl md:text-7xl font-serif font-bold mb-6 text-white">Recent Work</h2>
          <p className="text-xl text-white/70">Case studies of sites that actually convert.</p>
        </div>

        <div className="relative">
          {STACKING_PROJECTS.map((project, index) => (
            <StackingProjectCard
              key={project.id}
              project={project}
              index={index}
              total={STACKING_PROJECTS.length}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
