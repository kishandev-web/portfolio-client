import { useState } from 'react';
import { motion } from 'framer-motion';
import { Briefcase, FileText, ArrowRight, CheckSquare, UserCheck } from 'lucide-react';

type Side = 'client' | 'provider';

const flows: Record<
  Side,
  {
    headline: string;
    endpoint: string;
    stages: { idx: string; title: string; detail: string; tag: string }[];
  }
> = {
  client: {
    headline: 'Client Job & Hiring Workflow',
    endpoint: '/api/jobs → /api/quotations',
    stages: [
      {
        idx: '01',
        title: 'Create Project Brief',
        detail: 'Define scope, trade category, requirements, and budget parameters.',
        tag: 'POST /jobs',
      },
      {
        idx: '02',
        title: 'Review Applications',
        detail: 'Browse incoming proposals from qualified freelancers & providers.',
        tag: 'GET /proposals',
      },
      {
        idx: '03',
        title: 'Compare Quotations',
        detail: 'Evaluate submitted quotes, terms, and service deliverables side-by-side.',
        tag: 'PATCH /quotes',
      },
      {
        idx: '04',
        title: 'Select & Collaborate',
        detail: 'Award project and track communication across frontend & backend state.',
        tag: 'PUT /status',
      },
    ],
  },
  provider: {
    headline: 'Freelancer & Provider Workflow',
    endpoint: '/api/opportunities → /api/applications',
    stages: [
      {
        idx: '01',
        title: 'Explore Open Jobs',
        detail: 'Discover active client projects matched to trade expertise.',
        tag: 'GET /jobs',
      },
      {
        idx: '02',
        title: 'Submit Application',
        detail: 'Apply directly with relevant capability details and availability.',
        tag: 'POST /apply',
      },
      {
        idx: '03',
        title: 'Send Quotation',
        detail: 'Deliver structured project quotations persisted in database records.',
        tag: 'POST /quotes',
      },
      {
        idx: '04',
        title: 'Execute Delivery',
        detail: 'Manage active project status updates through shared workflow APIs.',
        tag: 'PATCH /project',
      },
    ],
  },
};

export const SkillsTradeVisual = () => {
  const [side, setSide] = useState<Side>('client');
  const current = flows[side];

  return (
    <div className="console-surface rounded-xl border border-hairlineStrong bg-obsidian-900 overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 border-b border-hairline bg-obsidian-950/90">
        <span className="font-mono text-[11px] text-bone-subtle">skillsandtrade.com / workflow</span>
        <div className="flex items-center rounded-md border border-hairline bg-obsidian-900 p-0.5">
          {(['client', 'provider'] as Side[]).map((key) => {
            const active = side === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setSide(key)}
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded text-[11px] font-mono transition-colors ${
                  active ? 'bg-brass/15 text-brass' : 'text-bone-subtle hover:text-bone-muted'
                }`}
              >
                {key === 'client' ? (
                  <Briefcase className="w-3 h-3" />
                ) : (
                  <UserCheck className="w-3 h-3" />
                )}
                <span>{key === 'client' ? 'Client Side' : 'Provider Side'}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="p-5 sm:p-7 bg-arch-grid min-h-[340px] flex flex-col justify-between gap-5">
        <motion.div
          key={side}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28 }}
          className="space-y-5 my-auto"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="font-display text-base font-medium text-bone">{current.headline}</p>
            <span className="font-mono text-[10px] px-2.5 py-1 rounded bg-obsidian-950 border border-hairline text-brass">
              {current.endpoint}
            </span>
          </div>

          <div className="grid sm:grid-cols-2 gap-3">
            {current.stages.map((stage, idx) => (
              <div
                key={stage.idx}
                className="group relative rounded-lg border border-hairline bg-obsidian-950/90 p-4 hover:border-brass/35 transition-colors"
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="font-mono text-[10px] text-bone-subtle">STAGE {stage.idx}</span>
                  <span className="font-mono text-[10px] text-emeraldSignal/85 px-1.5 py-0.5 rounded bg-emeraldSignal/[0.06]">
                    {stage.tag}
                  </span>
                </div>
                <p className="text-sm font-medium text-bone mb-1 flex items-center gap-1.5">
                  {idx === 2 ? (
                    <FileText className="w-3.5 h-3.5 text-brass shrink-0" />
                  ) : idx === 3 ? (
                    <CheckSquare className="w-3.5 h-3.5 text-emeraldSignal shrink-0" />
                  ) : (
                    <ArrowRight className="w-3.5 h-3.5 text-bone-subtle shrink-0" />
                  )}
                  <span>{stage.title}</span>
                </p>
                <p className="text-xs leading-relaxed text-bone-subtle">{stage.detail}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-hairline font-mono text-[10px] text-bone-subtle">
          <span>Two-sided marketplace workflow</span>
          <span className="text-emeraldSignal">PayFast Payment Gateway</span>
        </div>
      </div>
    </div>
  );
};
