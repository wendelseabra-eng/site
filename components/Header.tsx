
import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { CSLogo, MenuIcon, XIcon } from './IconComponents';

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinkClasses = "text-gray-600 hover:text-brand-primary transition duration-300 font-medium";
  const activeNavLinkClasses = "text-brand-primary";

  const navLinks = (
    <>
      <NavLink to="/" className={({isActive}) => isActive ? `${navLinkClasses} ${activeNavLinkClasses}` : navLinkClasses} onClick={() => setIsOpen(false)}>Início</NavLink>
      <NavLink to="/sobre" className={({isActive}) => isActive ? `${navLinkClasses} ${activeNavLinkClasses}` : navLinkClasses} onClick={() => setIsOpen(false)}>Sobre Nós</NavLink>
      <NavLink to="/contato" className={({isActive}) => isActive ? `${navLinkClasses} ${activeNavLinkClasses}` : navLinkClasses} onClick={() => setIsOpen(false)}>Contato</NavLink>
    </>
  );

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-6 py-4">
        <div className="flex justify-between items-center">
          <Link to="/" className="flex items-center space-x-2">
            <CSLogo className="h-10 w-auto text-brand-primary" />
            <span className="font-serif text-xl font-bold text-brand-secondary">Chaveiro e Seabra</span>
          </Link>

          <nav className="hidden md:flex items-center space-x-8">
            {navLinks}
          </nav>
          
          <div className="hidden md:block">
             <Link to="/contato" className="bg-brand-accent text-white font-bold py-2 px-6 rounded-lg hover:bg-yellow-600 transition duration-300 shadow-sm">
                Fale com um Especialista
            </Link>
          </div>

          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} aria-label="Toggle menu">
              {isOpen ? <XIcon className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-200">
          <nav className="flex flex-col items-center space-y-4 py-4">
            {navLinks}
             <Link to="/contato" onClick={() => setIsOpen(false)} className="bg-brand-accent text-white font-bold py-3 px-8 rounded-lg hover:bg-yellow-600 transition duration-300 w-11/12 text-center">
                Fale com um Especialista
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
