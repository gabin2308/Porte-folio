import React, { useState } from 'react'

// Icônes SVG intégrées pour une cohérence graphique parfaite
const MailIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-purple-400 group-hover:scale-110 transition-transform duration-300"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
)

const GithubIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-purple-400 group-hover:scale-110 transition-transform duration-300"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
)

const LinkedinIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-purple-400 group-hover:scale-110 transition-transform duration-300"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
)

const ArrowIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-600 group-hover:text-purple-400 group-hover:translate-x-1 transition-all duration-300 ml-auto hidden sm:block"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
)

const DownloadIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
)

function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  
  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData({ ...formData, [name]: value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Utilisation de mailto pour ouvrir le client mail de l'utilisateur de manière automatique
    const subject = encodeURIComponent(`Contact Portfolio - ${formData.name}`)
    const body = encodeURIComponent(`Bonjour Gabin,\n\n${formData.message}\n\nPour me recontacter : ${formData.email}`)
    window.location.href = `mailto:atanasegabintresor@gmail.com?subject=${subject}&body=${body}`
  }

  const contacts = [
    {
      label: "Email",
      valeur: "atanasegabintresor@gmail.com",
      lien: "mailto:atanasegabintresor@gmail.com",
      icon: <MailIcon />,
      target: "_self"
    },
    {
      label: "GitHub",
      valeur: "github.com/gabin2308",
      lien: "https://github.com/gabin2308",
      icon: <GithubIcon />,
      target: "_blank"
    },
    {
      label: "LinkedIn",
      valeur: "linkedin.com/in/atanase-gabin-ateba",
      lien: "https://www.linkedin.com/in/atanase-gabin-ateba-b79211393?utm_source=share_via&utm_content=profile&utm_medium=member_android",
      icon: <LinkedinIcon />,
      target: "_blank"
    }
  ]

  return (
    <section id="contact" className="py-28 px-6 max-w-5xl mx-auto selection:bg-purple-500/30">
      
      {/* En-tête de section */}
      <div className="mb-14 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
        <div>
          <p className="text-xs tracking-widest text-purple-400 font-mono uppercase mb-2">
            {/* Connexion */}
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">
            Restons en <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-400">contact</span>
          </h2>
          <p className="text-gray-400 text-sm md:text-base mt-4 max-w-xl leading-relaxed">
            Une opportunité de stage, un projet ou une simple question technique ? N'hésitez pas à me joindre ou à récupérer mon CV.
          </p>
        </div>

        {/* Bouton Télécharger le CV */}
        <div className="shrink-0">
          <a
            href="/CV_ATEBA_ATANASE_GABIN_BUT2_Informatique.pdf-5.pdf"
            download="CV_ATEBA_ATANASE_GABIN_BUT2_Informatique_Alternance.pdf"
            className="inline-flex items-center text-xs font-mono font-bold uppercase tracking-wider px-5 py-3.5 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-xl shadow-lg hover:from-purple-500 hover:to-indigo-500 transition-all duration-300 hover:-translate-y-1"
          >
            <DownloadIcon />
            Télécharger mon CV (PDF)
          </a>
        </div>
      </div>

      {/* Grid deux colonnes : Liens vs Formulaire */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">
        
        {/* Colonne Gauche : Réseaux (2/5) */}
        <div className="flex flex-col gap-4 lg:col-span-2">
          {contacts.map((c) => (
            <a
              key={c.label}
              href={c.lien}
              target={c.target}
              rel="noopener noreferrer"
              className="group flex items-center gap-5 bg-gradient-to-r from-white/[0.02] to-transparent border border-white/5 rounded-2xl p-5 hover:border-purple-500/30 hover:bg-white/[0.01] hover:-translate-y-0.5 transition-all duration-300"
            >
              <div className="w-11 h-11 rounded-xl bg-white/[0.02] border border-white/5 group-hover:border-purple-500/20 flex items-center justify-center transition-colors">
                {c.icon}
              </div>
              <div>
                <p className="text-white font-semibold tracking-tight group-hover:text-purple-400 transition-colors">
                  {c.label}
                </p>
                <p className="text-gray-500 text-sm font-mono mt-0.5 break-all sm:break-normal">
                  {c.valeur}
                </p>
              </div>
              <ArrowIcon />
            </a>
          ))}
        </div>

        {/* Colonne Droite : Formulaire Direct (3/5) */}
        <div className="lg:col-span-3 bg-gradient-to-b from-white/[0.02] to-transparent border border-white/5 rounded-2xl p-6 md:p-8">
          <h3 className="text-white font-bold text-lg mb-6 tracking-tight">
            M'envoyer un message direct
          </h3>
          
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-mono uppercase text-gray-400 mb-2">Nom / Entreprise</label>
                <input 
                  type="text" 
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  placeholder="John Doe"
                  className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-purple-500/50 transition-colors"
                />
              </div>
              <div>
                <label className="block text-xs font-mono uppercase text-gray-400 mb-2">Votre Email</label>
                <input 
                  type="email" 
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  placeholder="john@example.com"
                  className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-purple-500/50 transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-mono uppercase text-gray-400 mb-2">Message</label>
              <textarea 
                rows="4"
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                required
                placeholder="Bonjour Gabin, j'ai vu vos projets de BUT et j'aimerais échanger avec vous concernant..."
                className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-purple-500/50 transition-colors resize-none"
              ></textarea>
            </div>

            <button 
              type="submit"
              className="w-full font-mono text-xs font-bold uppercase tracking-wider text-center py-3.5 bg-white/5 hover:bg-purple-500/10 border border-white/10 hover:border-purple-500/30 text-purple-300 rounded-xl transition-all duration-300"
            >
              Envoyer le message 
            </button>
          </form>
        </div>

      </div>

    </section>
  )
}

export default Contact