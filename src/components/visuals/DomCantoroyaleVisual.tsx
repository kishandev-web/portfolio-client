import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  UtensilsCrossed,
  HardHat,
  Stethoscope,
  Wrench,
  Briefcase,
  Star,
  FileCheck2,
  SlidersHorizontal,
} from 'lucide-react';

interface CategorySpec {
  id: string;
  label: string;
  icon: typeof UtensilsCrossed;
  scope: string;
  flowTags: string[];
  matchNote: string;
}

const categorySpecs: CategorySpec[] = [
  {
    id: 'gastronomy',
    label: 'Gastronomy',
    icon: UtensilsCrossed,
    scope: 'Catering, hospitality teams & culinary service vendors',
    flowTags: ['Event Scope', 'Menu Quote', 'Rating Filter'],
    matchNote: 'Customers compare culinary vendor profiles and request custom event quotations.',
  },
  {
    id: 'construction',
    label: 'Construction',
    icon: HardHat,
    scope: 'Contractors, renovation specialists & trade businesses',
    flowTags: ['Site Requirements', 'Estimate Request', 'Vendor Review'],
    matchNote: 'Multi-vendor comparison lets clients filter builders by ratings and scope fit.',
  },
  {
    id: 'dentistry',
    label: 'Dentistry',
    icon: Stethoscope,
    scope: 'Dental clinics, specialists & professional care providers',
    flowTags: ['Clinic Profile', 'Service Inquiry', 'Direct Match'],
    matchNote: 'Structured vendor profiles connect customers with verified category offerings.',
  },
  {
    id: 'mechanics',
    label: 'General Mechanics',
    icon: Wrench,
    scope: 'Vehicle servicing, diagnostics & mechanical repair vendors',
    flowTags: ['Repair Brief', 'Quote Compare', 'Booking Flow'],
    matchNote: 'Request service quotations and evaluate providers on customer requirements.',
  },
  {
    id: 'professional',
    label: 'Other Services',
    icon: Briefcase,
    scope: 'Flexible taxonomy supporting additional professional categories',
    flowTags: ['Dynamic Taxonomy', 'Business Profiles', 'Quote Routing'],
    matchNote: 'Extensible backend category management supports new verticals cleanly.',
  },
];

export const DomCantoroyaleVisual = () => {
  const [activeId, setActiveId] = useState(categorySpecs[0].id);
  const current = categorySpecs.find((c) => c.id === activeId) ?? categorySpecs[0];
  const CurrentIcon = current.icon;

  return (
    <div className="console-surface rounded-xl border border-hairlineStrong bg-obsidian-900 overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 border-b border-hairline bg-obsidian-950/90">
        <span className="font-mono text-[11px] text-bone-subtle">
          domcantoroyal.com/user · multi-category directory
        </span>
        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-emeraldSignal">
          <SlidersHorizontal className="w-3 h-3" />
          Category Filter + Quotation Flow
        </span>
      </div>

      <div className="p-5 sm:p-7 space-y-6 bg-arch-dots">
        {/* Category Selector Strip */}
        <div className="flex flex-wrap gap-2">
          {categorySpecs.map((cat) => {
            const Icon = cat.icon;
            const active = cat.id === activeId;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveId(cat.id)}
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-md text-xs font-medium border transition-colors ${
                  active
                    ? 'bg-bone text-obsidian border-bone'
                    : 'bg-obsidian-950/90 text-bone-muted border-hairline hover:border-hairlineStrong hover:text-bone'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Active Category Marketplace Flow Preview */}
        <motion.div
          key={current.id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28 }}
          className="grid md:grid-cols-12 gap-5 items-stretch"
        >
          <div className="md:col-span-5 rounded-lg border border-hairline bg-obsidian-950/95 p-5 flex flex-col justify-between gap-4">
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-md border border-emeraldSignal/25 bg-emeraldSignal/[0.07] flex items-center justify-center text-emeraldSignal">
                <CurrentIcon className="w-5 h-5" />
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-bone-subtle">
                  Active Category
                </p>
                <h4 className="font-display text-lg font-semibold text-bone mt-0.5">
                  {current.label}
                </h4>
              </div>
              <p className="text-xs leading-relaxed text-bone-muted">{current.scope}</p>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {current.flowTags.map((tag) => (
                <span
                  key={tag}
                  className="font-mono text-[10px] px-2 py-0.5 rounded bg-white/[0.04] border border-hairline text-bone-subtle"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="md:col-span-7 rounded-lg border border-hairline bg-obsidian-950/95 p-5 flex flex-col justify-between gap-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-brass">
                  Discovery &amp; Selection Flow
                </span>
                <span className="inline-flex items-center gap-1 font-mono text-[10px] text-bone-subtle">
                  <Star className="w-3 h-3 text-brass" />
                  Rating-Aware
                </span>
              </div>

              <div className="space-y-2.5">
                {[
                  { label: 'Vendor Profile Slot A', note: 'Category match · Rating criteria', status: 'Compare' },
                  { label: 'Vendor Profile Slot B', note: 'Customer requirement match', status: 'Compare' },
                  { label: 'Quotation Request Flow', note: current.matchNote, status: 'Dispatch' },
                ].map((row, idx) => (
                  <div
                    key={row.label}
                    className="flex items-center justify-between gap-3 rounded-md border border-hairline bg-obsidian-900 px-3.5 py-2.5"
                  >
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-bone truncate">{row.label}</p>
                      <p className="text-[11px] text-bone-subtle truncate">{row.note}</p>
                    </div>
                    <span
                      className={`inline-flex items-center gap-1 shrink-0 font-mono text-[10px] px-2 py-0.5 rounded ${
                        idx === 2
                          ? 'bg-emeraldSignal/10 text-emeraldSignal'
                          : 'bg-white/[0.04] text-bone-muted'
                      }`}
                    >
                      {idx === 2 && <FileCheck2 className="w-3 h-3" />}
                      {row.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-hairline font-mono text-[10px] text-bone-subtle">
              <span>Illustrative directory slots</span>
              <span className="text-emeraldSignal">Stripe Payments · Vendor APIs</span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
