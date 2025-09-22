
import React, { useEffect } from 'react';

const TermsOfServicePage: React.FC = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="bg-white py-16 md:py-24">
            <div className="container mx-auto px-6 max-w-4xl">
                <h1 className="text-3xl md:text-4xl font-bold font-serif text-brand-primary mb-8">Termos de Uso</h1>
                <div className="prose lg:prose-lg max-w-none text-gray-700 space-y-4">
                    <h2 className="text-2xl font-bold font-serif text-brand-primary">1. Termos</h2>
                    <p>
                        Ao acessar ao site Chaveiro e Seabra, concorda em cumprir estes termos de serviço, todas as leis e regulamentos aplicáveis e concorda que é responsável pelo cumprimento de todas as leis locais aplicáveis. Se você não concordar com algum desses termos, está proibido de usar ou acessar este site. Os materiais contidos neste site são protegidos pelas leis de direitos autorais e marcas comerciais aplicáveis.
                    </p>

                    <h2 className="text-2xl font-bold font-serif text-brand-primary">2. Uso de Licença</h2>
                    <p>
                        É concedida permissão para baixar temporariamente uma cópia dos materiais (informações ou software) no site Chaveiro e Seabra, apenas para visualização transitória pessoal e não comercial. Esta é a concessão de uma licença, não uma transferência de título e, sob esta licença, você não pode:
                    </p>
                    <ol className="list-decimal list-inside ml-4">
                        <li>modificar ou copiar os materiais;</li>
                        <li>usar os materiais para qualquer finalidade comercial ou para exibição pública (comercial ou não comercial);</li>
                        <li>tentar descompilar ou fazer engenharia reversa de qualquer software contido no site Chaveiro e Seabra;</li>
                        <li>remover quaisquer direitos autorais ou outras notações de propriedade dos materiais; ou</li>
                        <li>transferir os materiais para outra pessoa ou 'espelhe' os materiais em qualquer outro servidor.</li>
                    </ol>

                    <h2 className="text-2xl font-bold font-serif text-brand-primary">3. Isenção de Responsabilidade</h2>
                    <p>
                        Os materiais no site da Chaveiro e Seabra são fornecidos 'como estão'. Chaveiro e Seabra não oferece garantias, expressas ou implícitas, e, por este meio, isenta e nega todas as outras garantias, incluindo, sem limitação, garantias implícitas ou condições de comercialização, adequação a um fim específico ou não violação de propriedade intelectual ou outra violação de direitos.
                    </p>
                    
                    <h2 className="text-2xl font-bold font-serif text-brand-primary">4. Limitações</h2>
                    <p>
                        Em nenhum caso o Chaveiro e Seabra ou seus fornecedores serão responsáveis por quaisquer danos (incluindo, sem limitação, danos por perda de dados ou lucro ou devido a interrupção dos negócios) decorrentes do uso ou da incapacidade de usar os materiais em Chaveiro e Seabra, mesmo que Chaveiro e Seabra ou um representante autorizado da Chaveiro e Seabra tenha sido notificado oralmente ou por escrito da possibilidade de tais danos.
                    </p>

                     <h2 className="text-2xl font-bold font-serif text-brand-primary">Modificações</h2>
                    <p>
                        O Chaveiro e Seabra pode revisar estes termos de serviço do site a qualquer momento, sem aviso prévio. Ao usar este site, você concorda em ficar vinculado à versão atual desses termos de serviço.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default TermsOfServicePage;
