import { motion } from 'framer-motion';
import { ArrowDownRight, Download } from 'lucide-react';
import { heroHighlights } from '../data/portfolio';
import { profileConfig } from '../config/profile';
import { ArchitectureVisual } from './ArchitectureVisual';
import { SocialLink } from './SocialAction';

export const Hero = () => {
  return (
    <section
      id="home"
      className="relative min-h-[100svh] flex items-center pt-28 pb-20 lg:pt-32 lg:pb-24 overflow-hidden"
    >
      {/* Subtle architectural background grid & warm ambient wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-arch-grid mask-radial-fade opacity-90"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-12 right-[8%] w-[520px] h-[420px] bg-emeraldSignal/[0.08] dark:bg-emeraldSignal/[0.06] blur-[120px] rounded-full"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[20%] left-[2%] w-[380px] h-[340px] bg-brass/[0.09] dark:bg-brass/[0.05] blur-[110px] rounded-full"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 w-full">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-10 items-center">
          {/* Left Editorial Column */}
          <div className="lg:col-span-6 min-w-0 space-y-6 sm:space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-wrap items-center gap-3"
            >
              <div className="inline-flex max-w-full items-center gap-2 px-3 py-1.5 rounded-full border border-hairline bg-obsidian-800 shadow-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-emeraldSignal shrink-0" />
                <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.1em] sm:tracking-[0.14em] text-bone-muted leading-snug">
                  {profileConfig.experienceBadge} · Full-Stack / MERN
                </span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-4"
            >
              <div className="flex items-center gap-3.5">
                <div className="relative shrink-0">
                  <img
                    src={profileConfig.heroAvatarPath}
                    alt="Kishan Gupta headshot"
                    className="w-14 h-14 rounded-full object-cover object-top ring-2 ring-emeraldSignal/25 shadow-md"
                  />
                  <span
                    className="absolute bottom-0 right-0 w-3.5 h-3.5 rounded-full bg-emeraldSignal border-2 border-obsidian"
                    title="Available for opportunities"
                  />
                </div>
                <p className="font-display text-lg sm:text-xl text-bone-muted tracking-tight">
                  Hello, I&apos;m <span className="text-bone font-semibold">Kishan Gupta.</span>
                </p>
              </div>

              <h1 className="font-display font-semibold text-[1.78rem] min-[390px]:text-[2rem] sm:text-5xl xl:text-[3.4rem] leading-[1.09] tracking-[-0.03em] text-bone break-words">
                Full-Stack Developer building{' '}
                <span className="font-editorial text-emeraldSignal font-normal tracking-normal text-[1.12em]">
                  scalable
                </span>{' '}
                MERN applications &amp; robust backend systems.
              </h1>

              <p className="text-base sm:text-[17px] leading-[1.68] text-bone-muted max-w-xl pt-1">
                Software Engineer with strong backend proficiency, building end-to-end web
                applications, REST APIs, database architectures, and multi-gateway payment
                integrations with React.js, Node.js, TypeScript, MongoDB, and PostgreSQL.
              </p>
            </motion.div>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-bone text-obsidian font-medium text-sm hover:bg-emeraldSignal hover:text-white dark:hover:text-obsidian transition-colors shadow-sm"
              >
                <span>Explore My Work</span>
                <ArrowDownRight className="w-4 h-4" />
              </a>

              <a
                href={profileConfig.resumePath}
                download={profileConfig.resumeFileName}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-md border border-hairlineStrong bg-obsidian-800 text-bone text-sm font-medium hover:border-emeraldSignal hover:text-emeraldSignal transition-colors shadow-sm"
              >
                <Download className="w-4 h-4" />
                <span>Download Resume</span>
              </a>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-center gap-3 pt-1"
            >
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-bone-subtle mr-1">
                Profiles
              </span>
              <SocialLink kind="github" variant="pill" />
              <SocialLink kind="linkedin" variant="pill" />
            </motion.div>
          </div>

          {/* Right Engineering Blueprint Visual */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 min-w-0"
          >
            <ArchitectureVisual />
          </motion.div>
        </div>

        {/* Highlights Band */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="mt-14 lg:mt-20 pt-8 border-t border-hairline grid grid-cols-1 min-[420px]:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6"
        >
          {heroHighlights.map((item, idx) => (
            <div key={item.label} className="space-y-1">
              <p className="font-mono text-[10px] tracking-[0.16em] text-bone-subtle">
                0{idx + 1}
              </p>
              <p className="font-display text-sm sm:text-base font-medium text-bone">
                {item.label}
              </p>
              <p className="text-xs text-bone-subtle">{item.detail}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
