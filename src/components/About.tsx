import { Reveal } from './Reveal';
import { profileConfig } from '../config/profile';

const focusPoints = [
  {
    index: '01',
    title: 'Full-Stack MERN',
    body: 'End-to-end delivery from responsive React.js interfaces to typed Node.js & Express APIs.',
  },
  {
    index: '02',
    title: 'Backend Proficiency',
    body: 'Strong command over REST API design, authentication, RBAC, MongoDB, and SQL databases.',
  },
  {
    index: '03',
    title: 'Payment Systems',
    body: 'Hands-on integration with Stripe, Flutterwave, PayFast, and Authorize.Net payment flows.',
  },
];

export const About = () => {
  return (
    <section id="about" className="relative py-24 lg:py-32 border-t border-hairline bg-obsidian-800/45 dark:bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Editorial Portrait Column */}
          <Reveal className="lg:col-span-5 min-w-0 space-y-5">
            <p className="section-index">01 / About Me</p>

            <div className="relative rounded-2xl overflow-hidden border border-hairline bg-obsidian-800 shadow-editorial">
              <div className="aspect-[4/5] w-full overflow-hidden">
                <img
                  src={profileConfig.aboutPortraitPath}
                  alt="Kishan Gupta — Software Engineer"
                  className="w-full h-full object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
              <div className="px-5 py-4 flex items-center justify-between gap-3 border-t border-hairline bg-obsidian-800">
                <div>
                  <p className="font-display font-semibold text-sm text-bone leading-tight">
                    {profileConfig.name}
                  </p>
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-bone-subtle mt-1">
                    {profileConfig.title} · {profileConfig.experienceBadge}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] px-2.5 py-1 rounded-full bg-emeraldSignal/10 text-emeraldSignal border border-emeraldSignal/25">
                  <span className="w-1.5 h-1.5 rounded-full bg-emeraldSignal" />
                  MERN Stack
                </span>
              </div>
            </div>
            <p className="text-xs font-mono text-bone-subtle leading-relaxed">
              {profileConfig.education.degree} · {profileConfig.education.university},{' '}
              {profileConfig.education.location}
              <br />
              Job Location: {profileConfig.location}
            </p>
          </Reveal>

          {/* Editorial Bio Column */}
          <Reveal delay={0.08} className="lg:col-span-7 min-w-0 space-y-7 lg:pt-8">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold tracking-[-0.025em] text-bone leading-[1.12]">
              Engineering software built for{' '}
              <span className="font-editorial text-brass font-normal tracking-normal text-[1.1em]">
                real-world
              </span>{' '}
              reliability.
            </h2>

            <div className="space-y-5 text-base sm:text-[17px] leading-[1.78] text-bone-muted max-w-2xl">
              <p>
                I am a <span className="text-bone font-medium">Full-Stack / MERN Stack Developer</span>{' '}
                (Software Engineer) with 1.6+ years of professional web development experience,
                currently working at{' '}
                <span className="text-bone font-medium">{profileConfig.currentCompany}</span>.
              </p>
              <p>
                I build complete end-to-end applications using React.js, Node.js, Express.js, and
                TypeScript — with strong proficiency in backend engineering including scalable REST
                APIs, authentication systems, database architecture, and business logic.
              </p>
              <p>
                Throughout my journey, I have contributed to real-world healthcare platforms,
                freelancing marketplaces, and service-provider applications, as well as multi-gateway
                payment integrations across{' '}
                <span className="text-bone">Stripe, Flutterwave, PayFast, and Authorize.Net</span>.
              </p>
              <p className="text-bone font-medium">
                I believe in writing clean, maintainable code and building solutions that solve real
                business problems.
              </p>
            </div>

            <div className="pt-8 mt-8 border-t border-hairline grid sm:grid-cols-3 gap-7">
              {focusPoints.map((point) => (
                <div key={point.index} className="space-y-2">
                  <span className="font-mono text-[11px] font-medium text-emeraldSignal tracking-[0.14em]">
                    {point.index}
                  </span>
                  <h3 className="font-display text-base font-medium text-bone">{point.title}</h3>
                  <p className="text-sm leading-relaxed text-bone-subtle">{point.body}</p>
                </div>
              ))}
            </div>
            <p className="text-xs font-mono text-bone-subtle leading-relaxed">
              {profileConfig.education.degree} · {profileConfig.education.university}
              <br />
              {profileConfig.location}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
