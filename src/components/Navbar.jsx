import React from 'react'

function Navbar() {
  const navLinks = [
  { label: "À propos", href: "#à_propos" },
  { label: "Compétences", href: "#compétences" },
  { label: "Stack", href: "#stack" },
  { label: "Projets", href: "#projets" },
  { label: "Parcours", href: "#parcours" },
  { label: "Contact", href: "#contact" }
];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-[#090a10]/70 backdrop-blur-md border-b border-white/[0.03] selection:bg-purple-500/30">
      <div className="max-w-5xl mx-auto px-6 h-20 flex justify-between items-center">
        
        {/* Logo Style Code */}
        <a 
          href="#" 
          className="font-mono text-base font-bold tracking-tight text-white hover:opacity-90 transition-opacity"
        >
          gabin<span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-400">.dev</span>
        </a>

        {/* Liens de navigation desktop */}
        <ul className="flex items-center gap-8 text-sm font-medium">
          {navLinks.map((link) => (
            <li key={link.label}>
              <a 
                href={link.href} 
                className="text-gray-400 hover:text-purple-400 font-sans tracking-wide transition-colors duration-200 relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[1px] after:bg-purple-400 hover:after:w-full after:transition-all after:duration-300"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

      </div>
    </nav>
  )
}

export default Navbar