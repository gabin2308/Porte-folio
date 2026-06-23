import { useEffect, useState } from 'react'

// Icône SVG de Konoha personnalisée et intégrée
const KonohaBadge = () => (
  <svg 
    viewBox="0 0 100 100" 
    className="w-8 h-8 md:w-12 md:h-12 inline-block ml-3 md:ml-4 -mt-2 animate-pulse hover:scale-110 transition-transform duration-300 cursor-help"
    title="Volonté du Feu"
  >
    <defs>
      <linearGradient id="konohaGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#c084fc" /> {/* purple-400 */}
        <stop offset="100%" stopColor="#6366f1" /> {/* indigo-500 */}
      </linearGradient>
    </defs>
    {/* Symbole de Konoha stylisé */}
    <path 
      d="M25,55 C25,35 45,25 60,35 C75,45 75,65 55,75 C40,82 28,70 38,58 C45,50 58,58 52,66 C48,70 42,64 45,60 C48,56 55,60 52,64" 
      fill="none" 
      stroke="url(#konohaGrad)" 
      strokeWidth="7" 
      strokeLinecap="round" 
      strokeLinejoin="round"
    />
    {/* Petit triangle iconique à l'arrière du symbole */}
    <path 
      d="M18,62 L10,65 L16,57" 
      fill="none" 
      stroke="url(#konohaGrad)" 
      strokeWidth="6" 
      strokeLinecap="round"
    />
  </svg>
)

export default function Hero() {
  const [visible, setVisible] = useState(false)
  const [cursor, setCursor] = useState(true)

  useEffect(() => {
    setVisible(true)
    const interval = setInterval(() => setCursor(c => !c), 530)
    return () => clearInterval(interval)
  }, [])

  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 max-w-6xl mx-auto pt-20 overflow-hidden selection:bg-purple-500/30">
      
      {/* Arrière-plan : Des "Glows" animés et subtils */}
      <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-purple-600/15 rounded-full blur-[120px] mix-blend-screen animate-pulse pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[300px] h-[300px] bg-indigo-600/10 rounded-full blur-[100px] mix-blend-screen pointer-events-none" />

      {/* Grid Layout Principal */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center z-10 w-full">
        
        {/* COLONNE GAUCHE : Textes et Boutons */}
        <div className="lg:col-span-7 flex flex-col justify-center text-left">
          <p className={`text-purple-400 text-sm font-mono tracking-wider mb-3 transition-all duration-700 ease-out ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'}`}>
            ⚡ Bonjour, je suis
          </p>

          {/* Nom avec intégration du badge de Konoha */}
          <h1 className={`text-5xl md:text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-200 to-gray-400 mb-4 tracking-tight flex items-center transition-all duration-700 delay-100 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'}`}>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-200 to-gray-400">
              Gabin Ateba
            </span>
            <KonohaBadge />
          </h1>

          <h2 className={`text-2xl md:text-4xl font-bold text-gray-400 mb-6 transition-all duration-700 delay-200 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'}`}>
            Développeur <span className="text-purple-400">Full-Stack</span>
            <span className={`ml-1 text-purple-400 font-light ${cursor ? 'opacity-100' : 'opacity-0'}`}>|</span>
          </h2>

          <p className={`text-gray-400 text-base md:text-lg max-w-xl leading-relaxed mb-8 transition-all duration-700 delay-300 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'}`}>
            Étudiant en <span className="text-white font-medium">BUT Informatique</span> à l'IUT de Villetaneuse. 
            Je conçois et propulse des applications web robustes et scalables avec <span className="text-purple-300">Flask</span>, <span className="text-purple-300">React</span> et <span className="text-purple-300">Spring Boot</span>.
          </p>

          {/* Boutons Call-to-Action */}
          <div className={`flex flex-wrap gap-4 transition-all duration-700 delay-400 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'}`}>
            <a
              href="#projets"
              className="px-6 py-3.5 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white rounded-xl transition-all duration-300 font-medium shadow-lg shadow-purple-500/20 hover:shadow-purple-500/40 hover:-translate-y-0.5 active:translate-y-0"
            >
              Voir mes projets
            </a>
            <a
              href="#contact"
              className="px-6 py-3.5 border border-white/10 hover:border-purple-500/50 bg-white/5 hover:bg-purple-500/5 text-gray-300 hover:text-purple-400 rounded-xl transition-all duration-300 font-medium hover:-translate-y-0.5 active:translate-y-0"
            >
              Me contacter
            </a>
          </div>
        </div>

        {/* COLONNE DROITE : Un faux IDE / Terminal moderne (Masqué sur mobile) */}
        <div className={`hidden lg:block lg:col-span-5 transition-all duration-1000 delay-500 ${visible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'}`}>
          <div className="w-full bg-[#0d0e15]/80 backdrop-blur-md border border-white/10 rounded-2xl shadow-2xl overflow-hidden font-mono text-xs md:text-sm text-slate-300">
            {/* Barre supérieure du terminal */}
            <div className="flex items-center justify-between px-4 py-3 bg-[#161722] border-b border-white/5">
              <div className="flex space-x-2">
                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <div className="w-3 h-3 rounded-full bg-green-500/80" />
              </div>
              <span className="text-gray-500 text-[11px]">gabin-developer.py</span>
            </div>
            {/* Contenu du code */}
            <div className="p-6 space-y-2 leading-relaxed">
              <div><span className="text-pink-400">class</span> <span className="text-cyan-400">GabinAteba</span>:</div>
              <div className="pl-4"><span className="text-pink-400">def</span> <span className="text-yellow-400">__init__</span>(<span className="text-orange-400">self</span>):</div>
              <div className="pl-8 text-slate-400">self.<span className="text-purple-400">role</span> = <span className="text-green-400">"Full-Stack Developer"</span></div>
              <div className="pl-8 text-slate-400">self.<span className="text-purple-400">status</span> = <span className="text-green-400">"BUT Informatique"</span></div>
              <div className="pl-8 text-slate-400">self.<span className="text-purple-400">stack</span> = [<span className="text-green-400">"React"</span>, <span className="text-green-400">"Flask"</span>, <span className="text-green-400">"Spring Boot"</span>]</div>
              <br />
              <div className="pl-4"><span className="text-pink-400">def</span> <span className="text-yellow-400">is_ready_for_work</span>(<span className="text-orange-400">self</span>):</div>
              <div className="pl-8"><span className="text-pink-400">return</span> <span className="text-orange-400">True</span></div>
              <br />
              <div className="text-gray-500 mt-4">&gt;&gt;&gt; dev = GabinAteba()</div>
              <div className="text-gray-500">&gt;&gt;&gt; dev.is_ready_for_work()</div>
              <div className="text-green-400">True _</div>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}