
import React, { useEffect } from 'react';

const PrivacyPolicyPage: React.FC = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="bg-white py-16 md:py-24">
            <div className="container mx-auto px-6 max-w-4xl">
                <h1 className="text-3xl md:text-4xl font-bold font-serif text-brand-primary mb-8">Política de Privacidade</h1>
                <div className="prose lg:prose-lg max-w-none text-gray-700 space-y-4">
                    <p><strong>Última atualização:</strong> {new Date().toLocaleDateString('pt-BR')}</p>

                    <h2 className="text-2xl font-bold font-serif text-brand-primary">1. Introdução</h2>
                    <p>
                        A sua privacidade é importante para nós. É política do escritório de advocacia Chaveiro e Seabra respeitar a sua privacidade em relação a qualquer informação sua que possamos coletar no site Chaveiro e Seabra, e outros sites que possuímos e operamos.
                    </p>

                    <h2 className="text-2xl font-bold font-serif text-brand-primary">2. Coleta de Dados</h2>
                    <p>
                        Solicitamos informações pessoais apenas quando realmente precisamos delas para lhe fornecer um serviço. Fazemo-lo por meios justos e legais, com o seu conhecimento e consentimento. Também informamos por que estamos coletando e como será usado.
                    </p>
                    <p>
                        Apenas retemos as informações coletadas pelo tempo necessário para fornecer o serviço solicitado. Quando armazenamos dados, protegemos dentro de meios comercialmente aceitáveis para evitar perdas e roubos, bem como acesso, divulgação, cópia, uso ou modificação não autorizados.
                    </p>

                    <h2 className="text-2xl font-bold font-serif text-brand-primary">3. Uso de Cookies</h2>
                    <p>
                        O nosso site pode usar cookies para melhorar a experiência do usuário. Cookies são pequenos arquivos de dados que são colocados no seu computador ou dispositivo móvel quando você visita um site.
                    </p>

                    <h2 className="text-2xl font-bold font-serif text-brand-primary">4. Links para Sites de Terceiros</h2>
                    <p>
                        O nosso site pode ter links para sites externos que não são operados por nós. Esteja ciente de que não temos controle sobre o conteúdo e práticas desses sites e não podemos aceitar responsabilidade por suas respectivas políticas de privacidade.
                    </p>

                    <h2 className="text-2xl font-bold font-serif text-brand-primary">5. Consentimento</h2>
                    <p>
                        O uso continuado de nosso site será considerado como aceitação de nossas práticas em torno de privacidade e informações pessoais. Se você tiver alguma dúvida sobre como lidamos com dados do usuário e informações pessoais, entre em contato conosco.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default PrivacyPolicyPage;
