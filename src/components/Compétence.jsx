import React from 'react'

// Icônes SVG adaptées aux 6 compétences du BUT
const DevIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-purple-400"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>
)
const OptiIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-purple-400"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>
)
const AdminIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-purple-400"><rect x="2" y="2" width="20" height="8" rx="2" ry="2"/><rect x="2" y="14" width="20" height="8" rx="2" ry="2"/><line x1="6" y1="6" x2="6.01" y2="6"/><line x1="6" y1="18" x2="6.01" y2="18"/></svg>
)
const DataIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-purple-400"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/><path d="M3 12c0 1.66 4 3 9 3s9-1.34 9-3"/></svg>
)
const ProjectIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-purple-400"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
)
const TeamIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-purple-400"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
)

const competences = [
  {
    num: "01",
    label: "Réaliser un développement d'application",
    preuveConcept: "Développement d'interfaces web dynamiques et connectées à des serveurs back-end d'envergure.",
    contextes: [
      { projet: "SAE_COLIS", detail: "Création complète de l'interface client/admin avec React et Vite, connectée à une API Flask." },
      { projet: "Resto", detail: "Intégration d'un tunnel d'achat complet avec gestion d'état du panier et paiement Stripe." }
    ],
    stack: ["React", "Flask", "Tailwind", "JavaScript"],
    icon: <DevIcon />
  },
  {
    num: "02",
    label: "Optimiser des applications informatiques",
    preuveConcept: "Amélioration des performances d'échange de données et gestion fine des flux réseau.",
    contextes: [
      { projet: "YouTube Downloader", detail: "Implémentation de Server-Sent Events (SSE) pour envoyer la progression du téléchargement en temps réel sans surcharger le client." },
      { projet: "Pokémon API", detail: "Industrialisation d'une API REST optimisée capable de traiter et renvoyer plus de 18 champs structurés par entité." }
    ],
    stack: ["SSE", "JWT", "REST API", "Python"],
    icon: <OptiIcon />
  },
  {
    num: "03",
    label: "Administrer des systèmes communicants",
    preuveConcept: "Mise en place et exploitation de services réseaux et de solutions cartographiques distribuées.",
    contextes: [
      { projet: "Starfish", detail: "Déploiement d'une cartographie interactive exploitant l'écosystème Spring Boot combiné aux serveurs de tuiles d'OpenStreetMap et Leaflet." }
    ],
    stack: ["Spring Boot", "Leaflet", "OpenStreetMap"],
    icon: <AdminIcon />
  },
  {
    num: "04",
    label: "Gérer des données de l'information",
    preuveConcept: "Modélisation de bases relationnelles complexes et sécurisation du cycle de vie de la donnée.",
    contextes: [
      { projet: "SAE_COLIS", detail: "Conception du schéma relationnel SQLite et sécurisation de la transmission des données via des tokens JWT." },
      { projet: "Jupiter5", detail: "Écritures de requêtes SQL optimisées via PDO (PHP) pour détecter de manière automatisée les relances et devis en retard." }
    ],
    stack: ["MySQL", "SQLite", "PDO", "SQL"],
    icon: <DataIcon />
  },
  {
    num: "05",
    label: "Conduire un projet",
    preuveConcept: "Réponse rigoureuse aux exigences d'un cahier des charges dans le cadre des Situations d'Apprentissage Évaluées (SAE).",
    contextes: [
      { projet: "SAE S4.01 (Jupiter5)", detail: "Planification des phases de développement d'un outil d'entreprise d'édition de devis, du recueil du besoin jusqu'au livrable final." }
    ],
    stack: ["Agile", "Cahier des charges", "SAE"],
    icon: <ProjectIcon />
  },
  {
    num: "06",
    label: "Travailler dans une équipe informatique",
    preuveConcept: "Collaboration active sur des dépôts distants en respectant les flux de travail professionnels.",
    contextes: [
      { projet: "Jupiter5 (En binôme)", detail: "Utilisation rigoureuse de Git (gestion de branches, résolution de conflits, Pull Requests) et revues de code croisées." }
    ],
    stack: ["Git", "GitHub", "Code Review"],
    icon: <TeamIcon />
  }
]

function Competence() {
  return (
    <section id="compétences" className="py-28 px-6 max-w-5xl mx-auto selection:bg-purple-500/30">
      
      {/* En-tête de section */}
      <div className="mb-14">
        <p className="text-xs tracking-widest text-purple-400 font-mono uppercase mb-2">
          {/* Référentiel National BUT */}
        </p>
        <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">
          Compétences & <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-400">SAE</span>
        </h2>
      </div>

      {/* Grille */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {competences.map((c) => (
          <div 
            key={c.num} 
            className="group flex flex-col justify-between bg-gradient-to-b from-white/[0.03] to-transparent border border-white/5 rounded-2xl p-6 transition-all duration-300 hover:border-purple-500/30 hover:-translate-y-1 hover:shadow-xl hover:shadow-purple-500/[0.02]"
          >
            <div>
              {/* Titre & Icône */}
              <div className="flex items-start gap-4 mb-4">
                <div className="p-2.5 bg-purple-500/10 rounded-xl border border-purple-500/20 group-hover:bg-purple-500/20 transition-colors shrink-0">
                  {c.icon}
                </div>
                <div>
                  {/* <span className="text-xs font-mono text-purple-500 block mb-0.5">Compétence {c.num}</span> */}
                  <h3 className="text-white font-bold text-base md:text-lg tracking-tight group-hover:text-purple-400 transition-colors leading-snug">
                    {c.label}
                  </h3>
                </div>
              </div>
              
              {/* Résumé de l'expertise */}
              <p className="text-gray-300 text-sm font-medium mb-4 pl-1">
                {c.preuveConcept}
              </p>

              {/* Bloc PREUVES CONCRETES (SAE / PROJETS) */}
              <div className="space-y-3 pl-1 mb-6">
                {c.contextes.map((ctx, idx) => (
                  <div key={idx} className="bg-white/[0.01] border border-white/[0.03] p-3 rounded-xl group-hover:bg-white/[0.02] transition-colors">
                    <div className="flex items-center justify-between mb-1">
                      <a 
                        href="#projets" 
                        className="text-xs font-mono font-bold text-purple-400 hover:underline inline-flex items-center gap-1"
                      >
                        📁 {ctx.projet}
                      </a>
                      <span className="text-[10px] uppercase font-mono px-1.5 py-0.5 bg-purple-500/10 text-purple-300 rounded border border-purple-500/10">
                        Preuve Application
                      </span>
                    </div>
                    <p className="text-gray-400 text-xs leading-relaxed">
                      {ctx.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Technologies associées (cliquables vers #stack) */}
            <div className="flex flex-wrap gap-1.5 pt-3 border-t border-white/5">
              {c.stack.map((tech) => (
                <a 
                  key={tech} 
                  href="#stack" 
                  className="text-[11px] font-mono px-2.5 py-1 bg-purple-500/5 text-purple-300/90 border border-purple-500/10 rounded-md transition-all hover:bg-purple-500/20 hover:border-purple-400/40 hover:text-purple-200"
                >
                  {tech}
                </a>
              ))}
            </div>

          </div>
        ))}
      </div>
    </section>
  )
}

export default Competence