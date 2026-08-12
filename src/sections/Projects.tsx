import { useState } from 'react';
import ProjectCard from '../components/ProjectCard';
import ProjectDetailsModal from '../components/ProjectDetailsModal';
import profileData from '../profile.json';

interface Project {
  id: string;
  title: string;
  subtitle: string;
  role: string;
  businessGoal: string;
  challenges: string;
  learnings: string;
  techStack: string[];
  downloadPath: string;
  github: string;
  demo: string;
  gallery: { type: string; image?: string; title: string; description: string }[];
  subject?: string;
  cover?: string;
}

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section id="projects" className="py-32 relative overflow-hidden bg-background">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(197,168,128,0.015),transparent_70%)] pointer-events-none" />

      <div className="max-w-[2200px] mx-auto px-4 sm:px-6 lg:px-10 2xl:px-14 w-full flex flex-col gap-12">
        {/* Unified Projects Section Header */}
        <div className="flex flex-col items-center gap-2 mb-8 text-center">
          <span className="text-[10px] font-bold font-sora tracking-[0.25em] text-primary uppercase">
            PROJECTS SHOWCASE
          </span>
          <h2 className="text-3xl md:text-5xl font-sora text-white leading-tight font-extrabold tracking-tight mt-2">
            Selected <span className="font-serif italic font-normal text-primary">Works</span> & Engineering
          </h2>
          <div className="w-16 h-[1px] bg-primary mt-4" />
        </div>

        {/* Full-width project stories */}
        <div className="flex flex-col gap-12 w-full mx-auto">
          {profileData.projects.map((project, index) => (
            <div key={project.id} className="flex flex-col gap-4">
              <span className="text-[9px] font-bold font-mono tracking-widest text-primary uppercase text-left pl-1">
                {index === 0
                  ? '[ flagship backend & applied ai ]'
                  : '[ platform engineering ]'}
              </span>
              <ProjectCard
                project={project}
                isFeatured={index === 0}
                onOpenDetails={() => setSelectedProject(project)}
              />
            </div>
          ))}
        </div>

        {/* Detailed Fullscreen Modal */}
        {selectedProject && (
          <ProjectDetailsModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </div>
    </section>
  );
}
