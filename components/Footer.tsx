
import React from 'react';
import { Link } from 'react-router-dom';
import { CSLogo, PhoneIcon, MailIcon, LocationMarkerIcon, WhatsAppIcon } from './IconComponents';
import { SERVICES } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-primary text-white">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          <div className="flex flex-col space-y-4">
            <Link to="/" className="flex items-center space-x-2">
              <CSLogo className="h-12 w-auto text-white" />
              <span className="font-serif text-2xl font-bold">Chaveiro e Seabra</span>
            </Link>
            <p className="text-gray-300">Advocacia especializada em defender seus direitos com expertise e atendimento humanizado.</p>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4 tracking-wider uppercase text-gray-200">Áreas de Atuação</h3>
            <ul className="space-y-2">
              {SERVICES.map(service => (
                <li key={service.id}>
                  <Link to={`/servicos/${service.id}`} className="text-gray-300 hover:text-brand-accent transition duration-300">{service.title}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4 tracking-wider uppercase text-gray-200">Contato</h3>
            <ul className="space-y-3 text-gray-300">
              <li className="flex items-start">
                <LocationMarkerIcon className="h-5 w-5 mr-3 mt-1 flex-shrink-0" />
                <span>Av. Principal, 123, Sala 45, Centro, Sua Cidade - UF, 12345-678</span>
              </li>
              <li className="flex items-center">
                <MailIcon className="h-5 w-5 mr-3" />
                <a href="mailto:contato@chaveiroeseabra.com" className="hover:text-brand-accent transition duration-300">contato@chaveiroeseabra.com</a>
              </li>
              <li className="flex items-center">
                <PhoneIcon className="h-5 w-5 mr-3" />
                <a href="tel:+5511999998888" className="hover:text-brand-accent transition duration-300">(11) 99999-8888</a>
              </li>
              <li className="flex items-center">
                <WhatsAppIcon className="h-5 w-5 mr-3" />
                <a href="https://wa.me/5511999998888" target="_blank" rel="noopener noreferrer" className="hover:text-brand-accent transition duration-300">Fale pelo WhatsApp</a>
              </li>
            </ul>
          </div>
          
          <div>
             <h3 className="font-bold text-lg mb-4 tracking-wider uppercase text-gray-200">Links Rápidos</h3>
             <ul className="space-y-2">
                <li><Link to="/sobre" className="text-gray-300 hover:text-brand-accent transition duration-300">Sobre Nós</Link></li>
                <li><Link to="/contato" className="text-gray-300 hover:text-brand-accent transition duration-300">Contato</Link></li>
                <li><Link to="/politica-de-privacidade" className="text-gray-300 hover:text-brand-accent transition duration-300">Política de Privacidade</Link></li>
                <li><Link to="/termos-de-uso" className="text-gray-300 hover:text-brand-accent transition duration-300">Termos de Uso</Link></li>
             </ul>
          </div>
        </div>
      </div>
      <div className="bg-black bg-opacity-20 py-4">
        <div className="container mx-auto px-6 text-center text-gray-400 text-sm">
          <p>&copy; {new Date().getFullYear()} Chaveiro e Seabra Advocacia. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
