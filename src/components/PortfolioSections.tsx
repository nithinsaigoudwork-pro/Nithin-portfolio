import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCES,
  PORTFOLIO_LINKS,
  PROJECTS,
  SKILL_GROUPS,
} from '../data/portfolio';
import { ProjectMockup } from './ProjectMockup';
import { Reveal } from './Reveal';

export function PortfolioSections() {
  return (
    <div className="relative z-10 bg-[#f7f7f5] text-black">
      {/* 1. ABOUT ME */}
      <section
        id="about"
        className="scroll-mt-24 px-5 sm:px-8 md:px-10 py-24 sm:py-32 max-w-6xl mx-auto border-t border-black/10"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-4">
            <Reveal>
              <span className="text-[12px] uppercase tracking-[0.14em] text-black/50 block mb-3">
                01 / About Me
              </span>
              <h2 className="font-heading text-[32px] sm:text-[42px] leading-[1.08] tracking-tight text-black">
                Engineering clarity from the inside out.
              </h2>
            </Reveal>
          </div>

          <div className="lg:col-span-8 space-y-6">
            <Reveal delayMs={100}>
              <p className="text-[20px] sm:text-[24px] leading-[1.4] text-black">
                I&apos;m Nithin Sai Pachimatla, a B.Tech Computer Science student at
                Oriental University, graduating in 2028.
              </p>
            </Reveal>
            <Reveal delayMs={180}>
              <p className="text-[16px] sm:text-[18px] leading-[1.6] text-black/75 max-w-2xl">
                I focus on full-stack web development—building responsive interfaces,
                structured backend APIs, and practical applications that solve real
                problems with clean architecture and thoughtful motion.
              </p>
            </Reveal>

            <Reveal delayMs={240}>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 pt-6 border-t border-black/10">
                <div>
                  <div className="text-[12px] uppercase tracking-[0.1em] text-black/45 mb-1">
                    University
                  </div>
                  <div className="font-heading text-[16px] text-black">
                    Oriental University
                  </div>
                </div>
                <div>
                  <div className="text-[12px] uppercase tracking-[0.1em] text-black/45 mb-1">
                    Degree
                  </div>
                  <div className="font-heading text-[16px] text-black">B.Tech CSE</div>
                </div>
                <div>
                  <div className="text-[12px] uppercase tracking-[0.1em] text-black/45 mb-1">
                    Graduation
                  </div>
                  <div className="font-heading text-[16px] text-black">2028</div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 2. PROJECTS */}
      <section
        id="projects"
        className="scroll-mt-24 px-5 sm:px-8 md:px-10 py-24 sm:py-32 max-w-6xl mx-auto border-t border-black/10"
      >
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-14">
            <div>
              <span className="text-[12px] uppercase tracking-[0.14em] text-black/50 block mb-3">
                02 / Selected Projects
              </span>
              <h2 className="font-heading text-[32px] sm:text-[42px] leading-[1.08] tracking-tight text-black">
                Practical full-stack builds.
              </h2>
            </div>
            <p className="text-[15px] text-black/60 max-w-sm">
              Applications engineered with the MERN stack, clean APIs, and responsive
              editorial interfaces.
            </p>
          </div>
        </Reveal>

        <div className="space-y-10">
          {PROJECTS.map((project, index) => (
            <Reveal key={project.id} delayMs={index * 90} yOffset={28}>
              <article className="group grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 bg-white border border-black/10 rounded-3xl p-5 sm:p-8 transition-all duration-500 hover:border-black/25 hover:shadow-[0_20px_60px_-30px_rgba(0,0,0,0.12)]">
                <div className="lg:col-span-6 rounded-2xl overflow-hidden border border-black/10 min-h-[240px] sm:min-h-[280px] transition-transform duration-500 group-hover:scale-[1.01]">
                  <ProjectMockup variant={project.previewVariant} />
                </div>

                <div className="lg:col-span-6 flex flex-col justify-between gap-6 py-1">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-4">
                      <span className="text-[12px] font-mono text-black/45">
                        {project.index}
                      </span>
                      <span className="text-[12px] uppercase tracking-[0.1em] text-black/50">
                        Full-Stack
                      </span>
                    </div>

                    <div>
                      <h3 className="font-heading text-[24px] sm:text-[28px] leading-[1.15] tracking-tight text-black">
                        {project.title}
                      </h3>
                      <p className="text-[15px] text-black/60 mt-1">{project.subtitle}</p>
                    </div>

                    <p className="text-[15px] sm:text-[16px] leading-[1.6] text-black/75">
                      {project.description}
                    </p>

                    <ul className="space-y-1.5 pt-1">
                      {project.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="text-[14px] text-black/70 flex items-center gap-2.5"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-black/40 shrink-0" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap gap-2 pt-4 border-t border-black/10">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="inline-flex items-center bg-[#f7f7f5] text-black border border-black/10 rounded-full text-[13px] px-3.5 py-1"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 3. TECHNICAL SKILLS */}
      <section
        id="skills"
        className="scroll-mt-24 px-5 sm:px-8 md:px-10 py-24 sm:py-32 max-w-6xl mx-auto border-t border-black/10"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          <div className="lg:col-span-4">
            <Reveal>
              <span className="text-[12px] uppercase tracking-[0.14em] text-black/50 block mb-3">
                03 / Technical Skills
              </span>
              <h2 className="font-heading text-[32px] sm:text-[42px] leading-[1.08] tracking-tight text-black">
                Core stack &amp; languages.
              </h2>
            </Reveal>
          </div>

          <div className="lg:col-span-8 divide-y divide-black/10 border-t border-b border-black/10">
            {SKILL_GROUPS.map((group, index) => (
              <Reveal key={group.category} delayMs={index * 80}>
                <div className="py-6 sm:py-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <h3 className="font-heading text-[18px] sm:text-[20px] text-black shrink-0">
                    {group.category}
                  </h3>
                  <div className="flex flex-wrap gap-2 sm:justify-end">
                    {group.items.map((skill) => (
                      <span
                        key={skill}
                        className="inline-flex items-center bg-white text-black border border-black/12 rounded-full text-[14px] px-4 py-1.5 hover:bg-black hover:text-white transition-colors duration-200"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. EXPERIENCE */}
      <section
        id="experience"
        className="scroll-mt-24 px-5 sm:px-8 md:px-10 py-24 sm:py-32 max-w-6xl mx-auto border-t border-black/10"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          <div className="lg:col-span-4">
            <Reveal>
              <span className="text-[12px] uppercase tracking-[0.14em] text-black/50 block mb-3">
                04 / Experience
              </span>
              <h2 className="font-heading text-[32px] sm:text-[42px] leading-[1.08] tracking-tight text-black">
                Applied learning &amp; hackathons.
              </h2>
            </Reveal>
          </div>

          <div className="lg:col-span-8 divide-y divide-black/10 border-t border-b border-black/10">
            {EXPERIENCES.map((exp, index) => (
              <Reveal key={exp.organization} delayMs={index * 85}>
                <div className="py-7 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-start">
                  <div className="sm:col-span-5 space-y-1">
                    <span className="text-[12px] font-mono text-black/45 block">
                      {exp.index} · {exp.type}
                    </span>
                    <h3 className="font-heading text-[21px] text-black">
                      {exp.organization}
                    </h3>
                    <p className="text-[14px] text-black/60">{exp.role}</p>
                  </div>
                  <p className="sm:col-span-7 text-[15px] sm:text-[16px] leading-[1.6] text-black/75">
                    {exp.summary}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CERTIFICATIONS & 6. EDUCATION */}
      <section
        id="credentials"
        className="scroll-mt-24 px-5 sm:px-8 md:px-10 py-24 sm:py-32 max-w-6xl mx-auto border-t border-black/10"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-14">
          {/* Certifications */}
          <div id="certifications" className="scroll-mt-24">
            <Reveal>
              <span className="text-[12px] uppercase tracking-[0.14em] text-black/50 block mb-3">
                05 / Certifications
              </span>
              <h2 className="font-heading text-[28px] sm:text-[34px] leading-[1.1] tracking-tight text-black mb-8">
                Verified foundations.
              </h2>
            </Reveal>

            <div className="divide-y divide-black/10 border-t border-b border-black/10">
              {CERTIFICATIONS.map((cert, index) => (
                <Reveal key={cert.title} delayMs={index * 75}>
                  <div className="py-5 flex items-baseline justify-between gap-4">
                    <div>
                      <div className="text-[12px] uppercase tracking-[0.1em] text-black/45 mb-1">
                        {cert.issuer}
                      </div>
                      <h3 className="font-heading text-[18px] text-black">
                        {cert.title}
                      </h3>
                    </div>
                    <span className="text-[12px] font-mono text-black/40 shrink-0">
                      {cert.index}
                    </span>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Education */}
          <div id="education" className="scroll-mt-24">
            <Reveal>
              <span className="text-[12px] uppercase tracking-[0.14em] text-black/50 block mb-3">
                06 / Education
              </span>
              <h2 className="font-heading text-[28px] sm:text-[34px] leading-[1.1] tracking-tight text-black mb-8">
                Academic background.
              </h2>
            </Reveal>

            <div className="divide-y divide-black/10 border-t border-b border-black/10">
              {EDUCATION.map((edu, index) => (
                <Reveal key={edu.institution} delayMs={index * 75}>
                  <div className="py-5 flex items-baseline justify-between gap-4">
                    <div>
                      <h3 className="font-heading text-[18px] text-black">
                        {edu.institution}
                      </h3>
                      <p className="text-[14px] text-black/70 mt-0.5">
                        {edu.credential}
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <div className="font-heading text-[16px] text-black">
                        {edu.year}
                      </div>
                      <div className="text-[13px] text-black/55">{edu.metric}</div>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. CONTACT */}
      <section
        id="contact"
        className="scroll-mt-24 px-5 sm:px-8 md:px-10 py-24 sm:py-32 max-w-6xl mx-auto border-t border-black/10"
      >
        <Reveal>
          <div className="max-w-3xl space-y-6">
            <span className="text-[12px] uppercase tracking-[0.14em] text-black/50 block">
              07 / Contact
            </span>
            <h2 className="font-heading text-[34px] sm:text-[48px] leading-[1.06] tracking-tight text-black">
              Let&apos;s build something thoughtful together.
            </h2>
            <p className="text-[16px] sm:text-[18px] leading-[1.6] text-black/70 max-w-xl">
              Open to full-stack development internships, collaborative software projects,
              and technical conversations.
            </p>

            <div className="flex flex-wrap gap-2.5 pt-2">
              {PORTFOLIO_LINKS.email ? (
                <a
                  href={`mailto:${PORTFOLIO_LINKS.email}`}
                  className="inline-flex items-center justify-center bg-black text-white rounded-full text-[14px] sm:text-[15px] px-5 py-2 hover:bg-black/80 transition-colors"
                >
                  {PORTFOLIO_LINKS.email}
                </a>
              ) : (
                <span
                  title="Add your email in src/data/portfolio.ts"
                  className="inline-flex items-center justify-center bg-white text-black border border-black/15 rounded-full text-[14px] sm:text-[15px] px-5 py-2"
                >
                  Email
                </span>
              )}

              {PORTFOLIO_LINKS.github ? (
                <a
                  href={PORTFOLIO_LINKS.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center bg-white text-black border border-black/15 rounded-full text-[14px] sm:text-[15px] px-5 py-2 hover:bg-black hover:text-white transition-colors"
                >
                  GitHub
                </a>
              ) : (
                <span
                  title="Add your GitHub URL in src/data/portfolio.ts"
                  className="inline-flex items-center justify-center bg-white text-black border border-black/15 rounded-full text-[14px] sm:text-[15px] px-5 py-2"
                >
                  GitHub
                </span>
              )}

              {PORTFOLIO_LINKS.linkedin ? (
                <a
                  href={PORTFOLIO_LINKS.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center bg-white text-black border border-black/15 rounded-full text-[14px] sm:text-[15px] px-5 py-2 hover:bg-black hover:text-white transition-colors"
                >
                  LinkedIn
                </a>
              ) : (
                <span
                  title="Add your LinkedIn URL in src/data/portfolio.ts"
                  className="inline-flex items-center justify-center bg-white text-black border border-black/15 rounded-full text-[14px] sm:text-[15px] px-5 py-2"
                >
                  LinkedIn
                </span>
              )}
            </div>
          </div>
        </Reveal>

        <footer className="mt-24 pt-8 border-t border-black/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[13px] text-black/50">
          <span>Nithin Sai Pachimatla · Portfolio</span>
          <span>B.Tech CSE · Oriental University (2028)</span>
        </footer>
      </section>
    </div>
  );
}
