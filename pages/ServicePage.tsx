
import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { SERVICES } from '../constants';
import type { Service, SubService } from '../types';
import { CheckCircleIcon } from '../components/IconComponents';

const AccordionItem: React.FC<{ faq: { question: string; answer: string }, isOpen: boolean, onClick: () => void }> = ({ faq, isOpen, onClick }) => {
    return (
        <div className="border-b border-gray-200">
            <button
                onClick={onClick}
                className="w-full text-left py-4 px-2 flex justify-between items-center focus:outline-none"
            >
                <span className="text-lg font-medium text-brand-primary">{faq.question}</span>
                <span className={`transform transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}>
                    <svg className="w-6 h-6 text-brand-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                </span>
            </button>
            {isOpen && (
                <div className="pb-4 px-2 text-gray-600">
                    <p>{faq.answer}</p>
                </div>
            )}
        </div>
    );
};

const ContactForm: React.FC = () => {
    // A simple form, no submission logic for this example
    return (
        <form className="space-y-4">
            <div>
                <label htmlFor="name" className="sr-only">Nome</label>
                <input type="text" id="name" placeholder="Seu nome completo" className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-accent focus:outline-none" />
            </div>
             <div>
                <label htmlFor="email" className="sr-only">E-mail</label>
                <input type="email" id="email" placeholder="Seu melhor e-mail" className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-accent focus:outline-none" />
            </div>
            <div>
                <label htmlFor="phone" className="sr-only">Telefone / WhatsApp</label>
                <input type="tel" id="phone" placeholder="Seu Telefone / WhatsApp" className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-accent focus:outline-none" />
            </div>
            <div>
                <label htmlFor="message" className="sr-only">Mensagem</label>
                <textarea id="message" rows={4} placeholder="Conte-nos brevemente sobre o seu caso" className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-accent focus:outline-none"></textarea>
            </div>
            <button type="submit" className="w-full bg-brand-accent text-white font-bold py-3 px-6 rounded-lg hover:bg-yellow-600 transition duration-300 text-lg">
                Enviar para Análise
            </button>
        </form>
    );
}

const ServicePage: React.FC = () => {
  const { serviceId } = useParams<{ serviceId: string }>();
  const navigate = useNavigate();
  const [service, setService] = useState<Service | null>(null);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [activeTab, setActiveTab] = useState<string>('general');


  useEffect(() => {
    window.scrollTo(0, 0);
    const currentService = SERVICES.find(s => s.id === serviceId);
    if (currentService) {
      setService(currentService);
      setActiveTab('general');
    } else {
      // Handle not found service, maybe redirect to a 404 page or homepage
      navigate('/');
    }
  }, [serviceId, navigate]);

  if (!service) {
    return <div>Carregando...</div>; // Or a proper loading spinner
  }
  
  const GeneralContent: React.FC = () => (
    <>
      <section className="mb-12">
          <h2 className="text-3xl font-bold font-serif text-brand-primary mb-6">Problemas que Resolvemos</h2>
          <div className="space-y-4">
              {service!.problems.map((problem, index) => (
                  <div key={index} className="flex items-start">
                      <CheckCircleIcon className="h-6 w-6 text-red-500 mr-3 mt-1 flex-shrink-0" />
                      <p className="text-gray-700 text-lg">{problem}</p>
                  </div>
              ))}
          </div>
      </section>

      <section className="mb-12">
          <h2 className="text-3xl font-bold font-serif text-brand-primary mb-6">Como Podemos Ajudar</h2>
          <div className="space-y-4">
              {service!.solutions.map((solution, index) => (
                  <div key={index} className="flex items-start">
                      <CheckCircleIcon className="h-6 w-6 text-green-500 mr-3 mt-1 flex-shrink-0" />
                      <p className="text-gray-700 text-lg">{solution}</p>
                  </div>
              ))}
          </div>
      </section>
      
      <section>
          <h2 className="text-3xl font-bold font-serif text-brand-primary mb-6">Perguntas Frequentes</h2>
            <div className="w-full">
                {service!.faq.map((faq, index) => (
                <AccordionItem 
                    key={index} 
                    faq={faq} 
                    isOpen={openFaqIndex === index}
                    onClick={() => setOpenFaqIndex(openFaqIndex === index ? null : index)}
                />
                ))}
            </div>
      </section>
    </>
  );

  const SubServiceContent: React.FC<{subService: SubService}> = ({ subService }) => (
    <div>
        <h2 className="text-3xl font-bold font-serif text-brand-primary mb-4">{subService.title}</h2>
        <p className="text-lg text-gray-700 mb-6">{subService.description}</p>
        <div className="space-y-4">
            {subService.details.map((detail, index) => (
                <div key={index} className="flex items-start">
                    <CheckCircleIcon className="h-6 w-6 text-green-500 mr-3 mt-1 flex-shrink-0" />
                    <p className="text-gray-700 text-lg">{detail}</p>
                </div>
            ))}
        </div>
    </div>
  );

  const hasSubServices = service.subServices && service.subServices.length > 0;

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative text-white py-20 md:py-28 bg-brand-primary">
         <div className="absolute inset-0 bg-cover bg-center opacity-10" style={{backgroundImage: `url(${service.hero.image})`}}></div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold font-serif mb-4 leading-tight">{service.hero.title}</h1>
            <p className="text-lg md:text-xl text-gray-200 mb-8">{service.hero.subtitle}</p>
            <a href="#contact-form" className="bg-brand-accent text-white font-bold py-3 px-8 rounded-lg hover:bg-yellow-600 transition duration-300 text-lg shadow-lg">
              Fale com um Especialista
            </a>
          </div>
        </div>
      </section>
      
      <div className="container mx-auto px-6 py-16 md:py-24">
          <div className="grid lg:grid-cols-3 gap-12">
              <div className="lg:col-span-2">
                  {hasSubServices ? (
                    <div>
                      <div className="border-b border-gray-200">
                        <nav className="-mb-px flex space-x-8 overflow-x-auto" aria-label="Tabs">
                          <button
                            onClick={() => setActiveTab('general')}
                            className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-lg focus:outline-none ${
                              activeTab === 'general'
                                ? 'border-brand-accent text-brand-primary'
                                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                            }`}
                          >
                            Visão Geral
                          </button>
                          {service.subServices!.map((sub) => (
                            <button
                              key={sub.id}
                              onClick={() => setActiveTab(sub.id)}
                              className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-lg focus:outline-none ${
                                activeTab === sub.id
                                  ? 'border-brand-accent text-brand-primary'
                                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                              }`}
                            >
                              {sub.title}
                            </button>
                          ))}
                        </nav>
                      </div>
                      <div className="pt-8">
                        {activeTab === 'general' && <GeneralContent />}
                        {service.subServices!.map((sub) =>
                          activeTab === sub.id ? <SubServiceContent key={sub.id} subService={sub} /> : null
                        )}
                      </div>
                    </div>
                  ) : (
                    <GeneralContent />
                  )}
              </div>

              {/* Contact Form Sidebar */}
              <aside id="contact-form" className="lg:sticky top-28 h-fit">
                  <div className="bg-gray-50 p-8 rounded-lg shadow-lg">
                      <h3 className="text-2xl font-bold text-brand-primary mb-1 text-center">Consulta Inicial</h3>
                      <p className="text-gray-600 mb-6 text-center">Preencha o formulário e nossa equipe entrará em contato.</p>
                      <ContactForm />
                  </div>
              </aside>
          </div>
      </div>
    </div>
  );
};

export default ServicePage;