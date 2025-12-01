import Navigation from "@/components/navigation"
import Hero from "@/components/hero"
import Introduction from "@/components/introduction"
import About from "@/components/about"
import Commands from "@/components/commands"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main>
        <Hero />
        <Introduction />
        <About />
        <Commands />
      </main>
      <Footer />
    </div>
  )
}
