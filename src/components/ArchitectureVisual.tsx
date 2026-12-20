import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ShieldCheck,
  Database,
  CreditCard,
  Radio,
  Mail,
  Server,
  Layers,
  Terminal,
} from 'lucide-react';

type InspectorTab = 'architecture' | 'handler' | 'schemas';

const tabs: { id: InspectorTab; label: string }[] = [
  { id: 'architecture', label: 'Architecture' },
  { id: 'handler', label: 'API Handler' },
  { id: 'schemas', label: 'Data Layer' },
];

export const ArchitectureVisual = () => {
  const [activeTab, setActiveTab] = useState<InspectorTab>('architecture');

  return (
    <div className="console-surface relative rounded-xl border border-hairline bg-obsidian-850 overflow-hidden">
      {/* Subtle architectural corner marks */}
      <span className="pointer-events-none absolute top-2.5 left-2.5 text-[10px] font-mono text-bone-subtle/40 select-none">
        +
      </span>
      <span className="pointer-events-none absolute top-2.5 right-2.5 text-[10px] font-mono text-bone-subtle/40 select-none">
        +
      </span>

      {/* Console Top Bar */}
      <div className="flex items-center justify-between gap-2 px-4 py-3 border-b border-hairline bg-obsidian-900/90">
        <div className="flex items-center gap-2 min-w-0">
          <Terminal className="w-3.5 h-3.5 text-emeraldSignal shrink-0" />
          <span className="font-mono text-[11px] text-bone-muted truncate">
            system.blueprint / kishan-fullstack
          </span>
        </div>
        <div className="flex items-center gap-1.5 shrink-0">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emeraldSignal opacity-50" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emeraldSignal" />
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-emeraldSignal">
            REST / TS
          </span>
        </div>
      </div>

      {/* Mode Switcher Tabs */}
      <div className="flex items-center overflow-x-auto border-b border-hairline px-2 bg-obsidian-900/40">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`relative shrink-0 whitespace-nowrap px-3 sm:px-3.5 py-2.5 font-mono text-[11px] tracking-wide transition-colors ${
                isActive ? 'text-bone' : 'text-bone-subtle hover:text-bone-muted'
              }`}
            >
              {tab.label}
              {isActive && (
                <motion.span
                  layoutId="arch-tab-line"
                  className="absolute inset-x-2 bottom-0 h-[1.5px] bg-emeraldSignal"
                  transition={{ type: 'spring', stiffness: 450, damping: 34 }}
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Panel Body */}
      <div className="p-5 sm:p-6 min-h-[340px] flex flex-col justify-between bg-arch-dots">
        {activeTab === 'architecture' && (
          <motion.div
            key="architecture"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="space-y-4 my-auto"
          >
            {/* Layer 1: Client */}
            <div className="flex items-center justify-between gap-3 rounded-lg border border-hairline bg-obsidian-900/95 px-4 py-3">
              <div className="flex items-center gap-3">
                <Layers className="w-4 h-4 text-bone-muted" />
                <div>
                  <p className="text-xs font-medium text-bone">Client Applications</p>
                  <p className="font-mono text-[11px] text-bone-subtle">
                    React.js · Web Portals · Admin Panels
                  </p>
                </div>
              </div>
              <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-white/[0.04] border border-hairline text-bone-muted">
                HTTPS
              </span>
            </div>

            {/* Connector */}
            <div className="flex justify-center">
              <div className="relative h-5 w-px bg-hairlineStrong overflow-hidden">
                <motion.span
                  animate={{ y: [-6, 22] }}
                  transition={{ duration: 1.6, repeat: Infinity, ease: 'linear' }}
                  className="absolute left-[-1.5px] w-1 h-2.5 rounded-full bg-emeraldSignal"
                />
              </div>
            </div>

            {/* Layer 2: Auth & API Gateway */}
            <div className="grid sm:grid-cols-2 gap-3">
              <div className="rounded-lg border border-emeraldSignal/25 bg-obsidian-900/95 px-3.5 py-3">
                <div className="flex items-center gap-2 mb-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-emeraldSignal" />
                  <p className="text-xs font-medium text-bone">Auth &amp; RBAC</p>
                </div>
                <p className="font-mono text-[10px] text-bone-subtle leading-relaxed">
                  JWT Verification · Role Guards (Admin / Provider / User)
                </p>
              </div>
              <div className="rounded-lg border border-hairlineStrong bg-obsidian-900/95 px-3.5 py-3">
                <div className="flex items-center gap-2 mb-1">
                  <Server className="w-3.5 h-3.5 text-brass" />
                  <p className="text-xs font-medium text-bone">Express + TypeScript</p>
                </div>
                <p className="font-mono text-[10px] text-bone-subtle leading-relaxed">
                  Validation · Domain Logic · REST Controllers
                </p>
              </div>
            </div>

            {/* Connector */}
            <div className="flex justify-around px-10">
              {[0, 0.4, 0.8].map((delay) => (
                <div key={delay} className="relative h-5 w-px bg-hairlineStrong overflow-hidden">
                  <motion.span
                    animate={{ y: [-6, 22] }}
                    transition={{ duration: 1.8, delay, repeat: Infinity, ease: 'linear' }}
                    className="absolute left-[-1.5px] w-1 h-2.5 rounded-full bg-bone/60"
                  />
                </div>
              ))}
            </div>

            {/* Layer 3: Persistence & Integrations */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {[
                { icon: Database, title: 'MongoDB', sub: 'Mongoose' },
                { icon: Database, title: 'PostgreSQL', sub: 'MS SQL' },
                { icon: CreditCard, title: 'Payments', sub: '4 Gateways' },
                { icon: Radio, title: 'Socket.IO', sub: 'SMTP Mail' },
              ].map((node) => {
                const Icon = node.icon;
                return (
                  <div
                    key={node.title}
                    className="rounded-md border border-hairline bg-obsidian-900/95 px-3 py-2.5"
                  >
                    <Icon className="w-3.5 h-3.5 text-bone-muted mb-1.5" />
                    <p className="text-[11px] font-medium text-bone leading-tight">{node.title}</p>
                    <p className="font-mono text-[10px] text-bone-subtle mt-0.5">{node.sub}</p>
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}

        {activeTab === 'handler' && (
          <motion.pre
            key="handler"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="font-mono text-[10.5px] sm:text-[11.5px] leading-[1.7] text-bone-muted overflow-x-auto bg-obsidian-900/95 border border-hairline rounded-lg p-3.5 sm:p-4 my-auto"
          >
            <code>
              <span className="text-bone-subtle">// Express + TypeScript RBAC route pattern</span>
              {'\n'}
              <span className="text-emeraldSignal">router</span>.post(
              {'\n'}
              {'  '}
              <span className="text-brass">&apos;/screenings/:id/result&apos;</span>,
              {'\n'}
              {'  '}authenticateJWT,
              {'\n'}
              {'  '}authorizeRoles([<span className="text-brass">&apos;admin&apos;</span>,{' '}
              <span className="text-brass">&apos;provider&apos;</span>]),
              {'\n'}
              {'  '}validateBody(resultSchema),
              {'\n'}
              {'  '}<span className="text-emeraldSignal">async</span> (req, res, next) =&gt; {'{'}
              {'\n'}
              {'    '}<span className="text-emeraldSignal">try</span> {'{'}
              {'\n'}
              {'      '}const record = <span className="text-emeraldSignal">await</span>{' '}
              screeningService.recordResult(req.params.id, req.body);
              {'\n'}
              {'      '}<span className="text-emeraldSignal">await</span>{' '}
              mailService.notifyPatient(record.patientId);
              {'\n'}
              {'      '}return res.status(200).json({'{ ok: true, data: record }'});
              {'\n'}
              {'    }'} <span className="text-emeraldSignal">catch</span> (err) {'{'}
              {'\n'}
              {'      '}return next(err);
              {'\n'}
              {'    }'}
              {'\n'}
              {'  }'}
              {'\n'}
              );
            </code>
          </motion.pre>
        )}

        {activeTab === 'schemas' && (
          <motion.div
            key="schemas"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="space-y-3 my-auto"
          >
            {[
              {
                name: 'ScreeningSession',
                store: 'MongoDB / Mongoose',
                fields: ['patientId', 'providerId', 'status', 'results', 'createdAt'],
              },
              {
                name: 'MarketplaceJob',
                store: 'Document / Relational',
                fields: ['clientId', 'scope', 'quotations[]', 'awardedProvider'],
              },
              {
                name: 'VendorQuoteRequest',
                store: 'SQL / MongoDB',
                fields: ['categoryId', 'vendorId', 'ratingCriteria', 'quoteStatus'],
              },
            ].map((model) => (
              <div
                key={model.name}
                className="rounded-lg border border-hairline bg-obsidian-900/95 p-3.5"
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="font-mono text-xs font-medium text-bone">{model.name}</span>
                  <span className="font-mono text-[10px] text-emeraldSignal">{model.store}</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {model.fields.map((field) => (
                    <span
                      key={field}
                      className="font-mono text-[10px] px-2 py-0.5 rounded bg-white/[0.04] border border-hairline text-bone-muted"
                    >
                      {field}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </motion.div>
        )}

        {/* Footer telemetry bar */}
        <div className="mt-5 pt-3 border-t border-hairline flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] text-bone-subtle">
          <span className="inline-flex items-center gap-1.5">
            <Mail className="w-3 h-3 text-emeraldSignal/80" />
            Stripe · Flutterwave · PayFast · Authorize.Net
          </span>
          <span>Illustrative architecture schematic</span>
        </div>
      </div>
    </div>
  );
};
