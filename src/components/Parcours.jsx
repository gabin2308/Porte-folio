import React from 'react'

// Icônes SVG intégrées pour garantir la cohérence visuelle
const AcademicIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-purple-400"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c0 2 2 3 6 3s6-1 6-3v-5"/></svg>
)

const MapPinIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-500 inline mr-1 -mt-0.5"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
)

const parcours = [
  {
    periode: "2025 — en cours",
    titre: "BUT Informatique — Développement d'applications",
    lieu: "IUT de Villetaneuse",
    description: "Approfondissement des architectures logicielles et réalisation d'une application web centralisée de suivi de colis (Stack : Flask + React, architecture API REST, sécurité JWT)."
  },
  {
    periode: "2023 — 2025",
    titre: "BTS — Gestion des systèmes d'information",
    lieu: "Institut Universitaire Siantou",
    description: "Formation intensive axée sur la conception d'applications, le développement web & mobile, la modélisation des bases de données et la gestion de projets agiles."
  },
   {
  periode: "2022 — 2023",
  titre: "Baccalauréat Général — Spécialités SVT & Sciences Physiques",
  lieu: "Institut Bilingue Pétou",
  description: "Diplôme du baccalauréat obtenu avec une spécialisation scientifique, développant la rigueur d'analyse, la méthode de résolution de problèmes et une base solide en sciences."
}
]

function Parcours() {
  return (
    <section id="parcours" className="py-28 px-6 max-w-5xl mx-auto selection:bg-purple-500/30">
      
      {/* En-tête synchro avec About et Projets */}
      <div className="mb-14">
        <p className="text-xs tracking-widest text-purple-400 font-mono uppercase mb-2">
          {/* 05 // Éducation */}
        </p>
        <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">
          Mon parcours académique & <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-400">formations</span>
        </h2>
      </div>

      {/* Conteneur de la Timeline */}
      <div className="relative border-l border-white/5 ml-4 md:ml-6 flex flex-col gap-12">
        {parcours.map((item) => (
          <div key={item.titre} className="relative pl-8 group">
            
            {/* Point de la Timeline avec effet de halo au survol */}
            <div className="absolute -left-[17px] top-1.5 bg-[#0a0b10] border border-white/10 w-8 height-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 group-hover:border-purple-400/50 group-hover:shadow-lg group-hover:shadow-purple-500/20">
              <AcademicIcon />
            </div>

            {/* Contenu de la carte de formation */}
            <div className="bg-gradient-to-b from-white/[0.02] to-transparent border border-white/5 rounded-2xl p-6 transition-all duration-300 hover:border-purple-500/20 hover:-translate-y-1">
              {/* Badge de la Période */}
              <span className="inline-block text-[11px] font-mono px-2.5 py-1 bg-purple-500/5 text-purple-300 border border-purple-500/10 rounded-md mb-3">
                {item.periode}
              </span>
              
              {/* Titre du diplôme */}
              <h3 className="text-white font-bold text-lg md:text-xl tracking-tight group-hover:text-purple-400 transition-colors">
                {item.titre}
              </h3>
              
              {/* Lieu/Établissement */}
              <p className="text-gray-500 text-sm font-medium mt-1 mb-4 flex items-center">
                <MapPinIcon />
                {item.lieu}
              </p>
              
              {/* Description */}
              <p className="text-gray-400 text-sm md:text-base leading-relaxed">
                {item.description}
              </p>
            </div>

          </div>
        ))}
      </div>
    </section>
  )
}

export default Parcours