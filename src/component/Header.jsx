import React, { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('#home')

  const menuItems = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Coding', href: '#coding' },
    { name: 'Projects', href: '#projects' },
    { name: 'Experience', href: '#experience' },
    { name: 'Education', href: '#education' },
    { name: 'Contact', href: '#contact' },
  ]

  useEffect(() => {
    const sections = menuItems.map((item) => document.querySelector(item.href))
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(`#${entry.target.id}`)
          }
        })
      },
      {
        rootMargin: '-40% 0px -55% 0px',
        threshold: 0.25,
      },
    )

    sections.forEach((section) => section && observer.observe(section))
    return () => observer.disconnect()
  }, [])

  const scrollToSection = (href) => {
    setIsMenuOpen(false)
    setActiveSection(href)
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-[#120407]/95 backdrop-blur-xl px-6 py-4 shadow-2xl shadow-black/40">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 text-white">
        <button onClick={() => scrollToSection('#home')} className="text-2xl font-black tracking-tight text-red-300">
          SWAYAM <span className="text-slate-100">.</span>
        </button>

        <nav className="hidden items-center gap-8 md:flex">
          <ul className="flex gap-6">
            {menuItems.map((item) => (
              <li key={item.name}>
                <button
                  type="button"
                  onClick={() => scrollToSection(item.href)}
                  className={`text-sm font-medium flex items-center gap-2 transition-colors ${
                    activeSection === item.href ? 'text-red-300' : 'text-slate-300 hover:text-white'
                  }`}>
                  {activeSection === item.href && <span className="inline-block h-2.5 w-2.5 rounded-full bg-red-500" />}
                  {item.name}
                </button>
              </li>
            ))}
          </ul>
          {/* Contact button removed */}
        </nav>

        <button className="md:hidden text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      <div
        className={`fixed inset-y-0 right-0 z-50 w-80 bg-[#15070a] p-8 shadow-2xl shadow-black/40 transition-transform duration-300 md:hidden ${
          isMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}>
        <button className="mb-8 self-end text-white" onClick={() => setIsMenuOpen(false)}>
          <X size={28} />
        </button>
        <ul className="flex flex-col gap-6">
          {menuItems.map((item) => (
            <li key={item.name}>
              <button
                onClick={() => scrollToSection(item.href)}
                className={`w-full text-left text-lg font-semibold transition-colors ${
                  activeSection === item.href ? 'text-red-300' : 'text-slate-200 hover:text-white'
                }`}>
                {item.name}
              </button>
            </li>
          ))}
        </ul>
        {/* Contact button removed from mobile drawer */}
      </div>
    </header>
  )
}

export default Header
