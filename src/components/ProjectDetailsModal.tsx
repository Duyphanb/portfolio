import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ExternalLink, GitBranch, Server, ShieldCheck, X } from 'lucide-react';

interface Project {
  id: string;
  title: string;
  subtitle: string;
  role: string;
  businessGoal: string;
  challenges: string;
  learnings: string;
  techStack: string[];
  github: string;
  demo: string;
  gallery: { type: string; image?: string; title: string; description: string }[];
  subject?: string;
}

interface ProjectDetailsModalProps {
  project: Project;
  onClose: () => void;
}

type FlowDefinition = {
  label: string;
  nodes: string[];
  note: string;
};

const projectFlows: Record<string, Record<string, FlowDefinition>> = {
  fcms: {
    architecture: {
      label: 'BACKEND REQUEST FLOW',
      nodes: ['React Client', 'Spring REST API', 'Service Layer', 'SQL Server'],
      note: 'Redis supports caching and system state while business modules remain behind service contracts.',
    },
    rag: {
      label: 'PERMISSION-AWARE RAG',
      nodes: ['Documents', 'Chunk & Embed', 'Access Filter', 'Gemini + Citations'],
      note: 'Retrieval results are filtered by what the current user is authorized to view before generation.',
    },
    security: {
      label: 'SECURITY ENFORCEMENT',
      nodes: ['JWT / OAuth2', 'Role Check', 'Authorized Data', 'Audit Log'],
      note: 'Authentication, dynamic authorization, validation, and audit records protect sensitive workflows.',
    },
    delivery: {
      label: 'TEST & DELIVERY PATH',
      nodes: ['Spring Tests', 'Pull Request', 'Azure App + SQL', 'Vercel'],
      note: 'Automated tests and controlled configuration support repeatable deployment across backend, data, and frontend.',
    },
  },
  'self-hosted-vod': {
    architecture: {
      label: 'MODULAR PLATFORM',
      nodes: ['React Client', 'Spring Boot API', 'Catalog & Auth', 'PostgreSQL + Redis'],
      note: 'Service boundaries are kept explicit while the platform evolves from a modular foundation.',
    },
    pipeline: {
      label: 'MEDIA PROCESSING PIPELINE',
      nodes: ['Upload', 'MinIO Storage', 'RabbitMQ Job', 'FFmpeg Worker'],
      note: 'Asynchronous jobs isolate resource-intensive transcoding from synchronous API requests.',
    },
    infrastructure: {
      label: 'LOCAL INFRASTRUCTURE',
      nodes: ['Docker Compose', 'Data Services', 'App Services', 'Health Checks'],
      note: 'A reproducible multi-container stack makes local setup and integration validation predictable.',
    },
    ci: {
      label: 'CONTINUOUS INTEGRATION',
      nodes: ['Build & Test', 'Security Checks', 'Docker Validation', 'Flyway Verify'],
      note: 'The pipeline catches code, dependency, image, Compose, and schema problems before integration.',
    },
  },
};

function ArchitecturePanel({ projectId, slideType }: { projectId: string; slideType: string }) {
  const flow = projectFlows[projectId]?.[slideType] ?? {
    label: 'SYSTEM FLOW',
    nodes: ['Input', 'Service', 'Persistence', 'Delivery'],
    note: 'A concise view of the selected project capability.',
  };

  return (
    <div className="h-full w-full p-5 md:p-7 flex flex-col justify-between bg-[radial-gradient(circle_at_top_right,rgba(197,168,128,0.12),transparent_55%)]">
      <div className="flex items-center justify-between text-[9px] font-mono tracking-widest">
        <span className="text-primary font-bold">{flow.label}</span>
        <span className="text-emerald-400 flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" /> VERIFIED DESIGN
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-7 gap-2 items-center my-6">
        {flow.nodes.map((node, index) => (
          <div key={node} className="contents">
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08 }}
              className="sm:col-span-1 min-h-20 border border-white/[0.07] bg-[#131315]/90 p-3 flex flex-col justify-between"
            >
              <span className="text-[8px] text-gray-600 font-mono">0{index + 1}</span>
              <span className="text-[10px] text-white font-sora font-semibold leading-snug">{node}</span>
            </motion.div>
            {index < flow.nodes.length - 1 ? (
              <div className="sm:col-span-1 flex justify-center text-primary/60 rotate-90 sm:rotate-0">
                <ArrowRight size={14} />
              </div>
            ) : null}
          </div>
        ))}
      </div>

      <div className="border-l border-primary/50 bg-black/20 p-3 text-[10px] leading-relaxed text-gray-400 font-sans">
        {flow.note}
      </div>
    </div>
  );
}

export default function ProjectDetailsModal({ project, onClose }: ProjectDetailsModalProps) {
  const [activeSlide, setActiveSlide] = useState(0);
  const slide = project.gallery[activeSlide];

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-md flex items-center justify-center p-4 md:p-8">
        <button className="absolute inset-0 w-full h-full cursor-default" onClick={onClose} aria-label="Close project details" />
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: 20 }}
          className="relative bg-[#0B0B0C] rounded-sm w-full max-w-5xl overflow-hidden shadow-2xl z-10 grid grid-cols-1 md:grid-cols-12 h-[90vh] md:h-[82vh] border border-primary/20"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-dialog-title"
        >
          <button onClick={onClose} className="absolute top-4 right-4 z-20 text-gray-400 hover:text-white p-1.5 bg-black/50 border border-white/[0.06]" aria-label="Close">
            <X size={18} />
          </button>

          <div className="col-span-1 md:col-span-6 bg-black/30 p-6 md:p-8 border-b md:border-b-0 md:border-r border-white/[0.04] flex flex-col h-[44vh] md:h-full overflow-y-auto">
            <div className="flex justify-between items-center mb-4 pr-10">
              <span className="text-[9px] tracking-widest text-primary font-bold uppercase font-sora flex items-center gap-2">
                <Server size={11} /> Architecture View
              </span>
              <span className="text-[9px] text-gray-500 font-mono">{activeSlide + 1} / {project.gallery.length}</span>
            </div>

            <div className="aspect-[4/3] w-full border border-white/[0.04] bg-[#09090C] mb-4">
              <ArchitecturePanel projectId={project.id} slideType={slide.type} />
            </div>
            <h4 className="text-white font-sora font-semibold text-sm mb-1">{slide.title}</h4>
            <p className="text-gray-400 text-xs leading-relaxed font-sans">{slide.description}</p>

            <div className="flex gap-2 justify-center mt-auto pt-6">
              {project.gallery.map((item, index) => (
                <button
                  key={item.type}
                  onClick={() => setActiveSlide(index)}
                  className={`h-1 transition-all duration-300 ${activeSlide === index ? 'w-6 bg-primary' : 'w-2 bg-gray-700 hover:bg-gray-500'}`}
                  aria-label={`Show ${item.title}`}
                />
              ))}
            </div>
          </div>

          <div className="col-span-1 md:col-span-6 p-6 md:p-8 flex flex-col justify-between overflow-y-auto h-[46vh] md:h-full">
            <div className="flex flex-col gap-5">
              <div className="pr-8">
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className="text-[10px] font-bold font-sora tracking-widest text-primary uppercase">{project.role}</span>
                  {project.subject ? <span className="text-[9px] bg-white/5 border border-white/10 px-2 py-0.5 text-gray-400 font-mono">{project.subject}</span> : null}
                </div>
                <h2 id="project-dialog-title" className="text-2xl font-bold text-white font-sora">{project.title}</h2>
                <p className="text-xs text-gray-500 mt-2 leading-relaxed">{project.subtitle}</p>
              </div>

              <div className="flex flex-col gap-4 text-xs leading-relaxed font-sans">
                <div>
                  <h4 className="text-primary font-sora font-bold text-[10px] tracking-wider uppercase mb-1 flex items-center gap-1.5"><GitBranch size={11} /> Engineering Goal</h4>
                  <p className="text-gray-400">{project.businessGoal}</p>
                </div>
                <div className="border-t border-white/[0.04] pt-3">
                  <h4 className="text-secondary font-sora font-bold text-[10px] tracking-wider uppercase mb-1 flex items-center gap-1.5"><ShieldCheck size={11} /> Key Challenge</h4>
                  <p className="text-gray-400">{project.challenges}</p>
                </div>
                <div className="border-t border-white/[0.04] pt-3">
                  <h4 className="text-primary font-sora font-bold text-[10px] tracking-wider uppercase mb-1">Learnings & Ownership</h4>
                  <p className="text-gray-400">{project.learnings}</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {project.techStack.map((tech) => (
                  <span key={tech} className="px-2 py-0.5 bg-[#0B0B0C] border border-white/[0.04] text-[10px] text-gray-300 font-mono">{tech}</span>
                ))}
              </div>
            </div>

            <a href={project.github} target="_blank" rel="noreferrer" className="mt-6 py-2.5 px-4 bg-primary border border-primary text-black font-sora font-semibold text-xs flex items-center justify-center gap-1.5 btn-editorial">
              <ExternalLink size={14} /> View GitHub Repository
            </a>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
