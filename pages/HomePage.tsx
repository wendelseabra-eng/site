
import React from 'react';
import { Link } from 'react-router-dom';
import { SERVICES, TESTIMONIALS, DIFFERENTIATORS } from '../constants';
import type { Service, Testimonial, Differentiator } from '../types';

const ServiceCard: React.FC<{ service: Service }> = ({ service }) => (
  <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 flex flex-col text-center items-center">
    <div className="bg-brand-accent text-white rounded-full p-4 mb-4">
      <service.icon className="h-8 w-8" />
    </div>
    <h3 className="text-xl font-bold font-serif text-brand-primary mb-2">{service.title}</h3>
    <p className="text-gray-600 mb-4 flex-grow">{service.shortDescription}</p>
    <Link to={`/servicos/${service.id}`} className="font-semibold text-brand-accent hover:text-yellow-600 transition duration-300">
      Saiba Mais &rarr;
    </Link>
  </div>
);

const TestimonialCard: React.FC<{ testimonial: Testimonial }> = ({ testimonial }) => (
    <div className="bg-white p-8 rounded-lg shadow-lg h-full flex flex-col">
        <p className="text-gray-600 italic mb-6 flex-grow">"{testimonial.quote}"</p>
        <div className="border-t border-gray-200 pt-4">
            <p className="font-bold text-brand-primary">{testimonial.name}</p>
            <p className="text-sm text-gray-500">{testimonial.role}</p>
            <p className="text-sm text-brand-accent font-semibold mt-2">{testimonial.result}</p>
        </div>
    </div>
);


const DifferentiatorItem: React.FC<{ item: Differentiator }> = ({ item }) => (
    <div className="flex items-start space-x-4">
        <div className="flex-shrink-0 bg-brand-primary text-white rounded-full p-3">
            <item.icon className="h-6 w-6" />
        </div>
        <div>
            <h4 className="text-lg font-bold text-brand-primary">{item.title}</h4>
            <p className="text-gray-600">{item.description}</p>
        </div>
    </div>
);

const HomePage: React.FC = () => {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative bg-brand-primary text-white py-20 md:py-32">
        <div className="absolute inset-0 bg-cover bg-center opacity-10" style={{backgroundImage: "url('https://picsum.photos/1920/1080?random=hero')"}}></div>
        <div className="container mx-auto px-6 text-center relative z-10">
          <h1 className="text-4xl md:text-6xl font-bold font-serif mb-4 leading-tight">Defendendo Seus Direitos, Garantindo Seu Futuro.</h1>
          <p className="text-lg md:text-xl text-gray-200 mb-8 max-w-3xl mx-auto">Assessoria jurídica especializada com atendimento humanizado e foco em resultados. Entenda seus direitos e lute por eles com nossa ajuda.</p>
          <Link to="/contato" className="bg-brand-accent text-white font-bold py-4 px-10 rounded-lg hover:bg-yellow-600 transition duration-300 text-lg shadow-lg">
            Agende Sua Consulta
          </Link>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-16 md:py-24 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold font-serif text-brand-primary">Nossas Áreas de Atuação</h2>
            <p className="text-lg text-gray-600 mt-4 max-w-2xl mx-auto">Oferecemos suporte jurídico especializado para proteger o que é mais importante para você.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.map(service => <ServiceCard key={service.id} service={service} />)}
          </div>
        </div>
      </section>
      
      {/* Why Us Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
                <div className="space-y-8">
                    <h2 className="text-3xl md:text-4xl font-bold font-serif text-brand-primary">Por que escolher Chaveiro e Seabra?</h2>
                    <p className="text-lg text-gray-600">Nosso compromisso vai além do processo. Buscamos entender sua história para oferecer a melhor estratégia, aliando conhecimento técnico, transparência e um atendimento verdadeiramente humano.</p>
                    <div className="space-y-6">
                       {DIFFERENTIATORS.map(item => <DifferentiatorItem key={item.title} item={item} />)}
                    </div>
                </div>
                <div className="hidden lg:block">
                    <img src="https://picsum.photos/600/700?random=whyus" alt="Equipe do escritório" className="rounded-lg shadow-2xl object-cover h-full w-full"/>
                </div>
            </div>
        </div>
      </section>


      {/* How It Works Section */}
      <section className="py-16 md:py-24 bg-gray-50">
          <div className="container mx-auto px-6 text-center">
              <h2 className="text-3xl md:text-4xl font-bold font-serif text-brand-primary mb-12">Nossa Forma de Trabalhar em 3 Passos Simples</h2>
              <div className="grid md:grid-cols-3 gap-8 text-left relative">
                  <div className="absolute top-1/2 left-0 w-full h-0.5 bg-gray-300 hidden md:block"></div>
                   <div className="absolute top-1/2 left-0 w-full flex justify-around hidden md:block">
                      <div className="w-1/3 h-0.5 bg-brand-accent"></div>
                      <div className="w-1/3 h-0.5 bg-brand-accent"></div>
                  </div>
                  <div className="relative bg-gray-50 p-6 z-10">
                      <div className="flex items-center mb-4">
                          <div className="bg-brand-accent text-white rounded-full h-10 w-10 flex items-center justify-center font-bold text-xl mr-4">1</div>
                          <h3 className="font-bold text-xl text-brand-primary">Análise do Caso</h3>
                      </div>
                      <p className="text-gray-600">Você nos apresenta sua situação em uma consulta inicial. Analisamos todos os detalhes e documentos para traçar a melhor estratégia.</p>
                  </div>
                  <div className="relative bg-gray-50 p-6 z-10">
                      <div className="flex items-center mb-4">
                          <div className="bg-brand-accent text-white rounded-full h-10 w-10 flex items-center justify-center font-bold text-xl mr-4">2</div>
                          <h3 className="font-bold text-xl text-brand-primary">Ação e Estratégia</h3>
                      </div>
                      <p className="text-gray-600">Iniciamos as ações necessárias, seja uma negociação extrajudicial ou o ajuizamento do processo, mantendo você sempre informado.</p>
                  </div>
                  <div className="relative bg-gray-50 p-6 z-10">
                      <div className="flex items-center mb-4">
                          <div className="bg-brand-accent text-white rounded-full h-10 w-10 flex items-center justify-center font-bold text-xl mr-4">3</div>
                          <h3 className="font-bold text-xl text-brand-primary">Resolução</h3>
                      </div>
                      <p className="text-gray-600">Trabalhamos incansavelmente até a resolução do seu caso, buscando o melhor resultado possível e garantindo a defesa dos seus direitos.</p>
                  </div>
              </div>
          </div>
      </section>


      {/* Testimonials Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold font-serif text-brand-primary">O que Nossos Clientes Dizem</h2>
            <p className="text-lg text-gray-600 mt-4 max-w-2xl mx-auto">A confiança de quem já teve seus direitos defendidos por nós é nossa maior conquista.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {TESTIMONIALS.map((testimonial, index) => <TestimonialCard key={index} testimonial={testimonial} />)}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-brand-secondary">
        <div className="container mx-auto px-6 py-16 text-center">
          <h2 className="text-3xl font-bold font-serif text-white mb-4">Pronto para Lutar pelos Seus Direitos?</h2>
          <p className="text-gray-200 text-lg mb-8 max-w-2xl mx-auto">Não deixe suas dúvidas para depois. Entre em contato conosco e dê o primeiro passo para a solução do seu problema.</p>
          <Link to="/contato" className="bg-brand-accent text-white font-bold py-4 px-10 rounded-lg hover:bg-yellow-600 transition duration-300 text-lg shadow-lg">
            Fale com um Especialista Agora
          </Link>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
