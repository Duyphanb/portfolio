import { motion } from 'framer-motion';
import { ShieldCheck, UserCheck, BarChart4 } from 'lucide-react';
import profileData from '../profile.json';

export default function About() {
  const timelineIcons = [
    <BarChart4 size={20} className="text-primary" />,
    <UserCheck size={20} className="text-secondary" />,
    <ShieldCheck size={20} className="text-primary" />,
  ];

  return (
    <section id="about" className="py-32 relative overflow-hidden bg-background">
      {/* Soft background light */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(197,168,128,0.015),transparent_70%)] pointer-events-none" />

      <div className="max-width-1440 mx-auto px-6 md:px-12 w-full">
        {/* Section Header */}
        <div className="flex flex-col items-start gap-2 mb-16 text-left">
          <span className="text-[10px] font-bold font-sora tracking-[0.25em] text-primary uppercase">
            STORY-DRIVEN INSIGHT
          </span>
          <h2 className="text-3xl md:text-5xl font-sora text-white leading-tight font-extrabold tracking-tight mt-2">
            From <span className="font-serif italic font-normal text-primary">Requirements</span> to <span className="font-serif italic font-normal text-primary">Reliable Systems</span>
          </h2>
          <div className="w-16 h-[1px] bg-primary mt-4" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Left Panel: Description Copy */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 flex flex-col gap-6 text-left"
          >
            <h3 className="text-lg font-bold font-sora text-white">
              Backend ownership beyond basic CRUD.
            </h3>
            <p className="text-xs md:text-sm text-[#A0A0A5] font-sans leading-relaxed">
              I build backend features around real workflows: access rules, data integrity, failure handling, testing, and maintainable API contracts.
            </p>
            <p className="text-xs md:text-sm text-[#A0A0A5] font-sans leading-relaxed">
              My FCMS work combines Spring Boot business modules with a permission-aware RAG assistant, while my VoD platform develops my infrastructure and CI/CD discipline.
            </p>
            <div className="p-5 bg-[#131315]/40 border-l border-primary rounded-none">
              <p className="text-xs font-serif italic text-gray-300 leading-relaxed">
                "A useful backend is not only functional—it must protect data, explain failures, remain testable, and be safe to deliver."
              </p>
            </div>
          </motion.div>

          {/* Right Panel: Interactive Timeline Process */}
          <div className="lg:col-span-7 flex flex-col gap-6 relative">
            {/* Middle connecting line */}
            <div className="absolute left-[35px] top-6 bottom-6 w-[1px] bg-primary/20 hidden md:block" />

            {profileData.timeline.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
                className="bg-[#131315]/80 border border-white/[0.04] p-6 rounded-none flex flex-col md:flex-row gap-5 items-start relative z-10 text-left transition-all duration-500 hover:border-primary/20 hover:-translate-y-1"
              >
                {/* Node icon indicator */}
                <div className="w-12 h-12 rounded-none bg-[#0B0B0C] border border-white/[0.04] flex items-center justify-center shrink-0 text-primary">
                  {timelineIcons[idx]}
                </div>

                <div className="flex flex-col gap-1.5">
                  <span className="text-[11px] font-medium font-serif italic tracking-wider text-primary">
                    {item.period}
                  </span>
                  <h4 className="text-sm font-bold font-sora text-white">
                    {item.title}
                  </h4>
                  <p className="text-xs text-[#A0A0A5] font-sans leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
