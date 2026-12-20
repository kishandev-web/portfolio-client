import { Briefcase, Calendar, Check, GraduationCap, MapPin, ArrowDown } from 'lucide-react';
import { experiences } from '../data/portfolio';
import { profileConfig } from '../config/profile';
import { Reveal } from './Reveal';

export const Experience = () => {
  return (
    <section
      id="experience"
      className="relative py-20 sm:py-24 lg:py-32 border-t border-hairline bg-obsidian-850 overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16">
          {/* Left Summary Column */}
          <Reveal className="lg:col-span-4 min-w-0 space-y-6">
            <div className="space-y-4">
              <p className="section-index">04 / Experience</p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-bone leading-[1.12]">
                Professional engineering timeline
              </h2>
              <p className="text-sm text-bone-muted leading-relaxed">
                From a 3-month internship to a full-time Software Engineer role at{' '}
                <span className="text-bone font-medium">{profileConfig.currentCompany}</span>.
              </p>
            </div>

            <div className="pt-4 border-t border-hairline space-y-1.5 font-mono text-xs text-bone-muted">
              <p>
                Total Experience: <span className="text-bone font-medium">1.6+ Years</span>
              </p>
              <p>
                Job Location: <span className="text-bone font-medium">{profileConfig.location}</span>
              </p>
              <p>
                Status: <span className="text-emeraldSignal font-medium">Currently Employed</span>
              </p>
            </div>

            {/* Education Card */}
            <div className="surface-panel rounded-xl p-5 space-y-3">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-md bg-emeraldSignal/10 border border-emeraldSignal/25 flex items-center justify-center text-emeraldSignal shrink-0">
                  <GraduationCap className="w-4 h-4" />
                </div>
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-bone-subtle">
                  Education
                </p>
              </div>
              <div>
                <h3 className="font-display text-base font-semibold text-bone leading-snug">
                  {profileConfig.education.degree}
                </h3>
                <p className="text-sm text-bone-muted mt-0.5">
                  {profileConfig.education.university}
                </p>
              </div>
              <div className="pt-2 border-t border-hairline flex items-start gap-2 text-xs text-bone-subtle">
                <MapPin className="w-3.5 h-3.5 text-brass shrink-0 mt-0.5" />
                <span>{profileConfig.education.location}</span>
              </div>
            </div>
          </Reveal>

          {/* Right Vertical Timeline Column (Internship → Full-Time) */}
          <div className="lg:col-span-8 min-w-0">
            <div className="relative pl-6 sm:pl-10 border-l border-hairlineStrong space-y-6 sm:space-y-8">
              {experiences.map((exp, idx) => {
                const isCurrent = exp.id === 'software-engineer';
                return (
                  <Reveal key={exp.id} delay={idx * 0.08} className="relative min-w-0">
                    {/* Timeline node */}
                    <span
                      className={`absolute -left-[31px] sm:-left-[47px] top-6 w-3.5 h-3.5 rounded-full bg-obsidian border-2 ${
                        isCurrent ? 'border-emeraldSignal' : 'border-brass'
                      }`}
                    />

                    {/* Subtle transition marker right before converted full-time role */}
                    {isCurrent && (
                      <div className="mb-3 inline-flex items-center gap-1.5 font-mono text-[11px] text-emeraldSignal">
                        <ArrowDown className="w-3.5 h-3.5 shrink-0" />
                        <span>Converted to full-time role at {profileConfig.currentCompany}</span>
                      </div>
                    )}

                    <div className="surface-panel rounded-xl p-5 sm:p-8 space-y-5 sm:space-y-6">
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                        <div className="space-y-1.5 min-w-0">
                          <h3 className="font-display text-lg sm:text-2xl font-semibold text-bone tracking-tight break-words">
                            {exp.role}
                          </h3>
                          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-sm text-bone-muted">
                            <span className="inline-flex items-center gap-1.5">
                              <Briefcase
                                className={`w-3.5 h-3.5 shrink-0 ${
                                  isCurrent ? 'text-emeraldSignal' : 'text-brass'
                                }`}
                              />
                              <span>{exp.companyPlaceholder}</span>
                            </span>
                            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-bone-subtle">
                              <Calendar className="w-3.5 h-3.5 shrink-0" />
                              <span>{exp.periodPlaceholder}</span>
                            </span>
                          </div>
                        </div>

                        <span
                          className={`self-start shrink-0 font-mono text-xs px-3 py-1 rounded-full border ${
                            isCurrent
                              ? 'border-emeraldSignal/30 bg-emeraldSignal/10 text-emeraldSignal'
                              : 'border-brass/30 bg-brass/10 text-brass'
                          }`}
                        >
                          {exp.durationLabel}
                        </span>
                      </div>

                      <p className="text-sm sm:text-[15px] leading-relaxed text-bone-muted">
                        {exp.summary}
                      </p>

                      <div className="pt-4 border-t border-hairline">
                        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-bone-subtle mb-3.5">
                          {isCurrent ? 'Core Responsibilities' : 'Key Focus Areas'}
                        </p>
                        <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-2.5">
                          {exp.responsibilities.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2.5 text-sm leading-relaxed text-bone/90 min-w-0"
                            >
                              <Check
                                className={`w-4 h-4 shrink-0 mt-0.5 ${
                                  isCurrent ? 'text-emeraldSignal' : 'text-brass'
                                }`}
                              />
                              <span className="break-words">{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="pt-4 border-t border-hairline flex flex-wrap gap-2">
                        {exp.stack.map((tech) => (
                          <span
                            key={tech}
                            className="font-mono text-[11px] px-2.5 py-1 rounded bg-obsidian-700 border border-hairline text-bone-muted"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
