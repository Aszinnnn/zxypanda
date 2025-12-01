"use client"

import Image from "next/image"

export default function Footer() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    element?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <footer className="bg-foreground/5 border-t border-border py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4 group cursor-pointer">
              <div className="w-8 h-8 rounded-full overflow-hidden flex items-center justify-center border border-accent/40 group-hover:border-accent transition-all duration-300 bg-accent/10">
                <Image
                  src="/images/panda-logo.jpg"
                  alt="ZXY Panda"
                  width={32}
                  height={32}
                  className="rounded-full object-cover"
                />
              </div>
              <span className="font-bold text-lg text-foreground">ZXY Panda</span>
            </div>
            <p className="text-sm text-foreground/60">Bot Discord para criptografia, segurança e desafios CTF.</p>
          </div>

          <div>
            <h4 className="font-bold text-foreground mb-4 uppercase text-xs tracking-wide">Produto</h4>
            <ul className="space-y-2 text-sm text-foreground/60">
              {[
                { label: "Comandos", id: "commands" },
                { label: "Documentação", id: "introduction" },
                { label: "Suporte", href: "https://discord.gg/TjKX9k7cvu" },
              ].map((item) => (
                <li key={item.label}>
                  {item.id ? (
                    <button
                      onClick={() => scrollToSection(item.id)}
                      className="hover:text-accent transition-colors cursor-pointer"
                    >
                      {item.label}
                    </button>
                  ) : (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-accent transition-colors"
                    >
                      {item.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-foreground mb-4 uppercase text-xs tracking-wide">Legal</h4>
            <ul className="space-y-2 text-sm text-foreground/60">
              {[
                { label: "Privacidade", href: "#" },
                { label: "Termos", href: "#" },
                { label: "Contato", href: "https://discord.gg/TjKX9k7cvu" },
              ].map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target={item.href !== "#" ? "_blank" : undefined}
                    rel={item.href !== "#" ? "noopener noreferrer" : undefined}
                    className="hover:text-accent transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-foreground mb-4 uppercase text-xs tracking-wide">Redes Sociais</h4>
            <div className="flex gap-4">
              <a
                href="https://discord.gg/TjKX9k7cvu"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-card border border-border hover:border-accent hover:bg-accent/10 flex items-center justify-center transition-all duration-300 hover:text-accent"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515a.074.074 0 0 0-.079.037c-.211.375-.444.864-.607 1.25a18.27 18.27 0 0 0-5.487 0c-.163-.386-.395-.875-.607-1.25a.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057a19.9 19.9 0 0 0 5.993 3.03a.078.078 0 0 0 .084-.028a14.975 14.975 0 0 0 1.293-2.1a.07.07 0 0 0-.038-.098a13.11 13.11 0 0 1-1.872-.892a.072.072 0 0 1-.007-.12a10.519 10.519 0 0 0 .372-.294a.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.009c.12.098.246.198.373.294a.072.072 0 0 1-.006.12a12.889 12.889 0 0 1-1.873.892a.07.07 0 0 0-.038.099a14.121 14.121 0 0 0 1.294 2.099a.078.078 0 0 0 .084.028a19.963 19.963 0 0 0 6.002-3.03a.079.079 0 0 0 .033-.057c.5-4.565-.838-8.53-3.549-12.057a.061.061 0 0 0-.031-.03zM8.02 15.331c-1.182 0-2.157-1.085-2.157-2.419c0-1.333.964-2.419 2.157-2.419c1.201 0 2.169 1.095 2.157 2.419c0 1.334-.964 2.419-2.157 2.419zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419c0-1.333.955-2.419 2.157-2.419c1.201 0 2.17 1.095 2.157 2.419c0 1.334-.956 2.419-2.157 2.419z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-border pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-foreground/60">© 2025 ZXY Panda. Todos os direitos reservados.</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
