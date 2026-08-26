import React from 'react'

const GithubIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="inline-block mr-1.5"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
)

const ExternalLinkIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="inline-block ml-1 opacity-70 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"><path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg>
)

const projets = [
  {
    titre: "SAE_COLIS",
    description: "Application de gestion de colis et bons de commande. Architecture robuste alliant la flexibilité de Flask et l'interactivité de React.",
    stack: ["Flask", "React", "SQLite", "JWT"],
    lien: "https://github.com/gabin2308/SAE_COLIS"
  },
  {
    titre: "Resto",
    description: "Plateforme de restauration en ligne moderne intégrant la gestion dynamique d'un panier et un tunnel de paiement sécurisé.",
    stack: ["Flask", "React", "Stripe"],
    lien: "https://github.com/gabin2308/Resto"
  },
  {
    titre: "Pokémon API",
    description: "API REST complète d'un Pokédex industrialisé, exposant plus de 18 champs détaillés par entité.",
    stack: ["Flask", "SQLite", "REST API"],
    lien: "https://github.com/gabin2308/PokeApi"
  },
  {
    titre: "Jupiter5",
    description: "Application d'entreprise en PHP respectant l'architecture MVC pour le suivi des devis et la relance des retards.",
    stack: ["PHP", "MVC", "PDO", "MySQL"],
    lien: "https://github.com/Vakisan10/SAES401_Jupiter5"
  },
  {
    titre: "Starfish",
    description: "Outil de cartographie interactive permettant de visualiser la répartition des datacenters mondiaux avec des marqueurs proportionnels.",
    stack: ["Spring Boot", "Leaflet", "OpenStreetMap"],
    lien: "#"
  },
  {
    titre: "YouTube Downloader",
    description: "Service de téléchargement multimédia implémentant Server-Sent Events (SSE) pour un suivi de progression en temps réel.",
    stack: ["Flask", "SSE", "Python"],
    lien: "https://github.com/gabin2308/Youtube"
  },
  {
    titre: "Sigesacam",
    description: "Système de gestion des stagiaires du service culturel de l'Ambassade de la République du Cameroun en France.",
    stack: ["Flask", "React", "JWT", "Tailwind"],
    lien: "https://sigesacam-frontend.onrender.com"
  },
  {
    titre: "StackWise",
    description: "Mon site vitrine personnel, conçu pour présenter mes compétences et projets de manière interactive et moderne.",
    stack: ["React", "Flask", "Tailwind CSS", "FastAPI", "PostgreSQL"],
    lien: "#"
  },
  {
    titre: "EventHub",
    description: "Application de gestion d'événements permettant aux utilisateurs de créer, gérer et s'inscrire à des événements en ligne.",
    stack: ["React", "Flask", "FastAPI", "PostgreSQL", "Docker"],
    lien: "#"
  }
]

function Projets() {
  return (
    <section id="projets" className="py-28 px-6 max-w-5xl mx-auto selection:bg-purple-500/30">
      
      <div className="mb-14">
        <p className="text-xs tracking-widest text-purple-400 font-mono uppercase mb-2">
          Réalisations
        </p>
        <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">
          Projets récents & <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-400">travaux</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projets.map((p) => {
          const hasLink = p.lien !== "#"
          
          return (
            <div 
              key={p.titre} 
              className="group flex flex-col justify-between bg-gradient-to-b from-white/[0.03] to-transparent border border-white/5 rounded-2xl p-6 transition-all duration-300 hover:border-purple-500/30 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-purple-500/[0.02]"
            >
              <div>
                <h3 className="text-white font-bold text-xl mb-2 tracking-tight group-hover:text-purple-400 transition-colors">
                  {p.titre}
                </h3>
                
                <p className="text-gray-400 text-sm leading-relaxed mb-5">
                  {p.description}
                </p>
              </div>

              <div>
                {/* Badges de technologies cliquables vers #stack */}
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {p.stack.map((tech) => (
                    <a 
                      key={tech} 
                      href="#stack" 
                      className="text-[11px] font-mono px-2.5 py-1 bg-purple-500/5 text-purple-300/90 border border-purple-500/10 rounded-md transition-all hover:bg-purple-500/20 hover:border-purple-400/40 hover:text-purple-200"
                    >
                      {tech}
                    </a>
                  ))}
                </div>

                {hasLink ? (
                  <a 
                    href={p.lien} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="inline-flex items-center text-xs font-mono font-medium text-purple-400 hover:text-purple-300 transition-colors"
                  >
                    <GithubIcon />
                    Source Code
                    <ExternalLinkIcon />
                  </a>
                ) : (
                  <span className="inline-flex items-center text-xs font-mono font-medium text-gray-500 italic selection:bg-transparent">
                    🔒 En cours de dev
                  </span>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}

export default Projets