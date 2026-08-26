// import { useState } from 'react'

// const stack = [
//   {
//     categorie: "Frontend",
//     techs: [
//       { nom: "React", niveau: 80, description: "Utilisé dans SAE_COLIS, Resto et l'app Ambassade. Maîtrise des hooks, Context API et React Router." },
//       { nom: "Vite", niveau: 75, description: "Setup et configuration de projets React/Vite avec proxy et variables d'environnement." },
//       { nom: "Tailwind CSS", niveau: 85, description: "Utilisé dans tous mes projets récents pour des interfaces responsives et modernes." },
//       { nom: "JavaScript", niveau: 78, description: "Maîtrise des concepts ES6+, async/await, fetch et manipulation du DOM." },
//     ]
//   },
//   {
//     categorie: "Backend",
//     techs: [
//       { nom: "Flask", niveau: 90, description: "Framework principal. Architecture Blueprint + Service + DAO sur tous mes projets Python." },
//       { nom: "Spring Boot", niveau: 65, description: "Utilisé pour le projet Starfish avec Leaflet, MockMvc et gestion d'exceptions globales." },
//       { nom: "Node.js", niveau: 60, description: "Exercices progressifs sur fs, async/await et création d'APIs avec Express." },
//       { nom: "Express.js", niveau: 60, description: "Création de routes dynamiques avec req.params et middleware." },
//       { nom: "PHP", niveau: 70, description: "Développement MVC sur SAES401_Jupiter5 avec PDO et architecture Modèle/DAO." },
//     ]
//   },
//   {
//     categorie: "Base de données",
//     techs: [
//       { nom: "SQLite", niveau: 85, description: "Base de données principale sur Flask. Maîtrise des schémas, relations et requêtes complexes." },
//       { nom: "PostgreSQL", niveau: 70, description: "Étudié en R403 avec JSONB, dénormalisation et formes normales." },
//       { nom: "MySQL", niveau: 72, description: "Utilisé sur les projets PHP avec PDO et requêtes DATEDIFF." },
//     ]
//   },
//   {
//     categorie: "Langages",
//     techs: [
//       { nom: "Python", niveau: 88, description: "Langage principal. Gestion de fichiers, exceptions, POO et développement web avec Flask." },
//       { nom: "Java", niveau: 70, description: "Utilisé avec Spring Boot et Android. Maîtrise de la POO et des annotations Spring." },
//       { nom: "PHP", niveau: 70, description: "Développement MVC, PDO, CAS auth et génération de PDF avec TCPDF." },
//       { nom: "Kotlin", niveau: 55, description: "Développement Android avec ViewBinding et layouts." },
//     ]
//   },
//   {
//     categorie: "Outils",
//     techs: [
//       { nom: "Git", niveau: 80, description: "Gestion de branches, merges, résolution de conflits et travail en équipe." },
//       { nom: "GitHub", niveau: 80, description: "Hébergement de projets, pull requests et collaboration." },
//       { nom: "VS Code", niveau: 90, description: "Éditeur principal avec extensions et configuration avancée." },
//       { nom: "Postman", niveau: 75, description: "Tests d'APIs REST sur tous mes projets backend." },
//       { nom: "Maven", niveau: 60, description: "Gestion des dépendances sur les projets Spring Boot." },
//     ]
//   },
//   {
//     categorie: "Mobile",
//     techs: [
//       { nom: "Android", niveau: 60, description: "Développement d'applications Android avec layouts XML et navigation." },
//       { nom: "Kotlin", niveau: 55, description: "Utilisé pour des projets Android avec ViewBinding." },
//       { nom: "ViewBinding", niveau: 60, description: "Liaison de vues Android pour éviter findViewById." },
//     ]
//   },
// ]

// function NiveauLabel(niveau) {
//   if (niveau >= 85) return "Expert"
//   if (niveau >= 70) return "Avancé"
//   if (niveau >= 55) return "Intermédiaire"
//   return "Débutant"
// }

// function NiveauColor(niveau) {
//   if (niveau >= 85) return "bg-purple-500"
//   if (niveau >= 70) return "bg-blue-500"
//   if (niveau >= 55) return "bg-teal-500"
//   return "bg-gray-500"
// }

// function Stack() {
//   const [openCategorie, setOpenCategorie] = useState(null)
//   const [drawer, setDrawer] = useState(null)

//   const toggleCategorie = (cat) => {
//     setOpenCategorie(openCategorie === cat ? null : cat)
//     setDrawer(null)
//   }

//   return (
//     <section id="stack" className="py-24 px-6 max-w-5xl mx-auto relative">
//       <h2 className="text-3xl font-bold text-white mb-3">Stack technique</h2>
//       <p className="text-gray-500 text-sm mb-12">Clique sur une catégorie pour voir les niveaux, puis sur une techno pour les détails</p>

//       <div className="grid md:grid-cols-2 gap-4">
//         {stack.map((groupe) => (
//           <div
//             key={groupe.categorie}
//             className={`border rounded-xl overflow-hidden transition-all duration-300 ${openCategorie === groupe.categorie ? 'border-purple-400/50' : 'border-white/10'}`}
//           >
//             <button
//               onClick={() => toggleCategorie(groupe.categorie)}
//               className="w-full flex justify-between items-center px-6 py-4 hover:bg-white/5 transition-colors"
//             >
//               <span className="text-white font-medium">{groupe.categorie}</span>
//               <span className={`text-purple-400 text-lg transition-transform duration-300 ${openCategorie === groupe.categorie ? 'rotate-180' : ''}`}>
//                 ↓
//               </span>
//             </button>

//             {openCategorie === groupe.categorie && (
//               <div className="px-6 pb-6 flex flex-col gap-4 border-t border-white/10 pt-4">
//                 {groupe.techs.map((tech) => (
//                   <button
//                     key={tech.nom}
//                     onClick={() => setDrawer(drawer?.nom === tech.nom ? null : tech)}
//                     className="text-left group"
//                   >
//                     <div className="flex justify-between items-center mb-1">
//                       <span className={`text-sm font-medium transition-colors ${drawer?.nom === tech.nom ? 'text-purple-400' : 'text-gray-300 group-hover:text-white'}`}>
//                         {tech.nom}
//                       </span>
//                       <span className="text-xs text-gray-500 font-mono">{NiveauLabel(tech.niveau)} — {tech.niveau}%</span>
//                     </div>
//                     <div className="w-full bg-white/10 rounded-full h-1.5">
//                       <div
//                         className={`${NiveauColor(tech.niveau)} h-1.5 rounded-full transition-all duration-700`}
//                         style={{ width: `${tech.niveau}%` }}
//                       />
//                     </div>
//                   </button>
//                 ))}
//               </div>
//             )}
//           </div>
//         ))}
//       </div>

//       {/* Drawer */}
//       <div className={`fixed top-0 right-0 h-full w-80 bg-[#0f0f1a] border-l border-white/10 z-50 p-8 flex flex-col gap-6 transition-transform duration-300 ${drawer ? 'translate-x-0' : 'translate-x-full'}`}>
//         {drawer && (
//           <>
//             <button
//               onClick={() => setDrawer(null)}
//               className="self-end text-gray-500 hover:text-white transition-colors text-sm"
//             >
//               ✕ Fermer
//             </button>
//             <div>
//               <h3 className="text-white text-2xl font-bold mb-1">{drawer.nom}</h3>
//               <span className="text-purple-400 text-sm font-mono">{NiveauLabel(drawer.niveau)} — {drawer.niveau}%</span>
//             </div>
//             <div className="w-full bg-white/10 rounded-full h-2">
//               <div
//                 className={`${NiveauColor(drawer.niveau)} h-2 rounded-full transition-all duration-700`}
//                 style={{ width: `${drawer.niveau}%` }}
//               />
//             </div>
//             <p className="text-gray-400 leading-relaxed text-sm">{drawer.description}</p>
//           </>
//         )}
//       </div>

//       {drawer && (
//         <div
//           onClick={() => setDrawer(null)}
//           className="fixed inset-0 bg-black/40 z-40"
//         />
//       )}
//     </section>
//   )
// }

// export default Stack

import { useState } from 'react'

// Les icônes SVG restent identiques
const FolderIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-purple-400 mr-2 inline-block"><path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/></svg>
)

const ChevronIcon = ({ isOpen }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`text-purple-400 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}><path d="m6 9 6 6 6-6"/></svg>
)

// --- TON TABLEAU DE PROJETS POUR LA RECHERCHE DYNAMIQUE ---
const projets = [
  { id: "sae-colis", titre: "SAE Colis", techs: ["React", "Flask", "SQLite", "Tailwind CSS", "JavaScript", "Python"] },
  { id: "starfish", titre: "Starfish", techs: ["Spring Boot", "Java", "PostgreSQL", "Maven"] },
  { id: "stackwise", titre: "StackWise", techs: ["React", "Flask", "FastAPI", "PostgreSQL", "Docker"] },
  { id: "jupiter5", titre: "SAES401 Jupiter 5", techs: ["PHP", "MySQL"] },
  { id: "ambassade", titre: "Sigesacam", techs: ["React", "Flask", "Tailwind CSS","Render","CI/CD"] },
  { id: "resto", titre: "Resto", techs: ["React", "Flask", "Tailwind CSS", "SQLite"] },
  { id: "eventhub", titre: "EventHub", techs: ["React", "Flask", "FastAPI", "PostgreSQL", "Docker"] },
  { id: "portfolio", titre: "Portfolio", techs: ["React", "Tailwind CSS"] },
]

const stack = [
  {
    categorie: "Frontend",
    techs: [
      { nom: "React", niveau: 80, description: "Utilisé dans SAE_COLIS, Resto et l'app Ambassade. Maîtrise des hooks, Context API et React Router." },
      { nom: "Vite", niveau: 75, description: "Setup et configuration de projets React/Vite avec proxy et variables d'environnement." },
      { nom: "Tailwind CSS", niveau: 85, description: "Utilisé dans tous mes projets récents pour des interfaces responsives et modernes." },
      { nom: "JavaScript", niveau: 78, description: "Maîtrise des concepts ES6+, async/await, fetch et manipulation du DOM." },
      { nom: "Flutter", niveau: 45, description: "Développement d'applications mobiles cross-platform avec Dart." },
    ]
  },
  {
    categorie: "Backend",
    techs: [
      {nom: "FastAPI", niveau: 85, description: "Framework moderne pour créer des APIs rapides et performantes avec Python."},
      { nom: "Flask", niveau: 90, description: "Framework principal. Architecture Blueprint + Service + DAO sur tous mes projets Python." },
      { nom: "Spring Boot", niveau: 65, description: "Utilisé pour le projet Starfish avec Leaflet, MockMvc et gestion d'exceptions globales." },
      { nom: "Node.js", niveau: 60, description: "Exercices progressifs sur fs, async/await et création d'APIs avec Express." },
      { nom: "Express.js", niveau: 60, description: "Création de routes dynamiques avec req.params et middleware." },
      { nom: "PHP", niveau: 70, description: "Développement MVC sur SAES401_Jupiter5 avec PDO et architecture Modèle/DAO." },
    ]
  },
  {
    categorie: "Base de données",
    techs: [
      { nom: "SQLite", niveau: 85, description: "Base de données principale sur Flask. Maîtrise des schémas, relations et requêtes complexes." },
      { nom: "PostgreSQL", niveau: 70, description: "Étudié en profondeur : JSONB, dénormalisation et formes normales." },
      { nom: "MySQL", niveau: 72, description: "Utilisé sur les projets PHP avec PDO et requêtes de calculs d'intervalles (DATEDIFF)." },
    ]
  },
  {
    categorie: "Langages",
    techs: [
      { nom: "Python", niveau: 88, description: "Langage principal. Gestion de fichiers, exceptions, POO et développement web avec Flask." },
      { nom: "Java", niveau: 70, description: "Utilisé avec Spring Boot et Android. Maîtrise de la POO et des annotations Spring." },
      { nom: "PHP", niveau: 70, description: "Développement MVC, PDO, CAS auth et génération de PDF avec la librairie TCPDF." },
      { nom: "Kotlin", niveau: 55, description: "Développement Android avec ViewBinding et architecture moderne de layouts." },
      { nom: "Dart", niveau: 45, description: "Langage utilisé pour le développement d'applications mobiles avec Flutter." },
    ]
  },
  {
    categorie: "Outils & DevOps",
    techs: [
      { nom: "Git", niveau: 80, description: "Gestion de branches, merges, résolution de conflits complexes et travail en équipe." },
      { nom: "GitHub", niveau: 80, description: "Hébergement de projets, revues de code, pull requests et collaboration." },
      { nom: "VS Code", niveau: 90, description: "Éditeur principal avec extensions sur-mesure et configuration avancée." },
      { nom: "Postman", niveau: 75, description: "Tests unitaires et d'intégration d'APIs REST sur tous mes projets backend." },
      { nom: "Maven", niveau: 60, description: "Gestion du cycle de vie et des dépendances sur les projets Spring Boot." },
      { nom: "Docker", niveau: 50, description: "Conteneurisation d'applications pour un déploiement simplifié et reproductible." },
      { nom: "CI/CD", niveau: 45, description: "Mise en place de pipelines d'intégration et de déploiement continu pour automatiser les tests et le déploiement." },
      {nom: "Render", niveau: 80, description: "Plateforme cloud pour déployer mes applications web et backend avec facilité."}
    ]
  },
  {
    categorie: "Mobile",
    techs: [
      { nom: "Android", niveau: 60, description: "Développement d'applications Android natives avec layouts XML et architecture de navigation." },
      { nom: "Kotlin", niveau: 55, description: "Utilisé pour des projets Android avec cycle de vie d'activités." },
      { nom: "ViewBinding", niveau: 60, description: "Liaison sécurisée de vues Android pour éviter la redondance des findViewById." },
    ]
  },
]

function NiveauLabel(niveau) {
  if (niveau >= 85) return "Expert"
  if (niveau >= 70) return "Avancé"
  if (niveau >= 55) return "Intermédiaire"
  return "Débutant"
}

function Stack() {
  const [openCategorie, setOpenCategorie] = useState(null)
  const [drawer, setDrawer] = useState(null)

  const toggleCategorie = (cat) => {
    setOpenCategorie(openCategorie === cat ? null : cat)
    setDrawer(null)
  }

  // --- LOGIQUE INTERACTIVE ---
  // On filtre dynamiquement les projets qui contiennent le nom de la techno ouverte dans le Drawer
  const projetsAssocies = projets.filter(p => p.techs.includes(drawer?.nom))

  return (
    <section id="stack" className="py-28 px-6 max-w-5xl mx-auto relative selection:bg-purple-500/30">
      
      <div className="mb-14">
        <p className="text-xs tracking-widest text-purple-400 font-mono uppercase mb-2"></p>
        <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">
          Stack <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-400">technique</span>
        </h2>
        <p className="text-gray-500 text-sm font-mono mt-3">&gt; Explore mes compétences et découvre les projets associés.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {stack.map((groupe) => {
          const isOpen = openCategorie === groupe.categorie
          return (
            <div
              key={groupe.categorie}
              className={`bg-gradient-to-b from-white/[0.02] to-transparent border rounded-2xl overflow-hidden transition-all duration-300 ${
                isOpen ? 'border-purple-500/40 shadow-lg shadow-purple-500/[0.02]' : 'border-white/5 hover:border-white/10'
              }`}
            >
              <button
                onClick={() => toggleCategorie(groupe.categorie)}
                className="w-full flex justify-between items-center px-6 py-4 hover:bg-white/[0.02] transition-colors text-left"
              >
                <span className="text-white font-semibold tracking-tight flex items-center">
                  <FolderIcon /> {groupe.categorie}
                </span>
                <ChevronIcon isOpen={isOpen} />
              </button>

              {isOpen && (
                <div className="px-6 pb-6 flex flex-col gap-4 border-t border-white/5 pt-4 bg-[#0a0b10]/40">
                  {groupe.techs.map((tech) => {
                    const isSelectedInDrawer = drawer?.nom === tech.nom && drawer?.parentCat === groupe.categorie
                    
                    return (
                      <button
                        key={tech.nom}
                        onClick={() => setDrawer(isSelectedInDrawer ? null : { ...tech, parentCat: groupe.categorie })}
                        className="text-left group w-full"
                      >
                        <div className="flex justify-between items-center mb-1.5">
                          <span className={`text-sm font-medium transition-colors ${isSelectedInDrawer ? 'text-purple-400' : 'text-gray-300 group-hover:text-white'}`}>
                            {tech.nom}
                          </span>
                          <span className="text-[11px] text-gray-500 font-mono">
                            {NiveauLabel(tech.niveau)} • {tech.niveau}%
                          </span>
                        </div>
                        <div className="w-full bg-white/5 border border-white/5 rounded-full h-2 overflow-hidden">
                          <div className="bg-gradient-to-r from-purple-600 to-indigo-500 h-full rounded-full transition-all duration-1000 ease-out" style={{ width: `${tech.niveau}%` }} />
                        </div>
                      </button>
                    )
                  })}
                </div>
              )}
            </div>
          )
        })}
      </div>

      {/* Drawer Intuitif Style IDE */}
      <div className={`fixed top-0 right-0 h-full w-85 bg-[#090a10]/95 backdrop-blur-xl border-l border-white/10 z-50 flex flex-col transition-transform duration-300 shadow-2xl ${drawer ? 'translate-x-0' : 'translate-x-full'}`}>
        {drawer && (
          <>
            <div className="flex items-center justify-between px-6 py-4 bg-[#12131a] border-b border-white/5">
              <span className="text-xs font-mono text-gray-500">details_{drawer.nom.toLowerCase().replace(/\s+/g, '')}</span>
              <button onClick={() => setDrawer(null)} className="text-gray-400 hover:text-white transition-colors text-xs font-mono bg-white/5 hover:bg-white/10 px-2.5 py-1 rounded-md">✕ fermer</button>
            </div>
            
            <div className="p-8 flex flex-col gap-6 h-full overflow-y-auto">
              <div>
                <h3 className="text-white text-2xl font-bold tracking-tight mb-1">{drawer.nom}</h3>
                <span className="inline-block text-xs font-mono px-2.5 py-1 bg-purple-500/10 text-purple-400 border border-purple-500/20 rounded-md mt-1">
                  {NiveauLabel(drawer.niveau)} — {drawer.niveau}%
                </span>
              </div>
              
              <div className="w-full bg-white/5 border border-white/5 rounded-full h-2 overflow-hidden">
                <div className="bg-gradient-to-r from-purple-600 to-indigo-500 h-full rounded-full" style={{ width: `${drawer.niveau}%` }} />
              </div>
              
              <div className="border-t border-white/5 pt-4">
                <p className="text-gray-400 leading-relaxed text-sm font-sans mb-6">
                  {drawer.description}
                </p>

                {/* --- NOUVELLE INTERFACE : PROJETS ASSOCIÉS --- */}
                <div className="border-t border-white/5 pt-5 mt-4">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-purple-400 mb-3">
                     Réalisations avec {drawer.nom}
                  </h4>
                  
                  {projetsAssocies.length > 0 ? (
                    <div className="flex flex-col gap-2">
                      {projetsAssocies.map(projet => (
                        <a
                          key={projet.id}
                          href={`#projets`} // Pointe vers la section Projets globale
                          onClick={() => setDrawer(null)} // Ferme le tiroir pour laisser voir la page
                          className="flex justify-between items-center w-full p-3 rounded-xl bg-white/[0.02] border border-white/5 hover:border-purple-500/30 hover:bg-purple-500/[0.02] transition-all group/item"
                        >
                          <span className="text-sm text-gray-300 group-hover/item:text-white font-medium">
                            {projet.titre}
                          </span>
                          <span className="text-[11px] font-mono text-purple-400/70 group-hover/item:text-purple-400 flex items-center gap-1">
                            voir <span>→</span>
                          </span>
                        </a>
                      ))}
                    </div>
                  ) : (
                    <p className="text-xs font-mono text-gray-600 italic">
                      Aucun projet public associé enregistré.
                    </p>
                  )}
                </div>
                {/* ------------------------------------------- */}

              </div>
            </div>
          </>
        )}
      </div>

      {/* Overlay */}
      {drawer && <div onClick={() => setDrawer(null)} className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 transition-opacity duration-300" />}
    </section>
  )
}

export default Stack