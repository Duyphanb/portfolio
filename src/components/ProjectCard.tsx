import { useRef } from 'react';
import { motion, useMotionTemplate, useMotionValue } from 'framer-motion';
import { ExternalLink, Layers, Sparkles } from 'lucide-react';

interface Project {
  id: string;
  title: string;
  subtitle: string;
  role: string;
  techStack: string[];
  github: string;
  businessGoal?: string;
  challenges?: string;
  subject?: string;
  cover?: string;
}

interface ProjectCardProps {
  project: Project;
  isFeatured?: boolean;
  onOpenDetails: () => void;
}

export default function ProjectCard({ project, isFeatured = false, onOpenDetails }: ProjectCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const handleMouseMove = (event: React.MouseEvent) => {
    if (!cardRef.current) return;
    const { left, top } = cardRef.current.getBoundingClientRect();
    mouseX.set(event.clientX - left);
    mouseY.set(event.clientY - top);
  };

  return (
    <motion.article
      ref={cardRef}
      onMouseMove={handleMouseMove}
      className={`group relative bg-[#131315]/80 backdrop-blur-md rounded-sm p-5 sm:p-6 lg:p-8 xl:p-10 flex flex-col justify-between transition-all duration-500 border text-left ${
        isFeatured
          ? 'border-primary/20 hover:border-primary/40 hover:-translate-y-1'
          : 'border-white/[0.04] hover:border-primary/25 hover:-translate-y-1'
      }`}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
    >
      <motion.div
        className="absolute -inset-px pointer-events-none rounded-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-0"
        style={{
          background: useMotionTemplate`
            radial-gradient(
              400px circle at ${mouseX}px ${mouseY}px,
              rgba(197, 168, 128, 0.03),
              transparent 80%
            )
          `,
        }}
      />

      <div className="z-10 relative flex flex-col gap-5 flex-1">
        <div className="flex flex-col lg:grid lg:grid-cols-12 lg:gap-10 xl:gap-14 gap-6 items-start">
          {project.cover ? (
            <div className="w-full lg:col-span-7 rounded-sm overflow-hidden border relative border-white/[0.06] bg-transparent">
              <img
                src={project.cover}
                alt={`${project.title} architecture illustration`}
                loading="lazy"
                className="block w-full h-auto opacity-100"
              />
              <div className="absolute top-3 right-3 z-20 bg-[#131315]/95 border border-primary/20 rounded-sm px-2 py-0.5 text-primary flex items-center gap-1.5 text-[8px] font-bold font-sora uppercase tracking-wider">
                <Sparkles size={10} className="fill-primary text-primary" />
                <span>{isFeatured ? 'FLAGSHIP' : 'PLATFORM'}</span>
              </div>
            </div>
          ) : null}

          <div className="lg:col-span-5 flex flex-col justify-start lg:pt-1">
            <div className="flex flex-wrap items-center gap-1.5 mb-3">
              <span className="text-[9px] px-2 py-0.5 rounded-sm font-bold font-mono border bg-primary/5 border-primary/20 text-primary tracking-wider uppercase">
                {project.role}
              </span>
              {project.subject ? (
                <span className="text-[8px] px-2 py-0.5 rounded-sm font-bold font-mono tracking-widest border bg-white/5 border-white/10 text-gray-400">
                  {project.subject}
                </span>
              ) : null}
            </div>

            <h3 className="text-lg md:text-xl font-bold font-sora text-white mb-2 group-hover:text-primary transition-colors">
              {project.title}
            </h3>
            <p className="text-[11px] md:text-xs text-[#A0A0A5] font-sans leading-relaxed mb-4">
              {project.subtitle}
            </p>

            <div className="flex flex-col gap-4 border-t border-white/[0.04] pt-5 mt-2 font-sans text-xs">
              {project.businessGoal ? (
                <div className="flex flex-col gap-1">
                  <span className="text-[9px] font-bold font-sora tracking-widest text-primary uppercase">Engineering Goal</span>
                  <p className="text-[#A0A0A5] leading-relaxed text-xs">{project.businessGoal}</p>
                </div>
              ) : null}
              {project.challenges ? (
                <div className="flex flex-col gap-1">
                  <span className="text-[9px] font-bold font-sora tracking-widest text-secondary uppercase">Core Challenge</span>
                  <p className="text-[#A0A0A5] leading-relaxed text-xs">{project.challenges}</p>
                </div>
              ) : null}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-1 mt-auto pt-2 border-t border-white/[0.04]">
          {project.techStack.slice(0, 10).map((tech) => (
            <span key={tech} className="text-[9px] bg-[#0B0B0C] border border-white/[0.04] rounded-sm px-2 py-0.5 text-gray-300 font-mono">
              {tech}
            </span>
          ))}
          {project.techStack.length > 10 ? (
            <span className="text-[9px] bg-[#0B0B0C] border border-white/[0.04] rounded-sm px-1.5 py-0.5 text-gray-500 font-mono">
              +{project.techStack.length - 10}
            </span>
          ) : null}
        </div>
      </div>

      <div className="z-10 relative flex flex-col gap-2 mt-6 pt-4 border-t border-white/[0.04]">
        <button
          onClick={onOpenDetails}
          className={`w-full py-2.5 font-sora font-semibold text-[10px] tracking-widest uppercase rounded-sm flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
            isFeatured ? 'bg-primary border border-primary text-black btn-editorial' : 'bg-transparent text-white btn-editorial-outline'
          }`}
        >
          <Layers size={12} />
          View Architecture Details
        </button>
        <a
          href={project.github}
          target="_blank"
          rel="noreferrer"
          className="py-2 bg-[#0B0B0C] hover:bg-[#131315] border border-white/[0.04] text-gray-400 hover:text-white font-sora font-semibold text-[9px] tracking-wider uppercase rounded-sm flex items-center justify-center gap-1.5 transition-colors"
        >
          <ExternalLink size={10} />
          GitHub Repository
        </a>
      </div>
    </motion.article>
  );
}
