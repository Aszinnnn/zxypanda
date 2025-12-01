"use client"

import { useState } from "react"

const commandCategories = [
  {
    id: "crypto",
    name: "Criptografia",
    description: "Ferramentas avançadas de criptografia e hash",
    commands: [
      {
        name: "zxy!hash",
        usage: 'zxy!hash [algoritmo] "texto"',
        description: "Gera hash de texto usando vários algoritmos (md5, sha1, sha256, sha512, blake2b)",
        example: 'zxy!hash "meu texto" ou zxy!hash sha512 "texto longo"',
      },
      {
        name: "zxy!encode64",
        usage: 'zxy!encode64 "texto"',
        description: "Codifica texto em Base64",
        example: 'zxy!encode64 "texto secreto"',
      },
      {
        name: "zxy!decode64",
        usage: 'zxy!decode64 "texto_codificado"',
        description: "Decodifica texto Base64",
        example: 'zxy!decode64 "dGV4dG8gY29kaWZpY2Fkbw=="',
      },
      {
        name: "zxy!aes_encrypt",
        usage: 'zxy!aes_encrypt senha "mensagem"',
        description: "Criptografa mensagem com AES-256",
        example: 'zxy!aes_encrypt minhasenha "mensagem super secreta"',
      },
      {
        name: "zxy!aes_decrypt",
        usage: 'zxy!aes_decrypt senha "texto_criptografado"',
        description: "Descriptografa mensagem AES-256",
        example: 'zxy!aes_decrypt minhasenha "U2FsdGVkX1/..."',
      },
      {
        name: "zxy!fernet_encrypt",
        usage: 'zxy!fernet_encrypt "mensagem"',
        description: "Criptografa com Fernet (simples e seguro)",
        example: 'zxy!fernet_encrypt "dados confidenciais"',
      },
      {
        name: "zxy!fernet_decrypt",
        usage: 'zxy!fernet_decrypt chave "texto_criptografado"',
        description: "Descriptografa mensagem Fernet",
        example: 'zxy!fernet_decrypt chave_longa "gAAAAABf..."',
      },
      {
        name: "zxy!xor_encrypt",
        usage: 'zxy!xor_encrypt chave "mensagem"',
        description: "Criptografia XOR simples",
        example: 'zxy!xor_encrypt minhachave "texto para cifrar"',
      },
      {
        name: "zxy!xor_decrypt",
        usage: 'zxy!xor_decrypt chave "texto_criptografado"',
        description: "Descriptografa XOR",
        example: 'zxy!xor_decrypt minhachave "texto..."',
      },
      {
        name: "zxy!crypto_info",
        usage: "zxy!crypto_info",
        description: "Mostra informações sobre métodos de criptografia",
        example: "zxy!crypto_info",
      },
    ],
  },
  {
    id: "steg",
    name: "Esteganografia & QR",
    description: "Ferramentas de imagem e geração de QR codes",
    commands: [
      {
        name: "zxy!hide",
        usage: 'zxy!hide "sua mensagem" + anexar imagem',
        description: "Esconde mensagem em imagem (método confiável)",
        example: 'zxy!hide "mensagem secreta" (com imagem anexada)',
      },
      {
        name: "zxy!reveal",
        usage: "zxy!reveal + anexar imagem",
        description: "Revela mensagem escondida em imagem",
        example: "zxy!reveal (com imagem anexada)",
      },
      {
        name: "zxy!hide_lsb",
        usage: 'zxy!hide_lsb "mensagem" + anexar PNG',
        description: "Esconde mensagem usando LSB (apenas PNG)",
        example: 'zxy!hide_lsb "texto oculto" (com PNG anexado)',
      },
      {
        name: "zxy!steg_info",
        usage: "zxy!steg_info + anexar imagem",
        description: "Informações sobre steganografia",
        example: "zxy!steg_info (com imagem anexada)",
      },
      {
        name: "zxy!qr_create",
        usage: 'zxy!qr_create "texto" [--color cor] [--bgcolor cor] [--size N]',
        description: "Cria QR Code personalizado com cores e tamanho customizado",
        example: 'zxy!qr_create "https://google.com" --color blue',
      },
      {
        name: "zxy!qr_wifi",
        usage: 'zxy!qr_wifi "NomeDaRede" "senha" [WPA/WEP/nopass]',
        description: "Gera QR Code para conectar em WiFi",
        example: 'zxy!qr_wifi "MinhaCasa" "senha123" WPA',
      },
      {
        name: "zxy!qr_contact",
        usage: 'zxy!qr_contact "Nome;Telefone;Email;Site"',
        description: "Gera QR Code com informações de contato (vCard)",
        example: 'zxy!qr_contact "João Silva;11999999999;joao@email.com;https://joao.site"',
      },
      {
        name: "zxy!qr_decode",
        usage: "zxy!qr_decode [URL] ou anexar imagem",
        description: "Decodifica um QR Code de uma imagem",
        example: "zxy!qr_decode (com imagem anexada)",
      },
      {
        name: "zxy!qr_advanced",
        usage: 'zxy!qr_advanced "texto" --color blue --size 15 --border 2',
        description: "QR Code avançado com mais opções",
        example: 'zxy!qr_advanced "Texto" --color #FF00FF --bgcolor #00FFFF',
      },
      {
        name: "zxy!qr_colors",
        usage: "zxy!qr_colors",
        description: "Mostra todas as cores disponíveis",
        example: "zxy!qr_colors",
      },
      {
        name: "zxy!qr_help",
        usage: "zxy!qr_help",
        description: "Ajuda sobre comandos de QR Code",
        example: "zxy!qr_help",
      },
    ],
  },
  {
    id: "ctf",
    name: "Desafios CTF",
    description: "Participe de desafios de segurança",
    commands: [
      {
        name: "zxy!ctf_random",
        usage: "zxy!ctf_random [crypto|web|forensics|reversing|all]",
        description: "Busca um desafio CTF aleatório por categoria",
        example: "zxy!ctf_random crypto (apenas criptografia)",
      },
      {
        name: "zxy!ctf_submit",
        usage: "zxy!ctf_submit flag{abc123} [challenge_id]",
        description: "Submete uma flag para verificação",
        example: "zxy!ctf_submit flag{hello_world}",
      },
      {
        name: "zxy!ctf_leaderboard",
        usage: "zxy!ctf_leaderboard",
        description: "Mostra o ranking de jogadores",
        example: "zxy!ctf_leaderboard",
      },
      {
        name: "zxy!ctf_hint",
        usage: "zxy!ctf_hint [challenge_id]",
        description: "Mostra uma dica para o desafio",
        example: "zxy!ctf_hint crypto_001",
      },
      {
        name: "zxy!ctf_profile",
        usage: "zxy!ctf_profile [@usuário]",
        description: "Mostra perfil CTF de um jogador",
        example: "zxy!ctf_profile @João",
      },
      {
        name: "zxy!ctf_categories",
        usage: "zxy!ctf_categories",
        description: "Mostra todas as categorias de desafio",
        example: "zxy!ctf_categories",
      },
    ],
  },
  {
    id: "util",
    name: "Utilitários",
    description: "Comandos gerais e moderação",
    commands: [
      {
        name: "zxy!help",
        usage: "zxy!help",
        description: "Mostra o site com os comandos",
        example: "zxy!help",
      },
      {
        name: "zxy!ping",
        usage: "zxy!ping",
        description: "Mostra latência do bot",
        example: "zxy!ping",
      },
      {
        name: "zxy!clear",
        usage: "zxy!clear [quantidade]",
        description: "Limpa mensagens do canal (requer permissão)",
        example: "zxy!clear 10 (limpa 10 mensagens)",
      },
    ],
  },
  {
    id: "tips",
    name: "Dicas Gerais",
    description: "Boas práticas de uso",
    commands: [
      {
        name: "Dica 1",
        usage: "-",
        description: "Use zxy!help para ver comandos rapidamente",
        example: "",
      },
      {
        name: "Dica 2",
        usage: "-",
        description: "Sempre fique ligado nas atualizações do site",
        example: " ",
      },
      {
        name: "Dica 3",
        usage: "-",
        description: "Para comandos com anexos, anexe a imagem ANTES de enviar",
        example: "",
      },
      {
        name: "Dica 4",
        usage: "-",
        description: "CTF é ótimo para aprender segurança digital",
        example: "",
      },
      {
        name: "Dica 5",
        usage: "-",
        description: "Steganography funciona melhor com imagens PNG",
        example: "",
      },
    ],
  },
]

export default function Commands() {
  const [activeTab, setActiveTab] = useState("crypto")

  return (
    <section id="commands" className="py-20 px-4 sm:px-6 lg:px-8 bg-background relative overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 animate-in fade-in slide-in-from-top-10 duration-1000">
          <h2 className="text-4xl sm:text-5xl font-black text-foreground mb-4">Comandos Disponíveis</h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            Explore todos os comandos do ZXY Panda organizados por categoria
          </p>
        </div>

        <div
          className="flex flex-wrap gap-2 mb-12 justify-center animate-in fade-in slide-in-from-top-10 duration-1000"
          style={{ animationDelay: "100ms" }}
        >
          {commandCategories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveTab(category.id)}
              className={`px-4 py-2 rounded-full font-bold transition-all duration-300 text-sm ${
                activeTab === category.id
                  ? "bg-accent text-accent-foreground shadow-lg shadow-accent/50"
                  : "bg-card border border-border text-foreground hover:border-accent/50 hover:bg-card/80"
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        <div className="space-y-4 animate-in fade-in duration-500">
          {commandCategories.map(
            (category) =>
              activeTab === category.id && (
                <div key={category.id} className="space-y-4">
                  {category.commands.map((cmd, idx) => (
                    <div
                      key={idx}
                      className="group p-6 rounded-xl bg-card border border-border/50 hover:border-accent/50 transition-all duration-300 hover:shadow-lg hover:shadow-accent/10 hover:bg-card/80 cursor-pointer"
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h3 className="text-lg font-bold text-accent group-hover:text-accent/90 transition-colors">
                            {cmd.name}
                          </h3>
                          <p className="text-sm text-foreground/60 font-mono mt-1 group-hover:text-foreground/80 transition-colors">
                            {cmd.usage}
                          </p>
                        </div>
                      </div>

                      <p className="text-foreground/70 mb-3">{cmd.description}</p>

                      {cmd.example && (
                        <div className="mt-4 p-3 rounded-lg bg-muted/50 border border-border/50 group-hover:bg-muted/80 transition-colors">
                          <p className="text-xs font-bold text-foreground/60 mb-2 uppercase tracking-wide">Exemplo:</p>
                          <code className="text-sm text-accent font-mono">{cmd.example}</code>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              ),
          )}
        </div>

        <div
          className="mt-16 p-8 rounded-2xl bg-gradient-to-r from-accent/20 via-accent/10 to-background border border-accent/30 hover:border-accent/50 transition-all duration-300 text-center animate-in fade-in slide-in-from-bottom-10 duration-1000"
          style={{ animationDelay: "200ms" }}
        >
          <h3 className="text-2xl font-bold text-foreground mb-4">Pronto para Começar?</h3>
          <p className="text-foreground/70 mb-6">
            Adicione ZXY Panda ao seu servidor Discord e comece a explorar comandos incríveis de segurança e
            criptografia.
          </p>
          <a
            href="https://discord.com/oauth2/authorize?client_id=1386082293533249546&permissions=3968853382524144&integration_type=0&scope=bot"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-8 py-3 rounded-full bg-accent text-accent-foreground font-bold hover:shadow-lg hover:shadow-accent/50 transition-all duration-300 transform hover:scale-105 text-sm"
          >
            Adicionar Bot ao Discord
          </a>
        </div>
      </div>
    </section>
  )
}
