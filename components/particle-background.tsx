"use client"

import { useEffect } from "react"

export default function ParticleBackground() {
  useEffect(() => {
    const container = document.getElementById("particles-container")
    if (!container) return

    const createParticle = () => {
      const particle = document.createElement("div")
      const size = Math.random() > 0.5 ? "particle-small" : "particle-medium"
      particle.className = `particle ${size}`

      const x = Math.random() * window.innerWidth
      const y = Math.random() * window.innerHeight

      const tx = (Math.random() - 0.5) * 100

      particle.style.cssText = `
        left: ${x}px;
        top: ${y}px;
        --tx: ${tx}px;
        animation-delay: ${Math.random() * 0.5}s;
      `

      container.appendChild(particle)

      setTimeout(() => particle.remove(), 4000)
    }

    const interval = setInterval(createParticle, 500)

    return () => clearInterval(interval)
  }, [])

  return null
}
