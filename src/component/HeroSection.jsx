import React from 'react'
import { Download } from 'lucide-react'
import hero from '../assets/Hero.jpeg'

const skillChips = ['React', 'Node', 'Azure', 'Tailwind', 'MongoDB']

const HeroSection = () => {
  return (
    <section id="home" className="relative overflow-hidden bg-[#070606] bg-no-repeat bg-cover bg-center min-h-[calc(100vh-4rem)]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(239,68,68,0.18),transparent_16%),radial-gradient(circle_at_90%_15%,rgba(248,113,113,0.1),transparent_15%)] opacity-90" />
      <div className="absolute left-0 top-0 h-full w-full bg-[linear-gradient(180deg,rgba(0,0,0,0.0),rgba(0,0,0,0.85))]" />
      <div className="relative mx-auto max-w-7xl px-6 py-16 lg:px-8 h-full">
        <div className="grid gap-12 lg:grid-cols-2 items-center min-h-full">
          <div className="space-y-10 lg:col-start-1">
            <div className="inline-flex items-center gap-3 rounded-full border border-red-500/20 bg-red-500/10 px-4 py-2 text-sm uppercase tracking-[0.35em] text-red-300 backdrop-blur-sm">
              Portfolio
            </div>
            <div className="space-y-4">
              <h1 className="text-5xl font-black tracking-tight text-white sm:text-6xl lg:text-7xl">SWAYAM MOHAPATRA</h1>
              <p className="max-w-2xl text-lg text-slate-300">
                Full Stack Developer specializing in MERN applications, Azure cloud hosting, and elegant responsive interfaces.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-[28px] bg-[#0f0c0f]/80 p-6 text-center ring-1 ring-red-500/10 backdrop-blur-sm">
                <div className="text-sm uppercase tracking-[0.35em] text-red-300">Projects</div>
                <div className="mt-4 text-3xl font-semibold text-white">2+</div>
              </div>
              <div className="rounded-[28px] bg-[#0f0c0f]/80 p-6 text-center ring-1 ring-red-500/10 backdrop-blur-sm">
                <div className="text-sm uppercase tracking-[0.35em] text-red-300">Internships</div>
                <div className="mt-4 text-3xl font-semibold text-white">2</div>
              </div>
              <div className="rounded-[28px] bg-[#0f0c0f]/80 p-6 text-center ring-1 ring-red-500/10 backdrop-blur-sm">
                <div className="text-sm uppercase tracking-[0.35em] text-red-300">LeetCode</div>
                <div className="mt-4 text-3xl font-semibold text-white">223+</div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
              {skillChips.map((skill) => (
                <div key={skill} className="rounded-3xl bg-[#0f0c0f]/80 px-3 py-4 text-center text-sm font-semibold text-white ring-1 ring-red-500/10 transition-all duration-300 hover:-translate-y-1 hover:bg-[#191014]">
                  {skill}
                </div>
              ))}
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <a href="/resume.pdf" download="resume.pdf" className="inline-flex items-center justify-center rounded-full border border-red-500/30 bg-red-500/15 px-6 py-4 text-sm font-semibold text-white transition hover:bg-red-500/25">
                <Download size={18} className="mr-2" />
                Resume
              </a>
              <a href="#projects" className="inline-flex items-center justify-center rounded-full border border-red-500/20 bg-[#0f0c0f]/90 px-6 py-4 text-sm font-semibold text-slate-200 transition hover:bg-[#1b1218]/95">
                View Work
              </a>
            </div>
          </div>

          <div className="relative lg:col-start-2">
            <div className="rounded-[34px] overflow-hidden border border-red-500/10 shadow-2xl shadow-red-500/15">
              <img src={hero} alt="Portfolio hero" className="h-[360px] w-full object-cover" />
            </div>
            <div className="absolute left-4 top-4 rounded-[28px] bg-[#0b0a0b]/80 p-5 text-sm text-slate-300 ring-1 ring-red-500/10 backdrop-blur-sm">
              <div className="text-red-300 uppercase tracking-[0.35em]">Contact</div>
              <div className="mt-2 text-white">swayam.mohapatra123@gmail.com</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HeroSection
