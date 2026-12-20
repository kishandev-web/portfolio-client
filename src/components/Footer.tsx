import { navLinks } from '../data/portfolio';
import { profileConfig } from '../config/profile';
import { KGMonogram } from './Navbar';
import { SocialLink } from './SocialAction';

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-hairline bg-obsidian-950">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-8 border-b border-hairline">
          <a href="#home" className="inline-flex items-center gap-3 w-fit">
            <KGMonogram className="w-9 h-9" />
            <div>
              <p className="font-display font-semibold text-base text-bone leading-tight">
                {profileConfig.name}
              </p>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-bone-subtle mt-0.5">
                {profileConfig.title}
              </p>
            </div>
          </a>

          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-2">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm text-bone-muted hover:text-bone transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <SocialLink kind="github" variant="icon" />
            <SocialLink kind="linkedin" variant="icon" />
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-bone-subtle">
          <p>
            &copy; {currentYear} {profileConfig.name}. All rights reserved.
          </p>
          <p className="font-mono text-[11px]">{profileConfig.locationLabel}</p>
        </div>
      </div>
    </footer>
  );
};
