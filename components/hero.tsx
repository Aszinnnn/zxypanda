"use client"

import Image from "next/image"
import ParticleBackground from "./particle-background"

export default function Hero() {
  return (
    <section id="home" className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-background overflow-hidden relative">
      <ParticleBackground />

      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 animate-in fade-in slide-in-from-left-10 duration-1000">
            <div>
              <h1 className="text-5xl sm:text-7xl font-black text-foreground mb-4 leading-tight">
                ZXY <span className="gradient-text">Panda</span>
              </h1>
              <p className="text-lg text-foreground/70 leading-relaxed max-w-lg">
                O bot Discord mais poderoso para{" "}
                <span className="font-semibold text-accent">criptografia avançada</span>,{" "}
                <span className="font-semibold text-accent">segurança digital</span> e desafios{" "}
                <span className="font-semibold text-accent">CTF</span>.
              </p>
            </div>

            <div className="flex flex-wrap gap-4 pt-4">
              <a
                href="#commands"
                className="px-6 py-3 rounded-full bg-accent text-accent-foreground font-bold hover:shadow-lg hover:shadow-accent/50 transition-all duration-300 transform hover:scale-105 text-sm"
              >
                Explorar Comandos
              </a>
              <a
                href="https://discord.com/oauth2/authorize?client_id=1386082293533249546&permissions=3968853382524144&integration_type=0&scope=bot"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 rounded-full border-2 border-accent text-accent font-bold hover:bg-accent/10 transition-all duration-300 text-sm"
              >
                Adicionar ao Discord
              </a>
            </div>

            <div className="grid grid-cols-3 gap-4 pt-6">
              <div className="p-4 rounded-xl bg-card border border-border/50 hover:border-accent/50 hover:bg-card/80 transition-all duration-300">
                <div className="text-3xl font-black text-accent">30+</div>
                <div className="text-xs font-medium text-foreground/60 mt-1 uppercase tracking-wide">Comandos</div>
              </div>
              <div className="p-4 rounded-xl bg-card border border-border/50 hover:border-accent/50 hover:bg-card/80 transition-all duration-300">
                <div className="text-3xl font-black text-accent">5</div>
                <div className="text-xs font-medium text-foreground/60 mt-1 uppercase tracking-wide">Categorias</div>
              </div>
              <div className="p-4 rounded-xl bg-card border border-border/50 hover:border-accent/50 hover:bg-card/80 transition-all duration-300">
                <div className="text-3xl font-black text-accent">AES</div>
                <div className="text-xs font-medium text-foreground/60 mt-1 uppercase tracking-wide">Seguro</div>
              </div>
            </div>
          </div>

          <div className="relative flex justify-center animate-in fade-in slide-in-from-right-10 duration-1000">
            <div className="absolute inset-0 bg-gradient-to-br from-accent/30 to-accent/5 rounded-full blur-3xl scale-150" />
            <div className="relative w-80 h-80 rounded-full bg-gradient-to-br from-card to-card/50 border-2 border-accent/40 overflow-hidden flex items-center justify-center shadow-2xl shadow-accent/20">
              <Image
                src="/images/panda-logo.jpg"
                alt="ZXY Panda Logo"
                width={320}
                height={320}
                className="rounded-full object-cover w-full h-full"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
