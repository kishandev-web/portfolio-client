import { useState } from 'react';
import { motion } from 'framer-motion';
import { Eye, ShieldCheck, CreditCard, Mail, Radio, CheckCircle2, Users } from 'lucide-react';

type ViewMode = 'screening' | 'admin';

export const VizmoVisual = () => {
  const [mode, setMode] = useState<ViewMode>('screening');

  return (
    <div className="console-surface rounded-xl border border-hairlineStrong bg-obsidian-900 overflow-hidden">
      {/* Window chrome */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 border-b border-hairline bg-obsidian-950/90">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="w-2.5 h-2.5 rounded-full bg-white/10" />
            <span className="w-2.5 h-2.5 rounded-full bg-white/10" />
            <span className="w-2.5 h-2.5 rounded-full bg-white/10" />
          </div>
          <span className="font-mono text-[11px] text-bone-subtle truncate">
            {mode === 'screening' ? 'donumvismus.com' : 'admin.donumvismus.com'}
          </span>
        </div>

        <div className="flex items-center rounded-md border border-hairline bg-obsidian-900 p-0.5">
          {(['screening', 'admin'] as ViewMode[]).map((tab) => {
            const active = mode === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setMode(tab)}
                className={`px-3 py-1 rounded text-[11px] font-mono transition-colors ${
                  active
                    ? 'bg-emeraldSignal/15 text-emeraldSignal'
                    : 'text-bone-subtle hover:text-bone-muted'
                }`}
              >
                {tab === 'screening' ? 'Screening Flow' : 'Admin & RBAC'}
              </button>
            );
          })}
        </div>
      </div>

      <div className="p-5 sm:p-7 bg-arch-dots min-h-[360px] flex flex-col justify-between gap-6">
        {mode === 'screening' ? (
          <motion.div
            key="screening"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="space-y-6 my-auto"
          >
            {/* Optical calibration visual + Session summary */}
            <div className="grid sm:grid-cols-12 gap-5 items-center">
              <div className="sm:col-span-5 flex items-center justify-center">
                <div className="relative w-40 h-40 flex items-center justify-center">
                  <svg viewBox="0 0 160 160" className="w-full h-full" aria-hidden="true">
                    <circle
                      cx="80"
                      cy="80"
                      r="70"
                      stroke="rgba(241,239,234,0.08)"
                      strokeWidth="1"
                      strokeDasharray="4 4"
                      fill="none"
                    />
                    <motion.circle
                      cx="80"
                      cy="80"
                      r="54"
                      stroke="#34D399"
                      strokeOpacity="0.45"
                      strokeWidth="1.5"
                      fill="none"
                      strokeDasharray="110 230"
                      animate={{ rotate: 360 }}
                      transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
                      style={{ transformOrigin: '80px 80px' }}
                    />
                    <circle
                      cx="80"
                      cy="80"
                      r="38"
                      stroke="rgba(241,239,234,0.16)"
                      strokeWidth="1"
                      fill="rgba(52,211,153,0.04)"
                    />
                    <line
                      x1="80"
                      y1="8"
                      x2="80"
                      y2="152"
                      stroke="rgba(241,239,234,0.06)"
                      strokeWidth="1"
                    />
                    <line
                      x1="8"
                      y1="80"
                      x2="152"
                      y2="80"
                      stroke="rgba(241,239,234,0.06)"
                      strokeWidth="1"
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <Eye className="w-6 h-6 text-emeraldSignal mb-1" />
                    <span className="font-mono text-[9px] tracking-[0.16em] uppercase text-bone-muted">
                      Vision Test
                    </span>
                  </div>
                </div>
              </div>

              <div className="sm:col-span-7 space-y-3">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-emeraldSignal">
                  Screening Session Lifecycle
                </p>
                <div className="space-y-2">
                  {[
                    { step: '01', label: 'Authenticated Patient Intake', state: 'JWT Verified' },
                    { step: '02', label: 'Screening Session Execution', state: 'MongoDB Sync' },
                    { step: '03', label: 'Result Processing & Storage', state: 'Persisted' },
                    { step: '04', label: 'Notification & Report Access', state: 'SMTP Dispatch' },
                  ].map((item) => (
                    <div
                      key={item.step}
                      className="flex items-center justify-between gap-2 rounded-md border border-hairline bg-obsidian-950/85 px-3 py-2"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className="font-mono text-[10px] text-bone-subtle">{item.step}</span>
                        <span className="text-xs text-bone truncate">{item.label}</span>
                      </div>
                      <span className="font-mono text-[10px] text-emeraldSignal/90 shrink-0">
                        {item.state}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Platform service strip */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-2">
              {[
                { icon: CreditCard, label: 'Stripe Billing', sub: 'Subscriptions' },
                { icon: Mail, label: 'Email Service', sub: 'Result Alerts' },
                { icon: Radio, label: 'Live Events', sub: 'Real-Time Sync' },
              ].map((svc) => {
                const Icon = svc.icon;
                return (
                  <div
                    key={svc.label}
                    className="rounded-lg border border-hairline bg-obsidian-950/80 px-3 py-2.5 flex items-center gap-2.5"
                  >
                    <Icon className="w-4 h-4 text-brass shrink-0" />
                    <div className="min-w-0">
                      <p className="text-[11px] font-medium text-bone truncate">{svc.label}</p>
                      <p className="font-mono text-[10px] text-bone-subtle truncate">{svc.sub}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="admin"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="space-y-4 my-auto"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emeraldSignal" />
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-bone">
                  Role-Based Access Control Matrix
                </span>
              </div>
              <span className="font-mono text-[10px] text-bone-subtle">3 Active Roles</span>
            </div>

            <div className="grid sm:grid-cols-3 gap-3">
              {[
                {
                  role: 'Admin',
                  accent: 'border-emeraldSignal/30',
                  perms: ['Provider management', 'Patient oversight', 'Subscription control', 'Platform analytics'],
                },
                {
                  role: 'Provider',
                  accent: 'border-brass/30',
                  perms: ['Assigned screenings', 'Result validation', 'Patient history', 'Session updates'],
                },
                {
                  role: 'Patient',
                  accent: 'border-hairlineStrong',
                  perms: ['Take vision tests', 'View own results', 'Manage profile', 'Email updates'],
                },
              ].map((card) => (
                <div
                  key={card.role}
                  className={`rounded-lg border ${card.accent} bg-obsidian-950/90 p-4 space-y-3`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-display text-sm font-semibold text-bone">
                      {card.role}
                    </span>
                    <Users className="w-3.5 h-3.5 text-bone-subtle" />
                  </div>
                  <ul className="space-y-2">
                    {card.perms.map((perm) => (
                      <li key={perm} className="flex items-center gap-2 text-[11.5px] text-bone-muted">
                        <CheckCircle2 className="w-3 h-3 text-emeraldSignal shrink-0" />
                        <span>{perm}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="rounded-md border border-hairline bg-obsidian-950/80 px-4 py-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
              <span className="text-bone-muted">
                Backend: <span className="text-bone">Node.js · Express · TypeScript · MongoDB</span>
              </span>
              <span className="text-emeraldSignal">Stripe + SMTP Integrated</span>
            </div>
          </motion.div>
        )}

        <div className="flex items-center justify-between gap-2 pt-3 border-t border-hairline font-mono text-[10px] text-bone-subtle">
          <span>Conceptual architecture preview</span>
          <span>Healthcare Screening Domain</span>
        </div>
      </div>
    </div>
  );
};
