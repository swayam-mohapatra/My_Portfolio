import React, { useEffect } from 'react'
import Header from './component/Header.jsx'
import HeroSection from './component/HeroSection.jsx'
import AOS from 'aos'
import 'aos/dist/aos.css'

const contact = {
  phone: '+91 8598001663',
  email: 'swayam.mohapatra123@gmail.com',
  github: 'github.com/swayam-mohapatra',
  linkedin: 'www.linkedin.com/in/swayam-mohapatra-114923330/',
  leetcode: 'leetcode.com/u/swayam85980',
}

const education = [
  {
    title: 'B.Tech, Computer Science',
    institution: 'Silicon University, Bhubaneswar',
    period: '2023 - 2027',
    note: 'CGPA: 7.97 (Till 6th Sem)',
  },
  {
    title: 'Higher Secondary (Science)',
    institution: 'SSVM Nilakanthanagar, Bhubaneswar',
    period: '2021 - 2023',
    note: 'Percentage: 84%',
  },
  {
    title: 'Secondary Education (10th)',
    institution: 'SVM Keshabdham, Cuttack',
    period: '2016 - 2021',
    note: 'Percentage: 94%',
  },
]

const skills = [
  {
    title: 'Languages',
    items: ['C', 'JavaScript (ES6+)', 'Python'],
  },
  {
    title: 'Frontend',
    items: ['React.js (Hooks, State Management)', 'HTML5', 'CSS3', 'Responsive Design'],
  },
  {
    title: 'Backend',
    items: ['Node.js', 'Express.js', 'RESTful APIs', 'JWT Authentication'],
  },
  {
    title: 'Databases',
    items: ['MongoDB (Schema Design)', 'SQL', 'Oracle SQL', 'Query Optimization'],
  },
  {
    title: 'Cloud & Tools',
    items: ['Microsoft Azure', 'App Services', 'Virtual Networks', 'Git/GitHub'],
  },
]

const codingProfile = {
  problems: '223+',
  rate: '53%',
  rank: '699,027',
}

const experience = [
  {
    title: 'Cloud Computing Intern',
    company: 'Ingenious Tech',
    period: 'June 2025 - July 2025',
    bullets: [
      'Deployed and maintained responsive web applications on Microsoft Azure with scalable, cost-efficient cloud hosting.',
      'Configured App Services, Storage Accounts, and Virtual Networks while managing monitoring and infrastructure troubleshooting.',
    ],
  },
  {
    title: 'Frontend Development Intern',
    company: 'Squbix Digital',
    period: 'June 2024 - July 2024',
    bullets: [
      'Built responsive, mobile-first user interfaces using HTML5, CSS3, and vanilla JavaScript.',
      'Collaborated with design and product teams to implement interactive components and optimize front-end performance.',
    ],
  },
]

const projects = [
  {
    title: 'Hotel Management System',
    tech: 'MERN Stack — MongoDB, Express.js, React.js, Node.js',
    bullets: [
      'Architected a full-stack hotel management platform with room booking, secure authentication, reservation management, and an admin dashboard.',
      'Built secure RESTful APIs with JWT authentication, validation, centralized error handling, and request logging.',
      'Designed optimized MongoDB schema and responsive React UI for efficient reservation workflows.',
    ],
  },
  {
    title: 'Azure Cloud Web Hosting Project',
    tech: 'Microsoft Azure, HTML5, CSS3, JavaScript',
    bullets: [
      'Deployed a responsive calculator app on Azure App Services with SSL and domain configuration.',
      'Managed Azure infrastructure settings and configured application monitoring for uptime and security.',
    ],
  },
]

export const App = () => {
  useEffect(() => {
    AOS.init({ duration: 900, once: true, offset: 80 })
  }, [])

  return (
    <div className="relative overflow-x-hidden min-h-screen bg-[#090707] text-slate-100">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(239,68,68,0.14),transparent_18%),radial-gradient(circle_at_80%_20%,_rgba(248,113,113,0.08),transparent_22%),linear-gradient(180deg,rgba(10,8,10,0.96),rgba(6,4,6,0.92))] opacity-95" />
      <div className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(45deg,rgba(255,255,255,0.02)_0,rgba(255,255,255,0)_6px)]" />

      <Header />
      <main className="relative z-10 pt-16">
        <HeroSection />

        <section id="about" data-aos="fade-up" className="section-section mx-auto max-w-6xl px-6 py-20 lg:px-8 flex flex-col justify-center">
          <div className="mb-8 flex items-center gap-3">
            <span className="h-3 w-3 rounded-full bg-red-500" />
            <h2 className="text-3xl font-bold text-white">About</h2>
          </div>
          <div className="rounded-[32px] bg-[#0b0a0b]/70 p-10 ring-1 ring-red-500/10 shadow-[0_24px_80px_-60px_rgba(239,68,68,0.5)]">
            <p className="max-w-3xl leading-8 text-slate-300">
              Results-driven Full Stack Developer with hands-on expertise in MERN stack development, RESTful API design, and Microsoft Azure cloud deployment.
              Proven ability to architect scalable web applications, optimize database performance, and implement secure authentication systems.
              Strong algorithmic problem-solving foundation with 220+ LeetCode problems solved at a 53% acceptance rate.
              Passionate about building production-ready solutions with polished UX, modern architecture, and cloud-first infrastructure.
            </p>
          </div>
        </section>

        <section id="skills" data-aos="fade-up" className="section-section mx-auto max-w-6xl px-6 py-20 lg:px-8">
          <div className="mb-8 flex items-center gap-3">
            <span className="h-3 w-3 rounded-full bg-red-500" />
            <h2 className="text-3xl font-bold text-white">Skills</h2>
          </div>
          <div className="flex flex-col gap-6 lg:flex-row lg:flex-wrap lg:items-start">
            {skills.map((skill) => (
              <div key={skill.title} className="min-w-[260px] flex-1 space-y-4 rounded-[28px] bg-[#0c090b]/80 p-8 ring-1 ring-red-500/10">
                <div className="text-sm uppercase tracking-[0.35em] text-red-300">{skill.title}</div>
                <div className="grid gap-3 text-slate-300 text-sm leading-7">
                  {skill.items.map((item) => (
                    <div key={item} className="flex gap-3">
                      <span className="mt-1 h-2.5 w-2.5 rounded-full bg-red-500" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="coding" data-aos="fade-up" className="section-section mx-auto max-w-6xl px-6 py-20 lg:px-8 flex flex-col justify-center">
          <div className="mb-8 flex items-center gap-3">
            <span className="h-3 w-3 rounded-full bg-red-500" />
            <h2 className="text-3xl font-bold text-white">Coding Profile</h2>
          </div>
          <div className="grid gap-6 lg:grid-cols-3">
            <div className="rounded-[28px] bg-[#0c090b]/80 p-8 text-center ring-1 ring-red-500/10">
              <div className="text-xs uppercase tracking-[0.35em] text-red-300">Problems Solved</div>
              <div className="mt-4 text-4xl font-semibold text-white">{codingProfile.problems}</div>
            </div>
            <div className="rounded-[28px] bg-[#0c090b]/80 p-8 text-center ring-1 ring-red-500/10">
              <div className="text-xs uppercase tracking-[0.35em] text-red-300">Acceptance Rate</div>
              <div className="mt-4 text-4xl font-semibold text-white">{codingProfile.rate}</div>
            </div>
            <div className="rounded-[28px] bg-[#0c090b]/80 p-8 text-center ring-1 ring-red-500/10">
              <div className="text-xs uppercase tracking-[0.35em] text-red-300">Global Rank</div>
              <div className="mt-4 text-4xl font-semibold text-white">{codingProfile.rank}</div>
            </div>
          </div>
        </section>

        <section id="projects" data-aos="fade-up" className="section-section mx-auto max-w-6xl px-6 py-20 lg:px-8">
          <div className="mb-8 flex items-center gap-3">
            <span className="h-3 w-3 rounded-full bg-red-500" />
            <h2 className="text-3xl font-bold text-white">Projects</h2>
          </div>
          <div className="space-y-8">
            {projects.map((project) => (
              <div key={project.title} className="rounded-[28px] bg-[#0c090b]/80 p-8 ring-1 ring-red-500/10">
                <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                  <div>
                    <h3 className="text-2xl font-semibold text-white">{project.title}</h3>
                    <p className="mt-2 text-sm uppercase tracking-[0.25em] text-red-300">{project.tech}</p>
                  </div>
                  <div className="text-sm text-slate-400">Production-level deployment and backend orchestration.</div>
                </div>
                <ul className="mt-6 grid gap-3 text-slate-300 text-sm leading-7">
                  {project.bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-3">
                      <span className="mt-1 h-2.5 w-2.5 rounded-full bg-red-500" />
                      {bullet}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section id="experience" data-aos="fade-up" className="section-section mx-auto max-w-6xl px-6 py-20 lg:px-8">
          <div className="mb-8 flex items-center gap-3">
            <span className="h-3 w-3 rounded-full bg-red-500" />
            <h2 className="text-3xl font-bold text-white">Experience</h2>
          </div>
          <div className="space-y-8">
            {experience.map((item) => (
              <div key={item.title} className="rounded-[28px] bg-[#0c090b]/80 p-8 ring-1 ring-red-500/10">
                <div className="flex flex-col gap-4 lg:flex-row lg:justify-between lg:items-center">
                  <div>
                    <h3 className="text-xl font-semibold text-white">{item.title}</h3>
                    <p className="mt-1 text-sm text-slate-400">{item.company}</p>
                  </div>
                  <span className="inline-flex rounded-full bg-red-500/10 px-4 py-2 text-sm text-red-200">{item.period}</span>
                </div>
                <ul className="mt-6 grid gap-3 text-slate-300 text-sm leading-7">
                  {item.bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-3">
                      <span className="mt-1 h-2.5 w-2.5 rounded-full bg-red-500" />
                      {bullet}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section id="education" data-aos="fade-up" className="section-section mx-auto max-w-6xl px-6 py-20 lg:px-8">
          <div className="mb-8 flex items-center gap-3">
            <span className="h-3 w-3 rounded-full bg-red-500" />
            <h2 className="text-3xl font-bold text-white">Education</h2>
          </div>
          <div className="rounded-[28px] bg-[#0c090b]/80 p-8 ring-1 ring-red-500/10">
            <div className="grid gap-8 lg:grid-cols-3">
              {education.map((item) => (
                <div key={item.title} className="space-y-3">
                  <h3 className="text-xl font-semibold text-white">{item.title}</h3>
                  <p className="text-slate-400">{item.institution}</p>
                  <p className="text-slate-300">{item.period}</p>
                  <p className="text-slate-300">{item.note}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" data-aos="fade-up" className="section-section mx-auto max-w-6xl px-6 py-20 lg:px-8">
          <div className="mb-8 flex items-center gap-3">
            <span className="h-3 w-3 rounded-full bg-red-500" />
            <h2 className="text-3xl font-bold text-white">Contact</h2>
          </div>
          <div className="rounded-[28px] bg-[#0c090b]/80 p-10 ring-1 ring-red-500/10">
            <div className="grid gap-8 md:grid-cols-2">
              <div>
                <p className="text-sm uppercase tracking-[0.35em] text-red-300">Email</p>
                <p className="mt-3 text-lg text-white">{contact.email}</p>
              </div>
              <div>
                <p className="text-sm uppercase tracking-[0.35em] text-red-300">Phone</p>
                <p className="mt-3 text-lg text-white">{contact.phone}</p>
              </div>
            </div>
            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              <a href={`https://${contact.github}`} target="_blank" rel="noreferrer" className="rounded-3xl border border-red-500/10 bg-red-500/10 px-6 py-4 text-sm font-semibold text-red-100 transition hover:bg-red-500/15">
                GitHub
              </a>
              <a href={`https://${contact.linkedin}`} target="_blank" rel="noreferrer" className="rounded-3xl border border-red-500/10 bg-red-500/10 px-6 py-4 text-sm font-semibold text-red-100 transition hover:bg-red-500/15">
                LinkedIn
              </a>
              <a href={`https://${contact.leetcode}`} target="_blank" rel="noreferrer" className="rounded-3xl border border-red-500/10 bg-red-500/10 px-6 py-4 text-sm font-semibold text-red-100 transition hover:bg-red-500/15">
                LeetCode
              </a>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
