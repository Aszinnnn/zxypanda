"use client"

import { useState, useEffect } from "react"
import Image from "next/image"

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    element?.scrollIntoView({ behavior: "smooth" })
    setMobileMenuOpen(false)
  }

  const navItems = [
    { label: "Home", id: "home" },
    { label: "Introdução", id: "introduction" },
    { label: "Sobre", id: "about" },
    { label: "Comandos", id: "commands" },
    { label: "Suporte", href: "https://discord.gg/TjKX9k7cvu" },
  ]

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        scrolled
          ? "bg-background/90 backdrop-blur-xl border-b border-accent/20 shadow-lg shadow-accent/10"
          : "bg-background/40 backdrop-blur-md"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-3 group cursor-pointer">
            <div className="w-10 h-10 rounded-full overflow-hidden flex items-center justify-center border-2 border-accent/40 group-hover:border-accent transition-all duration-300 bg-accent/10">
              <Image
                src="/images/panda-logo.jpg"
                alt="ZXY Panda"
                width={40}
                height={40}
                className="rounded-full object-cover"
              />
            </div>
            <span className="font-bold text-lg text-foreground">ZXY Panda</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <div key={item.label}>
                {item.id ? (
                  <button
                    onClick={() => scrollToSection(item.id)}
                    className="text-sm font-medium text-foreground/70 hover:text-accent transition-all duration-300 relative group"
                  >
                    {item.label}
                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-accent group-hover:w-full transition-all duration-300" />
                  </button>
                ) : (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-foreground/70 hover:text-accent transition-all duration-300 relative group"
                  >
                    {item.label}
                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-accent group-hover:w-full transition-all duration-300" />
                  </a>
                )}
              </div>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-4">
            <a
              href="https://discord.com/oauth2/authorize?client_id=1386082293533249546&permissions=3968853382524144&integration_type=0&scope=bot"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-full bg-accent text-accent-foreground font-semibold hover:shadow-lg hover:shadow-accent/50 transition-all duration-300 transform hover:scale-105 text-sm"
            >
              Adicionar Bot
            </a>
          </div>

          <div className="md:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg hover:bg-muted transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d={mobileMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}
                />
              </svg>
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden pb-4 space-y-2 animate-in fade-in slide-in-from-top-2 duration-300">
            {navItems.map((item) => (
              <div key={item.label}>
                {item.id ? (
                  <button
                    onClick={() => scrollToSection(item.id)}
                    className="w-full text-left px-4 py-2 text-sm font-medium text-foreground/70 hover:text-accent hover:bg-accent/10 rounded-lg transition-all duration-300"
                  >
                    {item.label}
                  </button>
                ) : (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block px-4 py-2 text-sm font-medium text-foreground/70 hover:text-accent hover:bg-accent/10 rounded-lg transition-all duration-300"
                  >
                    {item.label}
                  </a>
                )}
              </div>
            ))}
            <a
              href="https://discord.com/oauth2/authorize?client_id=1386082293533249546&permissions=3968853382524144&integration_type=0&scope=bot"
              target="_blank"
              rel="noopener noreferrer"
              className="block px-4 py-2 rounded-lg bg-accent text-accent-foreground font-semibold hover:shadow-lg hover:shadow-accent/50 transition-all duration-300 text-sm text-center mx-4"
            >
              Adicionar Bot
            </a>
          </div>
        )}
      </div>
    </nav>
  )
}
