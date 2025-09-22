
import React, { useEffect } from 'react';
import { LAWYERS } from '../constants';
import type { Lawyer } from '../types';

const LawyerCard: React.FC<{ lawyer: Lawyer, reverse?: boolean }> = ({ lawyer, reverse = false }) => (
  <div className={`flex flex-col md:flex-row items-center gap-8 md:gap-12 ${reverse ? 'md:flex-row-reverse' : ''}`}>
    <img src={lawyer.imageUrl} alt={`Foto de ${lawyer.name}`} className="w-48 h-48 md:w-64 md:h-64 object-cover rounded-full shadow-lg flex-shrink-0" />
    <div className={reverse ? 'md:text-right' : ''}>
      <h3 className="text-2xl md:text-3xl font-bold font-serif text-brand-primary">{lawyer.name}</h3>
      <p className="text-brand-accent font-semibold text-lg mb-2">{lawyer.title}</p>
      <p className="text-gray-600">{lawyer.bio}</p>
    </div>
  </div>
);


const AboutPage: React.FC = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="bg-brand-secondary text-white py-20 md:py-28 text-center">
        <div className="container mx-auto px-6">
          <h1 className="text-4xl md:text-6xl font-bold font-serif">Sobre Chaveiro e Seabra</h1>
          <p className="text-lg md:text-xl text-gray-200 mt-4 max-w-3xl mx-auto">Conheça a história, os valores e os profissionais dedicados a defender os seus direitos.</p>
        </div>
      </section>

      {/* Mission & Values Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold font-serif text-brand-primary mb-4">Nossa Missão</h2>
              <p className="text-gray-700 text-lg mb-8">
                Nossa missão é oferecer uma advocacia de excelência, pautada pela ética, transparência e por um atendimento humanizado. Buscamos não apenas resolver problemas jurídicos, mas construir relações de confiança e garantir que cada cliente se sinta seguro e amparado durante todo o processo.
              </p>
              <h2 className="text-3xl font-bold font-serif text-brand-primary mb-4">Nossos Valores</h2>
              <ul className="space-y-2 text-gray-700 text-lg">
                <li className="flex items-center"><span className="text-brand-accent mr-2 font-bold">&#10003;</span> Compromisso com o cliente</li>
                <li className="flex items-center"><span className="text-brand-accent mr-2 font-bold">&#10003;</span> Ética e Transparência</li>
                <li className="flex items-center"><span className="text-brand-accent mr-2 font-bold">&#10003;</span> Excelência Técnica</li>
                <li className="flex items-center"><span className="text-brand-accent mr-2 font-bold">&#10003;</span> Atendimento Humanizado</li>
              </ul>
            </div>
            <div className="hidden md:block">
              <img src="https://picsum.photos/600/500?random=mission" alt="Balança da justiça" className="rounded-lg shadow-xl" />
            </div>
          </div>
        </div>
      </section>
      
      {/* Team Section */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold font-serif text-brand-primary">Conheça Nossos Sócios</h2>
            <p className="text-lg text-gray-600 mt-4 max-w-2xl mx-auto">Profissionais com vasta experiência e dedicação integral à sua causa.</p>
          </div>
          <div className="space-y-16 max-w-4xl mx-auto">
            {LAWYERS.map((lawyer, index) => (
              <LawyerCard key={lawyer.name} lawyer={lawyer} reverse={index % 2 !== 0} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
