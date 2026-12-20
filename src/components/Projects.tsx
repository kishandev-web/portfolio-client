import { ArrowUpRight, Check } from 'lucide-react';
import { projects } from '../data/portfolio';
import type { ProjectItem } from '../types/portfolio';
import { Reveal } from './Reveal';
import { VizmoVisual } from './visuals/VizmoVisual';
import { SkillsTradeVisual } from './visuals/SkillsTradeVisual';
import { DomCantoroyaleVisual } from './visuals/DomCantoroyaleVisual';

const ProjectLinks = ({ links }: { links: ProjectItem['links'] }) => (
  <div className="flex flex-wrap gap-3 pt-2">
    {links.map((link) => (
      <a
        key={link.href}
        href={link.href}
        target="_blank"
        rel="noopener noreferrer"
        className={
          link.kind === 'primary'
            ? 'inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-bone text-obsidian font-medium text-sm hover:bg-emeraldSignal hover:text-white dark:hover:text-obsidian transition-colors shadow-sm'
            : 'inline-flex items-center gap-2 px-5 py-2.5 rounded-md border border-hairlineStrong bg-obsidian-800 text-bone text-sm font-medium hover:border-emeraldSignal hover:text-emeraldSignal transition-colors shadow-sm'
        }
      >
        <span>{link.label}</span>
        <ArrowUpRight className="w-4 h-4" />
      </a>
    ))}
  </div>
);

const ProjectMeta = ({ project }: { project: ProjectItem }) => (
  <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
    <span className="font-mono text-xs text-emeraldSignal tracking-[0.16em]">
      PROJECT {project.index}
    </span>
    <span className="text-bone-subtle/50">/</span>
    <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-bone-muted">
      {project.category}
    </span>
  </div>
);

const TechStrip = ({ stack }: { stack: string[] }) => (
  <div className="flex flex-wrap gap-1.5">
    {stack.map((tech) => (
      <span
        key={tech}
        className="font-mono text-[11px] px-2.5 py-1 rounded bg-obsidian-700 border border-hairline text-bone-muted"
      >
        {tech}
      </span>
    ))}
  </div>
);

export const Projects = () => {
  const [vizmo, skillsTrade, domCantoroyale] = projects;

  return (
    <section id="projects" className="relative py-24 lg:py-32 border-t border-hairline">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Heading */}
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-20">
          <div className="space-y-3 max-w-2xl">
            <p className="section-index">05 / Featured Projects</p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-[-0.025em] text-bone leading-[1.1]">
              Selected production{' '}
              <span className="font-editorial text-emeraldSignal font-normal tracking-normal text-[1.1em]">
                systems
              </span>{' '}
              &amp; platforms
            </h2>
          </div>
          <p className="text-sm text-bone-subtle max-w-sm leading-relaxed">
            Real-world healthcare, freelancing marketplace, and multi-vendor platforms where I
            engineered backend APIs, workflows, and integrations.
          </p>
        </Reveal>

        <div className="space-y-20 lg:space-y-32">
          {/* PROJECT 01 — FLAGSHIP LAYOUT (Visual 7 cols | Copy 5 cols) */}
          <Reveal className="space-y-8">
            <div className="flex flex-wrap items-end justify-between gap-4 pb-6 border-b border-hairline">
              <div className="space-y-2.5">
                <ProjectMeta project={vizmo} />
                <h3 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.02em] text-bone">
                  {vizmo.title}
                </h3>
                <p className="text-sm sm:text-base text-bone-muted">{vizmo.subtitle}</p>
              </div>
              <span className="font-mono text-[11px] px-3 py-1 rounded-full border border-emeraldSignal/30 bg-emeraldSignal/[0.08] text-emeraldSignal">
                {vizmo.badge}
              </span>
            </div>

            <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              <div className="lg:col-span-7 min-w-0">
                <VizmoVisual />
              </div>

              <div className="lg:col-span-5 min-w-0 space-y-6">
                <p className="text-base leading-[1.72] text-bone-muted">{vizmo.description}</p>

                <div className="space-y-3">
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-bone-subtle">
                    {vizmo.highlightsLabel}
                  </p>
                  <ul className="space-y-2.5">
                    {vizmo.contributions.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-bone/85"
                      >
                        <Check className="w-4 h-4 text-emeraldSignal shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <TechStrip stack={vizmo.stack} />
                <ProjectLinks links={vizmo.links} />
              </div>
            </div>
          </Reveal>

          {/* PROJECT 02 — REVERSED SPLIT LAYOUT (Copy 5 cols | Visual 7 cols) */}
          <Reveal className="pt-16 lg:pt-20 border-t border-hairline">
            <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-5 min-w-0 space-y-6 order-2 lg:order-1">
                <div className="space-y-2.5">
                  <ProjectMeta project={skillsTrade} />
                  <h3 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.02em] text-bone">
                    {skillsTrade.title}
                  </h3>
                  <p className="text-sm text-brass">{skillsTrade.subtitle}</p>
                </div>

                <p className="text-base leading-[1.72] text-bone-muted">
                  {skillsTrade.description}
                </p>

                <div className="space-y-3">
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-bone-subtle">
                    {skillsTrade.highlightsLabel}
                  </p>
                  <ul className="space-y-2.5">
                    {skillsTrade.contributions.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-bone/85"
                      >
                        <Check className="w-4 h-4 text-brass shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <TechStrip stack={skillsTrade.stack} />
                <ProjectLinks links={skillsTrade.links} />
              </div>

              <div className="lg:col-span-7 min-w-0 order-1 lg:order-2">
                <SkillsTradeVisual />
              </div>
            </div>
          </Reveal>

          {/* PROJECT 03 — FULL-WIDTH EDITORIAL SHOWCASE */}
          <Reveal className="pt-16 lg:pt-20 border-t border-hairline space-y-8 lg:space-y-10">
            <div className="grid lg:grid-cols-12 gap-6 lg:gap-12 items-end">
              <div className="lg:col-span-7 min-w-0 space-y-3">
                <ProjectMeta project={domCantoroyale} />
                <h3 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.02em] text-bone">
                  {domCantoroyale.title}
                </h3>
                <p className="text-base leading-[1.72] text-bone-muted max-w-2xl">
                  {domCantoroyale.description}
                </p>
              </div>
              <div className="lg:col-span-5 min-w-0 flex lg:justify-end">
                <ProjectLinks links={domCantoroyale.links} />
              </div>
            </div>

            <DomCantoroyaleVisual />

            <div className="grid lg:grid-cols-12 gap-8 pt-4">
              <div className="lg:col-span-4 min-w-0 space-y-3">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-bone-subtle">
                  Supported Service Categories
                </p>
                <div className="flex flex-wrap gap-2">
                  {domCantoroyale.categories?.map((cat) => (
                    <span
                      key={cat}
                      className="text-xs px-3 py-1 rounded-full border border-hairlineStrong bg-obsidian-800 text-bone shadow-sm"
                    >
                      {cat}
                    </span>
                  ))}
                </div>
                <div className="pt-3">
                  <TechStrip stack={domCantoroyale.stack} />
                </div>
              </div>

              <div className="lg:col-span-8 min-w-0 space-y-3">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-bone-subtle">
                  {domCantoroyale.highlightsLabel}
                </p>
                <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-2.5">
                  {domCantoroyale.contributions.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-bone/85"
                    >
                      <Check className="w-4 h-4 text-emeraldSignal shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
