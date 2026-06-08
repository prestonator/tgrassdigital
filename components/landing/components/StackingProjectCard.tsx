import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { MagneticButton } from "./MagneticButton";

export type StackingProject = {
  id: string;
  title: string;
  category: string;
  description: string;
  metric: string;
  icon: LucideIcon;
  bg: string;
  text: string;
  accent: string;
};

export function StackingProjectCard({
  project,
  index,
  total: _total,
}: {
  project: StackingProject;
  index: number;
  total: number;
}) {
  const stickyTop = `calc(15vh + ${index * 40}px)`;

  return (
    <div
      className="sticky w-full mb-24 flex justify-center origin-top transition-all duration-500"
      style={{ top: stickyTop, zIndex: index }}
    >
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`w-full max-w-5xl ${project.bg} ${project.text} rounded-[2rem] shadow-2xl overflow-hidden border border-black/5 flex flex-col md:flex-row min-h-[400px]`}
      >
        {/* Info Side */}
        <div className="w-full md:w-1/2 p-10 md:p-14 flex flex-col justify-center">
          <div className="flex items-center gap-3 mb-6">
            <span className={`font-mono text-sm font-bold tracking-widest ${project.accent}`}>
              {project.id}
            </span>
            <span className={`h-px w-8 ${project.accent} bg-current opacity-50`}></span>
            <span className="text-sm font-semibold uppercase tracking-wider opacity-70">
              {project.category}
            </span>
          </div>
          <h3 className="text-4xl md:text-5xl font-serif mb-6 leading-tight">{project.title}</h3>
          <p className="text-lg opacity-80 mb-10 leading-relaxed max-w-md">{project.description}</p>

          <div className="mt-auto pt-8 border-t border-current/10 flex items-center justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider mb-1 opacity-50">Impact</p>
              <p className="text-xl font-bold">{project.metric}</p>
            </div>
            <MagneticButton
              className={`w-14 h-14 rounded-full flex items-center justify-center border-2 border-current hover:bg-current hover:text-${project.bg.replace("bg-", "")} transition-colors group`}
            >
              <ArrowRight size={24} className="group-hover:-rotate-45 transition-transform" />
            </MagneticButton>
          </div>
        </div>

        {/* Visual Side */}
        <div className="w-full md:w-1/2 relative bg-black/5 flex items-center justify-center p-10 min-h-[300px]">
          <motion.div
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="w-full max-w-sm bg-white rounded-xl shadow-xl overflow-hidden flex flex-col cursor-pointer"
          >
            <div className="h-10 bg-gray-100 flex items-center px-4 gap-2 border-b border-gray-200">
              <div className="w-3 h-3 rounded-full bg-red-400"></div>
              <div className="w-3 h-3 rounded-full bg-amber-400"></div>
              <div className="w-3 h-3 rounded-full bg-green-400"></div>
            </div>
            <div className="p-8 flex-grow flex flex-col items-center justify-center gap-6 bg-white min-h-[250px]">
              <div className={`p-6 rounded-full ${project.bg} ${project.accent}`}>
                <project.icon size={48} />
              </div>
              <div className="w-3/4 h-4 bg-gray-100 rounded-full"></div>
              <div className="w-1/2 h-4 bg-gray-100 rounded-full"></div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
