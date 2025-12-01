"use client"

import Image from "next/image"
import { CheckCircleIcon } from "./icons"

export default function About() {
  return (
    <section id="sobre" className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/20 relative overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="relative animate-in fade-in slide-in-from-left-10 duration-1000 group">
            <div className="absolute inset-0 bg-gradient-to-br from-accent/20 to-transparent rounded-2xl blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <Image
              src="/images/panda.jpg"
              alt="ZXY Panda Banner"
              width={500}
              height={300}
              className="rounded-2xl object-cover w-full relative border-2 border-accent/30 group-hover:border-accent/50 transition-all duration-300"
            />
          </div>

          <div className="space-y-8 animate-in fade-in slide-in-from-right-10 duration-1000">
            <div>
              <h2 className="text-4xl sm:text-5xl font-black text-foreground mb-4">Sobre o Projeto</h2>
              <p className="text-lg text-foreground/70 leading-relaxed">
                ZXY Panda foi criado com a missão de democratizar conhecimento em segurança digital e criptografia. É
                uma ferramenta educacional e prática para desenvolvedores, estudantes e entusiastas de segurança.
              </p>
            </div>

            <div className="space-y-4">
              {[
                { title: "Código Aberto", desc: "Transparência total com código publicado e auditável" },
                { title: "Seguro e Rápido", desc: "Operações criptográficas otimizadas e confiáveis" },
                { title: "Comunidade Ativa", desc: "Suporte e contribuições da comunidade de desenvolvedores" },
              ].map((item, idx) => (
                <div key={idx} className="flex gap-4 items-start group cursor-pointer">
                  <div className="mt-1 text-accent group-hover:scale-125 transition-transform duration-300 flex-shrink-0">
                    <CheckCircleIcon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-foreground mb-1 group-hover:text-accent transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-foreground/70">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
