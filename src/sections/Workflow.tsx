import { motion } from 'framer-motion';
import { Search, FileSearch, Palette, Code, Gauge, CheckSquare } from 'lucide-react';

export default function Workflow() {
  const steps = [
    {
      num: '01',
      title: 'Discovery',
      icon: <Search size={20} />,
      desc: 'Clarify actors, workflows, access rules, failure cases, and acceptance criteria before implementation.',
    },
    {
      num: '02',
      title: 'API & Data Design',
      icon: <FileSearch size={20} />,
      desc: 'Define REST contracts, service boundaries, database schemas, migrations, and integration dependencies.',
    },
    {
      num: '03',
      title: 'Backend Development',
      icon: <Palette size={20} />,
      desc: 'Implement Spring Boot services, validation, persistence, background processing, and clear error handling.',
    },
    {
      num: '04',
      title: 'Security',
      icon: <Code size={20} />,
      desc: 'Apply authentication, authorization, role-aware data access, input validation, and safe configuration.',
    },
    {
      num: '05',
      title: 'Testing & Review',
      icon: <Gauge size={20} />,
      desc: 'Build unit and integration tests, review pull requests, validate migrations, and diagnose failures early.',
    },
    {
      num: '06',
      title: 'Delivery',
      icon: <CheckSquare size={20} />,
      desc: 'Package services, validate Docker Compose, automate CI/CD, and configure cloud environments for release.',
    },
  ];

  return (
    <section id="workflow" className="py-32 relative overflow-hidden bg-background">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(197,168,128,0.015),transparent_70%)] pointer-events-none" />

      <div className="max-width-1440 mx-auto px-6 md:px-12 w-full">
        {/* Section Header */}
        <div className="flex flex-col items-start gap-2 mb-16 text-left">
          <span className="text-[10px] font-bold font-sora tracking-[0.25em] text-primary uppercase">
            METHODOLOGY
          </span>
          <h2 className="text-3xl md:text-5xl font-sora text-white leading-tight font-extrabold tracking-tight mt-2">
            Structured Development <span className="font-serif italic font-normal text-primary">Workflow</span>
          </h2>
          <div className="w-16 h-[1px] bg-primary mt-4" />
        </div>

        {/* Workflow steps grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto text-left">
          {steps.map((step, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="glass-panel glass-panel-hover p-6 rounded-sm flex flex-col justify-between h-[180px] relative overflow-hidden"
            >
              {/* Giant background number */}
              <div className="absolute -bottom-4 -right-2 text-7xl font-extrabold text-white/[0.02] font-sora select-none pointer-events-none">
                {step.num}
              </div>

              <div className="flex justify-between items-start z-10 relative">
                <div className="w-10 h-10 rounded-sm bg-black/20 border border-white/[0.04] flex items-center justify-center text-primary transition-colors">
                  {step.icon}
                </div>
                <span className="text-[10px] font-bold font-mono text-gray-500 tracking-wider">
                  STEP {step.num}
                </span>
              </div>

              <div className="z-10 relative mt-4">
                <h3 className="text-base font-bold font-sora text-white mb-1">
                  {step.title}
                </h3>
                <p className="text-xs text-gray-400 font-sans leading-relaxed">
                  {step.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
