import React from 'react'

// Icônes SVG intégrées pour éviter les bugs d'importation
const SparklesIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="inline-block text-purple-400 mr-2"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275Z"/></svg>
)

const BriefcaseIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-purple-400 shrink-0"><path d="M15 2H9a2 2 0 0 0-2 2v2H3a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h18a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-4V4a2 2 0 0 0-2-2z"/><path d="M7 6h10"/><path d="M3 11h18"/></svg>
)

// Le Ninja Développeur posé, stable et interactif au survol
const StaticCodingNinja = () => (
  <div className="absolute -top-10 right-4 w-12 h-12 pointer-events-none opacity-40 group-hover:opacity-100 transition-opacity duration-500">
    <style>{`
      @keyframes typingHands {
        0%, 100% { transform: translateY(0) translateX(0); }
        50% { transform: translateY(-1.5px) translateX(0.5px); }
      }
      @keyframes floatingCodeSlow {
        0% { opacity: 0; transform: translateY(0) scale(0.6); }
        30% { opacity: 0.6; }
        100% { opacity: 0; transform: translateY(-18px) scale(0.9); }
      }
      .ninja-hands-left { animation: typingHands 0.12s ease-in-out infinite; }
      .ninja-hands-right { animation: typingHands 0.1s ease-in-out infinite alternate; }
      .code-drop { animation: floatingCodeSlow 2s infinite linear; }
    `}</style>
    
    {/* Micro-particules de code */}
    <div className="absolute left-[24px] top-[-8px] flex flex-col font-mono text-[7px] font-bold text-purple-400 select-none">
      <span className="code-drop" style={{ animationDelay: '0s' }}>&lt;/&gt;</span>
      <span className="code-drop absolute left-2" style={{ animationDelay: '0.7s' }}>10</span>
      <span className="code-drop absolute -left-2" style={{ animationDelay: '1.4s' }}>{`{}`}</span>
    </div>

    <svg className="w-full h-full" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Cheveux style Konoha */}
      <path d="M10,16 L5,9 L12,12 L16,4 L21,12 L28,7 L25,16 Z" fill="#2d3748" />
      {/* Tête */}
      <circle cx="17" cy="19" r="7" fill="#fbd38d" />
      {/* Bandeau frontal */}
      <rect x="10" y="14" width="15" height="4" fill="#6366f1" rx="0.5" />
      <rect x="15" y="15" width="5" height="2" fill="#cbd5e1" rx="0.2" />
      {/* Yeux focus écran */}
      <rect x="16" y="20" width="1.5" height="1.5" fill="#000" />
      <rect x="21" y="20" width="1.5" height="1.5" fill="#000" />
      {/* Tunique posée (en tailleur) */}
      <path d="M9,26 L25,26 L28,36 L6,36 Z" fill="#1a202c" />
      <path d="M6,34 Q17,38 28,34" stroke="#2d3748" strokeWidth="1.5" /> {/* Jambes croisées */}
      
      {/* Le Laptop miniature */}
      <path d="M22,31 L31,31 L30,36 L21,36 Z" fill="#4a5568" /> {/* Clavier */}
      <path d="M31,31 L36,22 L35,22 L30,31 Z" fill="#718096" /> {/* Écran */}
      <path d="M31.5,30.5 L35.5,23 L34.5,23 L30.5,30.5" stroke="#a78bfa" strokeWidth="0.5" opacity="0.8" /> {/* Lueur */}

      {/* Mains qui s'activent */}
      <circle className="ninja-hands-left" cx="22" cy="32" r="1.5" fill="#fbd38d" />
      <circle className="ninja-hands-right" cx="25" cy="32" r="1.5" fill="#fbd38d" />
    </svg>
  </div>
)

function À_propos() {
  const stats = [
    { label: "Projets lancés", valeur: "5+" },
    { label: "Outils & Techs", valeur: "10+" },
    { label: "Années d'études", valeur: "2e année" },
    { label: "Cafés consommés", valeur: "∞" },
  ]

  const technologies = [
    { name: "React", category: "Frontend" },
    { name: "Flask", category: "Backend" },
    { name: "Spring Boot", category: "Backend" },
    { name: "TailwindCSS", category: "Design" },
    { name: "PostgreSQL", category: "Database" }
  ]

  return (
    <section id="à_propos" className="py-28 px-6 max-w-5xl mx-auto selection:bg-purple-500/30">
      
      {/* En-tête de section classique et efficace */}
      <div className="mb-14">
        <p className="text-xs tracking-widest text-purple-400 font-mono uppercase mb-2">
          {/* 01 // Profil */}
        </p>
        <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">
          À propos <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-400">de moi</span>
        </h2>
      </div>

      {/* Grille principale */}
      <div className="grid lg:grid-cols-12 gap-12 items-start">
        
        {/* COLONNE GAUCHE : Vision du dev + Humain */}
        <div className="lg:col-span-7 flex flex-col gap-6 text-gray-300 text-base md:text-[17px] leading-relaxed">
          <p>
            Je m'appelle <span className="text-white font-semibold">Atanase Gabin Ateba</span>. Au-delà du code pur, ce qui me passionne, c'est de traduire des idées complexes en applications web fluides, logiques et surtout performantes.
          </p>
          
          <p>
            Plutôt que de me cantonner à un seul aspect du dev, j'ai choisi la polyvalence. J'aime concevoir des architectures <span className="text-purple-300 font-medium">Backend</span> robustes et sécurisées (avec Flask ou Spring Boot), tout en veillant à ce que le <span className="text-purple-300 font-medium">Frontend</span> (avec React) reste intuitif et agréable pour l'utilisateur final. Pour moi, un code propre est un code durable.
          </p>

          <p className="text-gray-400 text-sm md:text-base">
            Quand je décroche des écrans, je cultive mon esprit d'équipe sur les terrains de football et ma persévérance à travers l'univers des anime. La détermination d'un personnage comme <span className="text-orange-400/80 font-medium">Naruto</span> est une excellente source d'inspiration quand il s'agit de ne jamais abandonner face à un bug complexe 🔥.
          </p>

          {/* Stack technique */}
          <div className="mt-4">
            <p className="text-xs font-mono text-gray-500 uppercase tracking-wider mb-3">
              <SparklesIcon />Stack de prédilection :
            </p>
            <div className="flex flex-wrap gap-2">
              {technologies.map((tech) => (
                <span
                  key={tech.name}
                  className="text-xs px-3 py-2 rounded-xl bg-white/[0.02] border border-white/5 hover:border-purple-500/30 text-gray-400 hover:text-white transition-colors duration-200"
                >
                  {tech.name}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* COLONNE DROITE : Les stats au format "Carte de visite" */}
        <div className="lg:col-span-5 grid grid-cols-2 gap-4 w-full">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className={`group bg-gradient-to-b from-white/[0.03] to-transparent border border-white/5 rounded-2xl p-6 transition-all duration-300 hover:border-purple-500/20 hover:-translate-y-1 ${
                i === 0 ? 'bg-purple-600/[0.02]' : ''
              }`}
            >
              <p className="text-3xl font-extrabold text-white mb-2 group-hover:text-purple-400 transition-colors">
                {stat.valeur}
              </p>
              <p className="text-gray-500 text-xs font-medium leading-snug">{stat.label}</p>
            </div>
          ))}

          {/* Encadré d'appel à l'action professionnel (Avec le ninja posé au-dessus) */}
          <div className="group col-span-2 relative bg-gradient-to-r from-purple-900/10 to-indigo-900/10 border border-purple-500/10 rounded-2xl p-5 text-xs text-purple-300/80 flex items-start gap-3 mt-4">
            
            {/* Le voilà bien installé ici, discret mais efficace ! */}
            <StaticCodingNinja />

            <BriefcaseIcon />
            <p className="leading-relaxed z-10">
              Disponible pour un <span className="text-white font-medium">stage ou projet de fin d'études</span>. Si vous cherchez un profil autonome, rigoureux et prêt à s'investir, discutons de vos besoins !
            </p>
          </div>
        </div>

      </div>
    </section>
  )
}

export default À_propos