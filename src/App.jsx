import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Projets from './components/Projets'
import Stack from './components/Stack'
import Parcours from './components/Parcours'
import Contact from './components/Contact'
import À_propos from './components/À_propos'
import Competence from './components/Compétence'
function App() {
  return (
    <main className="bg-[#0a0a0f] text-white min-h-screen">
      <Navbar />
      <Hero />
      <À_propos/>
      <Competence/>
      <Stack />
      <Projets />
      <Parcours />
      <Contact />
    </main>
  )
}

export default App