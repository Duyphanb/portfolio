import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, Phone, Send } from 'lucide-react';
import profileData from '../profile.json';

const GitHubMark = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

export default function Contact() {
  const [name, setName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const subject = encodeURIComponent(`Portfolio contact from ${name || 'a recruiter'}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${senderEmail}\n\n${message}`,
    );
    window.location.href = `mailto:${profileData.contact.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="py-32 relative overflow-hidden bg-background">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(197,168,128,0.015),transparent_70%)] pointer-events-none" />

      <div className="max-width-1440 mx-auto px-6 md:px-12 w-full">
        <div className="flex flex-col items-start gap-2 mb-16 text-left">
          <span className="text-[10px] font-bold font-sora tracking-[0.25em] text-primary uppercase">
            CONTACT
          </span>
          <h2 className="text-3xl md:text-5xl font-sora text-white leading-tight font-extrabold tracking-tight mt-2">
            Let's Build <span className="font-serif italic font-normal text-primary">Reliable Software</span>
          </h2>
          <div className="w-16 h-[1px] bg-primary mt-4" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-5xl mx-auto items-start">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 flex flex-col gap-6 text-left"
          >
            <h3 className="text-xl font-bold font-sora text-white">
              Open to Backend Internship opportunities.
            </h3>
            <p className="text-sm text-gray-400 font-sans leading-relaxed">
              I am preparing for OJT Fall 2026 and looking for a team where I can contribute with Java, Spring Boot, REST APIs, databases, testing, and applied AI integration.
            </p>
            <p className="text-sm text-gray-400 font-sans leading-relaxed">
              Recruiters and engineers are welcome to reach out for project walkthroughs, technical discussions, or interview opportunities.
            </p>

            <div className="flex flex-col gap-3 pt-2 text-xs font-sans">
              <a href={`mailto:${profileData.contact.email}`} className="flex items-center gap-3 text-gray-400 hover:text-primary transition-colors">
                <span className="w-9 h-9 bg-[#131315] border border-white/[0.04] flex items-center justify-center text-primary"><Mail size={15} /></span>
                {profileData.contact.email}
              </a>
              <a href="tel:+84896030905" className="flex items-center gap-3 text-gray-400 hover:text-primary transition-colors">
                <span className="w-9 h-9 bg-[#131315] border border-white/[0.04] flex items-center justify-center text-primary"><Phone size={15} /></span>
                {profileData.contact.phone}
              </a>
              <div className="flex items-center gap-3 text-gray-400">
                <span className="w-9 h-9 bg-[#131315] border border-white/[0.04] flex items-center justify-center text-primary"><MapPin size={15} /></span>
                {profileData.contact.location}
              </div>
              <a href={profileData.contact.github} target="_blank" rel="noreferrer" className="flex items-center gap-3 text-gray-400 hover:text-primary transition-colors">
                <span className="w-9 h-9 bg-[#131315] border border-white/[0.04] flex items-center justify-center text-primary"><GitHubMark /></span>
                github.com/Duyphanb
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 bg-[#131315] border border-white/[0.04] p-6 md:p-8 rounded-sm w-full text-left shadow-xl"
          >
            <form onSubmit={handleSubmit} className="flex flex-col gap-5 font-sans text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="flex flex-col gap-2 text-[9px] font-bold font-sora tracking-widest text-gray-500 uppercase">
                  Full Name
                  <input
                    required
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    className="bg-[#0B0B0C] border border-white/[0.06] focus:border-primary/40 px-3 py-3 text-xs text-white outline-none normal-case tracking-normal font-sans"
                    placeholder="Your name"
                  />
                </label>
                <label className="flex flex-col gap-2 text-[9px] font-bold font-sora tracking-widest text-gray-500 uppercase">
                  Email Address
                  <input
                    required
                    type="email"
                    value={senderEmail}
                    onChange={(event) => setSenderEmail(event.target.value)}
                    className="bg-[#0B0B0C] border border-white/[0.06] focus:border-primary/40 px-3 py-3 text-xs text-white outline-none normal-case tracking-normal font-sans"
                    placeholder="you@company.com"
                  />
                </label>
              </div>
              <label className="flex flex-col gap-2 text-[9px] font-bold font-sora tracking-widest text-gray-500 uppercase">
                Message
                <textarea
                  required
                  rows={7}
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  className="resize-none bg-[#0B0B0C] border border-white/[0.06] focus:border-primary/40 px-3 py-3 text-xs text-white outline-none normal-case tracking-normal font-sans leading-relaxed"
                  placeholder="Tell me about the internship or conversation you have in mind."
                />
              </label>
              <p className="text-[9px] text-gray-600 leading-relaxed">
                Submitting opens your default email application with this message prefilled; the site stores no form data.
              </p>
              <button type="submit" className="py-3 bg-primary text-black font-sora font-semibold text-[10px] tracking-widest uppercase flex items-center justify-center gap-2 btn-editorial">
                <Send size={12} /> Compose Email
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
