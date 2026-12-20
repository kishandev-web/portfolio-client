import { Server, Database, Code2, ShieldCheck, Layers, Plug } from 'lucide-react';
import { approaches } from '../data/portfolio';
import type { ApproachItem } from '../types/portfolio';
import { Reveal } from './Reveal';

const iconMap: Record<ApproachItem['iconName'], typeof Server> = {
  server: Server,
  database: Database,
  code: Code2,
  shield: ShieldCheck,
  layers: Layers,
  plug: Plug,
};

export const Approaches = () => {
  return (
    <section id="approach" className="relative py-24 lg:py-32 border-t border-hairline bg-obsidian-850">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="space-y-3 max-w-2xl">
            <p className="section-index">02 / What I Do</p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-bone leading-[1.12]">
              Development approach &amp; core capabilities
            </h2>
          </div>
          <p className="text-sm text-bone-subtle max-w-sm leading-relaxed">
            Focused on structured architecture, predictable API contracts, and clean integration
            between data layers and user interfaces.
          </p>
        </Reveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 border-t border-l border-hairline">
          {approaches.map((item, idx) => {
            const Icon = iconMap[item.iconName];
            return (
              <Reveal
                key={item.index}
                delay={idx * 0.05}
                className="group p-7 sm:p-8 border-r border-b border-hairline bg-obsidian-800/75 hover:bg-obsidian-800 transition-colors duration-300"
              >
                <div className="flex items-start justify-between gap-4 mb-6">
                  <div className="w-10 h-10 rounded-md border border-hairline bg-obsidian-850 flex items-center justify-center text-bone-muted group-hover:text-emeraldSignal group-hover:border-emeraldSignal/35 transition-colors">
                    <Icon className="w-[18px] h-[18px]" />
                  </div>
                  <span className="font-mono text-[11px] tracking-[0.14em] text-bone-subtle">
                    {item.index}
                  </span>
                </div>

                <h3 className="font-display text-lg font-medium text-bone mb-2.5 tracking-tight">
                  {item.title}
                </h3>
                <p className="text-sm leading-[1.7] text-bone-muted mb-6">{item.description}</p>

                <div className="flex flex-wrap gap-1.5 mt-auto">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono text-[10px] tracking-wide px-2 py-0.5 rounded bg-obsidian-700 border border-hairline text-bone-subtle group-hover:text-bone-muted transition-colors"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
