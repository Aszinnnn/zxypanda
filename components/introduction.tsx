"use client"

import { LockIcon, ImageIcon, TrophyIcon, QRIcon } from "./icons"

const features = [
  {
    title: "Criptografia Avançada",
    description: "AES-256, Fernet, XOR e algoritmos modernos para máxima segurança",
    icon: LockIcon,
  },
  {
    title: "Esteganografia",
    description: "Esconda mensagens em imagens usando técnicas LSB confiáveis",
    icon: ImageIcon,
  },
  {
    title: "Desafios CTF",
    description: "Participe de desafios, ganhe pontos e conquiste o ranking global",
    icon: TrophyIcon,
  },
]

export default function Introduction() {
  return (
    <section id="introduction" className="py-20 px-4 sm:px-6 lg:px-8 bg-background relative overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 animate-in fade-in slide-in-from-top-10 duration-1000">
          <h2 className="text-4xl sm:text-5xl font-black text-foreground mb-4">Funcionalidades Poderosas</h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            Explore as capacidades avançadas do ZXY Panda para segurança e criptografia
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {features.map((feature, idx) => {
            const IconComponent = feature.icon
            return (
              <div
                key={idx}
                className="group p-8 rounded-2xl bg-card border border-border/50 hover:border-accent/50 transition-all duration-500 hover:shadow-xl hover:shadow-accent/10 hover:bg-card/80 cursor-pointer animate-in fade-in slide-in-from-bottom-10 duration-1000"
                style={{ animationDelay: `${idx * 100}ms` }}
              >
                <div className="mb-4 text-accent group-hover:scale-110 transition-transform duration-300">
                  <IconComponent className="w-12 h-12" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">{feature.title}</h3>
                <p className="text-foreground/70 leading-relaxed">{feature.description}</p>
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-accent/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
              </div>
            )
          })}
        </div>

        <div
          className="p-8 rounded-2xl bg-gradient-to-r from-accent/15 via-accent/10 to-background border border-accent/30 hover:border-accent/50 transition-all duration-500 animate-in fade-in slide-in-from-bottom-10 duration-1000"
          style={{ animationDelay: "300ms" }}
        >
          <div className="flex items-center gap-4">
            <div className="text-accent">
              <QRIcon className="w-12 h-12" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-foreground mb-1">Gerador QR Code Avançado</h3>
              <p className="text-foreground/70">
                Crie QR codes personalizados com cores customizáveis, WiFi, contatos e muito mais.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
