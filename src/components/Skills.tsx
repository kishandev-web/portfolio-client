import { useState } from 'react';
import { motion } from 'framer-motion';
import { skillGroups } from '../data/portfolio';
import type { ProficiencyLevel } from '../types/portfolio';
import { Reveal } from './Reveal';

const levelStyle: Record<ProficiencyLevel, string> = {
  Core: 'border-emeraldSignal/35 text-emeraldSignal bg-emeraldSignal/[0.07]',
  Production: 'border-bone/25 text-bone bg-obsidian-700',
  Working: 'border-brass/30 text-brass bg-brass/[0.06]',
  Ecosystem: 'border-hairlineStrong text-bone-muted bg-transparent',
};

const filterTabs = [
  { id: 'all', label: 'All Domains' },
  ...skillGroups.map((g) => ({ id: g.id, label: g.title })),
];

export const Skills = () => {
  const [selected, setSelected] = useState('all');

  const visibleGroups =
    selected === 'all' ? skillGroups : skillGroups.filter((group) => group.id === selected);

  return (
    <section id="skills" className="relative py-24 lg:py-32 border-t border-hairline">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="space-y-3 max-w-2xl">
            <p className="section-index">03 / Technical Skills</p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-bone leading-[1.12]">
              A full-stack MERN toolkit with strong backend proficiency
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2 font-mono text-[10px]">
            {(['Core', 'Production', 'Working', 'Ecosystem'] as ProficiencyLevel[]).map((level) => (
              <span
                key={level}
                className={`px-2 py-1 rounded border ${levelStyle[level]}`}
              >
                {level}
              </span>
            ))}
          </div>
        </Reveal>

        {/* Filter Bar */}
        <Reveal delay={0.05} className="flex flex-wrap gap-2 mb-12 pb-6 border-b border-hairline">
          {filterTabs.map((tab) => {
            const isActive = selected === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSelected(tab.id)}
                className={`relative px-4 py-2 rounded-md text-xs sm:text-sm font-medium transition-colors border ${
                  isActive
                    ? 'bg-bone text-obsidian border-bone'
                    : 'bg-obsidian-850 text-bone-muted border-hairline hover:border-hairlineStrong hover:text-bone'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </Reveal>

        {/* Skills Matrix */}
        <div className="space-y-12">
          {visibleGroups.map((group) => (
            <motion.div
              key={group.id}
              layout
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="grid lg:grid-cols-12 gap-6 lg:gap-10 pb-12 border-b border-hairline last:border-b-0 last:pb-0"
            >
              <div className="lg:col-span-4 min-w-0 space-y-2">
                <span className="font-mono text-[11px] tracking-[0.16em] text-emeraldSignal">
                  {group.index}
                </span>
                <h3 className="font-display text-xl sm:text-2xl font-medium text-bone tracking-tight">
                  {group.title}
                </h3>
                <p className="text-sm text-bone-subtle leading-relaxed max-w-xs">
                  {group.subtitle}
                </p>
              </div>

              <div className="lg:col-span-8 min-w-0 grid sm:grid-cols-2 gap-3">
                {group.items.map((skill) => (
                  <div
                    key={skill.name}
                    className="group flex items-start justify-between gap-3 rounded-lg border border-hairline bg-obsidian-800 hover:border-hairlineStrong px-4 py-3.5 transition-all shadow-sm"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-bone leading-snug">{skill.name}</p>
                      <p className="text-xs text-bone-subtle mt-0.5 leading-snug">{skill.note}</p>
                    </div>
                    <span
                      className={`shrink-0 font-mono text-[10px] px-2 py-0.5 rounded border ${
                        levelStyle[skill.level]
                      }`}
                    >
                      {skill.level}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
