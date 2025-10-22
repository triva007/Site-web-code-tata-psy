import React, { useState, useEffect } from 'react';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '#pourquoi-consulter', label: 'Pourquoi Consulter' },
    { href: '#approches', label: 'Approches' },
    { href: '#a-propos', label: 'À propos' },
    { href: '#tarifs', label: 'Tarifs' },
    { href: '#contact', label: 'Contact' },
  ];

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${isScrolled || isMenuOpen ? 'bg-brand-bg/90 shadow-md backdrop-blur-sm' : 'bg-transparent'}`}>
      <div className="container mx-auto px-6 py-4">
        <div className="flex justify-between items-center">
          <a href="#" className="text-xl font-serif font-bold text-brand-deep-blue">
            Dr. Johanna Auvray Unglik
            <span className="block text-xs font-sans font-light text-brand-text">Psychologue Clinicienne</span>
          </a>
          
          <nav className="hidden md:flex items-center space-x-6">
            {navLinks.map(link => (
              <a key={link.href} href={link.href} className="text-brand-text hover:text-brand-soft-rose transition-colors">{link.label}</a>
            ))}
            <a href="mailto:psy.auvray@gmail.com" className="bg-brand-soft-rose text-white px-5 py-2 rounded-full text-sm font-medium hover:bg-opacity-90 transition-all transform hover:scale-105">
              Prendre RDV
            </a>
          </nav>

          <div className="md:hidden">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} aria-label="Ouvrir le menu">
              <svg className="w-6 h-6 text-brand-deep-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16m-7 6h7"}></path>
              </svg>
            </button>
          </div>
        </div>
        
        {isMenuOpen && (
          <nav className="md:hidden mt-4 flex flex-col items-center space-y-4">
            {navLinks.map(link => (
              <a key={link.href} href={link.href} onClick={() => setIsMenuOpen(false)} className="text-brand-text hover:text-brand-soft-rose transition-colors py-2">{link.label}</a>
            ))}
            <a href="mailto:psy.auvray@gmail.com" className="bg-brand-soft-rose text-white px-6 py-3 rounded-full font-medium hover:bg-opacity-90 transition-all transform hover:scale-105 w-full text-center">
              Prendre RDV
            </a>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;