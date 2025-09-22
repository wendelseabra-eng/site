
import React, { useState, useEffect } from 'react';
import { PhoneIcon, MailIcon, LocationMarkerIcon, WhatsAppIcon } from '../components/IconComponents';

const ContactPage: React.FC = () => {
    const [formState, setFormState] = useState({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
    });
    const [isSubmitted, setIsSubmitted] = useState(false);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormState(prevState => ({ ...prevState, [name]: value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Here you would typically handle form submission, e.g., send to an API
        console.log('Form submitted:', formState);
        setIsSubmitted(true);
    };

    return (
        <div className="bg-white">
            <section className="bg-brand-primary text-white py-20 md:py-28 text-center">
                <div className="container mx-auto px-6">
                    <h1 className="text-4xl md:text-6xl font-bold font-serif">Fale Conosco</h1>
                    <p className="text-lg md:text-xl text-gray-200 mt-4 max-w-3xl mx-auto">Estamos prontos para ouvir você. Entre em contato e dê o primeiro passo para resolver sua questão jurídica.</p>
                </div>
            </section>

            <section className="py-16 md:py-24">
                <div className="container mx-auto px-6">
                    <div className="grid lg:grid-cols-2 gap-12">
                        {/* Contact Info */}
                        <div className="space-y-8">
                             <h2 className="text-3xl font-bold font-serif text-brand-primary">Informações de Contato</h2>
                             <p className="text-gray-700 text-lg">Você pode nos contatar através do formulário ao lado, ou por um dos canais abaixo. Nosso horário de atendimento é de segunda a sexta, das 9h às 18h.</p>
                            <div className="space-y-4">
                                <a href="https://wa.me/5511999998888" target="_blank" rel="noopener noreferrer" className="flex items-center p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                                    <WhatsAppIcon className="h-8 w-8 text-green-500 mr-4"/>
                                    <div>
                                        <h3 className="font-bold text-lg text-brand-primary">WhatsApp</h3>
                                        <p className="text-gray-600">(11) 99999-8888</p>
                                    </div>
                                </a>
                                 <a href="tel:+5511999998888" className="flex items-center p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                                    <PhoneIcon className="h-8 w-8 text-brand-accent mr-4"/>
                                    <div>
                                        <h3 className="font-bold text-lg text-brand-primary">Telefone</h3>
                                        <p className="text-gray-600">(11) 99999-8888</p>
                                    </div>
                                </a>
                                <a href="mailto:contato@chaveiroeseabra.com" className="flex items-center p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                                    <MailIcon className="h-8 w-8 text-brand-accent mr-4"/>
                                    <div>
                                        <h3 className="font-bold text-lg text-brand-primary">E-mail</h3>
                                        <p className="text-gray-600">contato@chaveiroeseabra.com</p>
                                    </div>
                                </a>
                                <div className="flex items-start p-4 bg-gray-50 rounded-lg">
                                    <LocationMarkerIcon className="h-8 w-8 text-brand-accent mr-4 mt-1 flex-shrink-0"/>
                                    <div>
                                        <h3 className="font-bold text-lg text-brand-primary">Endereço</h3>
                                        <p className="text-gray-600">Av. Principal, 123, Sala 45, Centro, Sua Cidade - UF, 12345-678</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Contact Form */}
                        <div className="bg-gray-50 p-8 rounded-lg shadow-lg">
                            {isSubmitted ? (
                                <div className="text-center flex flex-col items-center justify-center h-full">
                                    <h3 className="text-2xl font-bold text-brand-primary mb-4">Obrigado!</h3>
                                    <p className="text-gray-700 text-lg">Sua mensagem foi enviada com sucesso. Entraremos em contato em breve.</p>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} className="space-y-4">
                                    <h2 className="text-2xl font-bold font-serif text-brand-primary mb-4">Envie sua Mensagem</h2>
                                    <div>
                                        <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Nome Completo</label>
                                        <input type="text" id="name" name="name" value={formState.name} onChange={handleChange} required className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-accent focus:outline-none" />
                                    </div>
                                    <div>
                                        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">E-mail</label>
                                        <input type="email" id="email" name="email" value={formState.email} onChange={handleChange} required className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-accent focus:outline-none" />
                                    </div>
                                    <div>
                                        <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">Telefone / WhatsApp</label>
                                        <input type="tel" id="phone" name="phone" value={formState.phone} onChange={handleChange} required className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-accent focus:outline-none" />
                                    </div>
                                    <div>
                                        <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-1">Assunto</label>
                                         <select id="subject" name="subject" value={formState.subject} onChange={handleChange} required className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-accent focus:outline-none bg-white">
                                            <option value="">Selecione uma área</option>
                                            <option value="Direito Trabalhista">Direito Trabalhista</option>
                                            <option value="Direito Previdenciário">Direito Previdenciário</option>
                                            <option value="Outros">Outros</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">Sua Mensagem</label>
                                        <textarea id="message" name="message" rows={5} value={formState.message} onChange={handleChange} required className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-accent focus:outline-none"></textarea>
                                    </div>
                                    <button type="submit" className="w-full bg-brand-accent text-white font-bold py-3 px-6 rounded-lg hover:bg-yellow-600 transition duration-300 text-lg">
                                        Enviar Mensagem
                                    </button>
                                </form>
                            )}
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default ContactPage;
