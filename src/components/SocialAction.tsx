import { useState, useEffect } from 'react';
import { Github, Linkedin, Mail, ExternalLink, Info } from 'lucide-react';
import { profileConfig } from '../config/profile';

type SocialKind = 'github' | 'linkedin' | 'email';

interface SocialLinkProps {
  kind: SocialKind;
  variant?: 'icon' | 'pill' | 'row';
  className?: string;
}

const metaMap = {
  github: {
    label: 'GitHub',
    icon: Github,
    href: () => profileConfig.githubUrl.trim(),
    placeholder: profileConfig.githubPlaceholder,
  },
  linkedin: {
    label: 'LinkedIn',
    icon: Linkedin,
    href: () => profileConfig.linkedinUrl.trim(),
    placeholder: profileConfig.linkedinPlaceholder,
  },
  email: {
    label: 'Email',
    icon: Mail,
    href: () => (profileConfig.email.trim() ? `mailto:${profileConfig.email.trim()}` : ''),
    placeholder: profileConfig.emailPlaceholder,
  },
};

export const SocialLink = ({ kind, variant = 'pill', className = '' }: SocialLinkProps) => {
  const [showHint, setShowHint] = useState(false);
  const meta = metaMap[kind];
  const Icon = meta.icon;
  const href = meta.href();
  const isConfigured = Boolean(href);

  useEffect(() => {
    if (!showHint) return;
    const timer = window.setTimeout(() => setShowHint(false), 3200);
    return () => window.clearTimeout(timer);
  }, [showHint]);

  if (variant === 'row') {
    const content = (
      <div className="flex items-center justify-between gap-4 py-4 border-b border-hairline group transition-colors hover:border-hairlineStrong">
        <div className="flex items-center gap-3.5 min-w-0">
          <div className="w-9 h-9 rounded-md border border-hairline bg-obsidian-800 flex items-center justify-center text-bone-muted group-hover:text-emeraldSignal group-hover:border-emeraldSignal/30 transition-colors">
            <Icon className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <p className="text-xs font-mono uppercase tracking-[0.14em] text-bone-subtle">
              {meta.label}
            </p>
            <p className="text-sm text-bone truncate mt-0.5">
              {isConfigured ? (kind === 'email' ? profileConfig.email : href) : meta.placeholder}
            </p>
          </div>
        </div>
        {isConfigured ? (
          <ExternalLink className="w-4 h-4 text-bone-subtle group-hover:text-emeraldSignal transition-colors shrink-0" />
        ) : (
          <span className="text-[11px] font-mono px-2 py-0.5 rounded border border-hairline text-bone-subtle shrink-0">
            Editable
          </span>
        )}
      </div>
    );

    if (isConfigured) {
      return (
        <a
          href={href}
          target={kind === 'email' ? undefined : '_blank'}
          rel={kind === 'email' ? undefined : 'noopener noreferrer'}
          className={`block ${className}`}
        >
          {content}
        </a>
      );
    }

    return (
      <div className={`relative ${className}`}>
        <button
          type="button"
          onClick={() => setShowHint(true)}
          className="w-full text-left"
          aria-label={`${meta.label} placeholder — configure in client/src/config/profile.ts`}
        >
          {content}
        </button>
        {showHint && (
          <div className="mt-2 flex items-center gap-2 text-xs font-mono text-brass bg-obsidian-800 border border-brass/25 rounded px-3 py-2">
            <Info className="w-3.5 h-3.5 shrink-0" />
            <span>Set your {meta.label} link in client/src/config/profile.ts</span>
          </div>
        )}
      </div>
    );
  }

  const baseClass =
    variant === 'icon'
      ? 'inline-flex items-center justify-center w-9 h-9 rounded-md border border-hairline bg-obsidian-800 text-bone-muted hover:text-bone hover:border-hairlineStrong transition-colors shadow-sm'
      : 'inline-flex items-center gap-2 px-3.5 py-2 rounded-md border border-hairline bg-obsidian-800 text-sm text-bone-muted hover:text-bone hover:border-hairlineStrong transition-colors shadow-sm';

  if (isConfigured) {
    return (
      <a
        href={href}
        target={kind === 'email' ? undefined : '_blank'}
        rel={kind === 'email' ? undefined : 'noopener noreferrer'}
        aria-label={meta.label}
        className={`${baseClass} ${className}`}
      >
        <Icon className="w-4 h-4" />
        {variant === 'pill' && <span>{meta.label}</span>}
      </a>
    );
  }

  return (
    <div className={`relative inline-flex ${className}`}>
      <button
        type="button"
        onClick={() => setShowHint((prev) => !prev)}
        aria-label={`${meta.label} (editable in profile.ts)`}
        title={`${meta.label} — configure in profile.ts`}
        className={baseClass}
      >
        <Icon className="w-4 h-4" />
        {variant === 'pill' && <span>{meta.label}</span>}
      </button>
      {showHint && (
        <div
          role="status"
          className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 whitespace-nowrap rounded border border-hairlineStrong bg-obsidian-800 px-2.5 py-1.5 text-[11px] font-mono text-bone shadow-xl z-30"
        >
          Configure {meta.label} in <span className="text-emeraldSignal">profile.ts</span>
        </div>
      )}
    </div>
  );
};
