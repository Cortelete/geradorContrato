
import React, { useState, useCallback, ChangeEvent } from 'react';
import { FormData, Clause } from './types';
import { parseClientData } from './services/parser';
import { generatePdf } from './services/pdfGenerator';
import ContractDocument from './components/ContractDocument';
import { DEFAULT_MAIN_CLAUSES, DEFAULT_TERMS_AND_CONDITIONS_SECTIONS } from './constants';

const initialFormData: FormData = {
    name: '', email: '', phone: '', cpf: '', rg: '', birthDate: '',
    address: '', instagram: '', course: '', paymentMethod: '', howFound: '',
    termsAccepted: '', signatureConfirmation: '', isMinor: false,
    parentName: '', parentCpf: '', parentRg: '',
};

const FileIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><line x1="10" y1="9" x2="8" y2="9"></line></svg>
);

const RefreshIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="23 4 23 10 17 10"></polyline><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"></path></svg>
);

const BeakerIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4.5 3h15M6 3v16a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V3M6 14h12"></path></svg>
);

const PlayIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="6 3 20 12 6 21 6 3"/></svg>
);

const LoadingIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg {...props} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 2V6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path><path d="M12 18V22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path><path d="M4.93 4.93L7.76 7.76" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path><path d="M16.24 16.24L19.07 19.07" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path><path d="M2 12H6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path><path d="M18 12H22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path><path d="M4.93 19.07L7.76 16.24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path><path d="M16.24 7.76L19.07 4.93" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path></svg>
);

const PlusCircleIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="16"></line><line x1="8" y1="12" x2="16" y2="12"></line></svg>
);

const TrashIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>
);

const InstagramIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
);


const App: React.FC = () => {
    const [rawText, setRawText] = useState('');
    const [formData, setFormData] = useState<FormData>(initialFormData);
    const [isParsed, setIsParsed] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const [clauses, setClauses] = useState<Clause[]>(DEFAULT_MAIN_CLAUSES);
    const [terms, setTerms] = useState<Clause[]>(DEFAULT_TERMS_AND_CONDITIONS_SECTIONS);


    const handleRawTextChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
        setRawText(e.target.value);
    };

    const handleParseData = useCallback(() => {
        if (rawText.trim() === '') {
            return;
        }

        let parsedData = parseClientData(rawText);

        if(parsedData.name && parsedData.signatureConfirmation){
            parsedData.signatureConfirmation = `Eu, ${parsedData.name}, aceito os termos e confirmo.`;
        }
        
        if (Object.keys(parsedData).length > 1) {
            setFormData({ ...initialFormData, ...parsedData });
            setIsParsed(true);
        } else {
            setIsParsed(false);
        }
    }, [rawText]);

    const handleUpdateField = useCallback((e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        const isCheckbox = 'checked' in e.target;
        setFormData(prev => ({
            ...prev,
            [name]: isCheckbox ? (e.target as HTMLInputElement).checked : value
        }));
    }, []);
    
    const handleGeneratePdf = useCallback(async () => {
        setIsLoading(true);
        const fileName = `Contrato_${formData.name.replace(/\s/g, '_') || 'aluno'}`;
        await generatePdf('contract-pdf-source', fileName);
        setIsLoading(false);
    }, [formData.name]);

    const handleReset = useCallback(() => {
        setRawText('');
        setFormData(initialFormData);
        setClauses(DEFAULT_MAIN_CLAUSES);
        setTerms(DEFAULT_TERMS_AND_CONDITIONS_SECTIONS);
        setIsParsed(false);
    }, []);

    const handleGenerateTestData = useCallback(() => {
        const testData: FormData = {
            name: 'Joana Doe da Silva',
            email: 'joana.doe@example.com',
            phone: '(42) 98877-6655',
            cpf: '111.222.333-44',
            rg: '9.876.543-2',
            birthDate: '10/02/1998',
            address: 'Avenida dos Sonhos, 456, Bairro Novo, Ponta Grossa - PR',
            instagram: '@joanadoe.beauty',
            course: 'Lash Lifting PRO',
            paymentMethod: 'PIX',
            howFound: 'Instagram',
            termsAccepted: 'Sim',
            signatureConfirmation: 'Eu, Joana Doe da Silva, aceito os termos e confirmo.',
            isMinor: false,
            parentName: '',
            parentCpf: '',
            parentRg: '',
        };
        
        const [day, month, year] = testData.birthDate.split('/').map(Number);
        const birthDateObj = new Date(year, month - 1, day);
        const today = new Date();
        let age = today.getFullYear() - birthDateObj.getFullYear();
        const m = today.getMonth() - birthDateObj.getMonth();
        if (m < 0 || (m === 0 && today.getDate() < birthDateObj.getDate())) {
            age--;
        }
        testData.isMinor = age < 18;

        setFormData(testData);
        setIsParsed(true);
        setRawText('');
    }, []);
    
    const inputStyle = "w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-md text-slate-200 focus:ring-2 focus:ring-brand-primary focus:outline-none transition-shadow";
    const labelStyle = "block text-sm font-medium text-slate-400 mb-1";

    const createClauseUpdater = useCallback(<T extends { id: string }>(setter: React.Dispatch<React.SetStateAction<T[]>>) => (id: string, field: keyof T, value: string) => {
        setter(prev => prev.map(item => item.id === id ? { ...item, [field]: value } : item));
    }, []);

    const handleClauseChange = createClauseUpdater(setClauses);
    const handleTermChange = createClauseUpdater(setTerms);

    const createItemAdder = useCallback(<T extends { id: string }>(setter: React.Dispatch<React.SetStateAction<T[]>>, defaultItem: Omit<T, 'id'>) => () => {
        const newItem = { ...defaultItem, id: `item-${Date.now()}-${Math.random()}` } as T;
        setter(prev => [...prev, newItem]);
    }, []);
    
    const handleAddClause = createItemAdder(setClauses, { title: 'Nova Cláusula', content: '' });
    const handleAddTerm = createItemAdder(setTerms, { title: 'Novo Termo', content: '' });

    const createItemRemover = useCallback(<T extends { id: string }>(setter: React.Dispatch<React.SetStateAction<T[]>>) => (id: string) => {
        setter(prev => prev.filter(item => item.id !== id));
    }, []);
    
    const handleRemoveClause = createItemRemover(setClauses);
    const handleRemoveTerm = createItemRemover(setTerms);

    const renderFormField = (key: keyof FormData, label: string, type = 'text') => (
        <div>
            <label htmlFor={key} className={labelStyle}>{label}</label>
            <input
                id={key}
                name={key}
                type={type}
                value={formData[key] as string}
                onChange={handleUpdateField}
                className={inputStyle}
            />
        </div>
    );
    
    const renderClauseEditor = (
        title: string,
        items: Clause[],
        onItemChange: (id: string, field: keyof Clause, value: string) => void,
        onAddItem: () => void,
        onRemoveItem: (id: string) => void,
        addBtnText: string
    ) => (
        <div>
            <h3 className="text-xl font-semibold mb-3 text-brand-gold">{title}</h3>
            <div className="space-y-4">
                {items.map((item) => (
                    <div key={item.id} className="bg-slate-900/50 p-4 rounded-md transition-all">
                        <div className="flex justify-between items-center mb-2">
                            <input
                                type="text"
                                value={item.title}
                                onChange={(e) => onItemChange(item.id, 'title', e.target.value)}
                                className={`${inputStyle} font-semibold`}
                                placeholder="Título da cláusula"
                            />
                            <button onClick={() => onRemoveItem(item.id)} className="text-slate-400 hover:text-red-500 ml-4 p-1 transition-colors">
                                <TrashIcon className="h-5 w-5" />
                            </button>
                        </div>
                        <textarea
                            value={item.content}
                            onChange={(e) => onItemChange(item.id, 'content', e.target.value)}
                            className={`${inputStyle} h-24`}
                            rows={4}
                            placeholder="Conteúdo da cláusula..."
                        />
                    </div>
                ))}
            </div>
            <button onClick={onAddItem} className="mt-4 flex items-center text-brand-primary hover:text-opacity-80 font-semibold transition-all">
                <PlusCircleIcon className="mr-2 h-5 w-5" />
                {addBtnText}
            </button>
        </div>
    );

    return (
        <>
            <div style={{ position: 'absolute', left: '-9999px', top: 0, zIndex: -1 }}>
                <ContractDocument id="contract-pdf-source" formData={formData} clauses={clauses} terms={terms} />
            </div>
            
            <div className="min-h-screen text-white font-sans p-4 sm:p-6 lg:p-8 flex flex-col">
                <header className="text-center mb-8">
                    <h1 className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-brand-primary to-brand-secondary text-transparent bg-clip-text">
                        Gerador de Contrato
                    </h1>
                    <p className="text-slate-400 mt-2">LuxAcademy by Joyci Almeida</p>
                </header>

                <main className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-7xl mx-auto w-full flex-grow">
                    <section className="animate-fade-in space-y-6">
                        <div className="bg-slate-800 p-6 rounded-lg shadow-2xl">
                             {!isParsed ? (
                                <>
                                    <h2 className="text-2xl font-semibold mb-4 text-slate-100">1. Insira os dados</h2>
                                    <textarea
                                        value={rawText}
                                        onChange={handleRawTextChange}
                                        placeholder="Cole aqui o texto com as informações da aluna para preencher o formulário."
                                        className="w-full h-48 p-3 bg-slate-900 border border-slate-700 rounded-md focus:ring-2 focus:ring-brand-primary focus:outline-none transition-shadow"
                                        aria-label="Dados da cliente para geração de contrato"
                                    />
                                    <div className="mt-4 flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-4">
                                        <button
                                            onClick={handleParseData}
                                            disabled={!rawText.trim()}
                                            className="bg-brand-primary hover:bg-opacity-90 text-white font-bold py-2 px-4 rounded-md transition-all duration-300 flex items-center justify-center w-full disabled:opacity-50 disabled:cursor-not-allowed"
                                        >
                                            <PlayIcon className="mr-2 h-5 w-5" />
                                            Analisar Dados
                                        </button>
                                        <button
                                            onClick={handleGenerateTestData}
                                            className="bg-slate-700 hover:bg-slate-600 text-slate-300 font-bold py-2 px-4 rounded-md transition-all duration-300 flex items-center justify-center w-full"
                                            >
                                            <BeakerIcon className="mr-2 h-5 w-5" />
                                            Gerar Dados de Teste
                                        </button>
                                    </div>
                                </>
                            ) : (
                                <div className="text-center animate-fade-in">
                                    <h2 className="text-2xl font-semibold mb-4 text-slate-100">Dados Analisados!</h2>
                                    <p className="text-slate-400 mb-6">Confira, personalize e gere o contrato, ou comece de novo.</p>
                                    <button
                                        onClick={handleReset}
                                        className="bg-brand-secondary hover:bg-opacity-90 text-white font-bold py-3 px-4 rounded-md transition-all duration-300 transform hover:scale-105 flex items-center justify-center w-full"
                                    >
                                        <RefreshIcon className="mr-2 h-5 w-5" />
                                        Gerar Novo Contrato
                                    </button>
                                </div>
                            )}
                        </div>
                        
                        {isParsed && (
                            <>
                                <div className="bg-slate-800 p-6 rounded-lg shadow-2xl animate-slide-up">
                                    <h2 className="text-2xl font-semibold mb-4 text-slate-100">2. Confirme as Informações</h2>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        {renderFormField('name', 'Nome Completo')}
                                        {renderFormField('email', 'Email', 'email')}
                                        {renderFormField('phone', 'Telefone', 'tel')}
                                        {renderFormField('cpf', 'CPF')}
                                        {renderFormField('rg', 'RG')}
                                        {renderFormField('birthDate', 'Data de Nascimento')}
                                        {renderFormField('address', 'Endereço Completo')}
                                        {renderFormField('instagram', 'Instagram')}
                                        {renderFormField('course', 'Curso Escolhido')}
                                        {renderFormField('paymentMethod', 'Forma de Pagamento')}
                                        {renderFormField('howFound', 'Como nos Encontrou')}
                                        <div className="md:col-span-2">
                                            <label htmlFor="signatureConfirmation" className={labelStyle}>Frase de Assinatura</label>
                                            <textarea id="signatureConfirmation" name="signatureConfirmation" value={formData.signatureConfirmation} onChange={handleUpdateField} className={`${inputStyle} h-20`} rows={3}/>
                                        </div>
                                    </div>
                                    <div className="mt-6 border-t border-slate-700 pt-4">
                                        <label className="flex items-center space-x-3 cursor-pointer">
                                            <input type="checkbox" name="isMinor" checked={formData.isMinor} onChange={handleUpdateField} className="h-5 w-5 rounded border-gray-300 text-brand-primary focus:ring-brand-primary"/>
                                            <span className="text-slate-300">Aluno(a) é menor de idade?</span>
                                        </label>
                                    </div>
                                    {formData.isMinor && (
                                        <div className="mt-4 p-4 bg-slate-900/50 rounded-md space-y-4 animate-fade-in">
                                            <h3 className="text-lg font-semibold text-brand-gold">Dados do Responsável Legal</h3>
                                            {renderFormField('parentName', 'Nome do Responsável')}
                                            {renderFormField('parentCpf', 'CPF do Responsável')}
                                            {renderFormField('parentRg', 'RG do Responsável')}
                                        </div>
                                    )}
                                </div>
                                <div className="bg-slate-800 p-6 rounded-lg shadow-2xl animate-slide-up">
                                    <h2 className="text-2xl font-semibold mb-4 text-slate-100">2.5 Personalize o Contrato (Opcional)</h2>
                                    <div className="space-y-6">
                                        {renderClauseEditor("Cláusulas Principais do Contrato", clauses, handleClauseChange, handleAddClause, handleRemoveClause, "Adicionar Cláusula")}
                                        <div className="border-t border-slate-700 pt-6">
                                            {renderClauseEditor("Termos e Condições Gerais", terms, handleTermChange, handleAddTerm, handleRemoveTerm, "Adicionar Termo")}
                                        </div>
                                    </div>
                                </div>
                            </>
                        )}
                    </section>

                    <section className="animate-fade-in [animation-delay:0.2s] lg:sticky top-8 self-start">
                        <div className="bg-slate-800 p-6 rounded-lg shadow-2xl">
                           <div className="flex justify-between items-center mb-4">
                             <h2 className="text-2xl font-semibold text-slate-100">3. Pré-visualização</h2>
                             <button
                                onClick={handleGeneratePdf}
                                disabled={isLoading || !isParsed}
                                className="bg-brand-gold hover:bg-opacity-90 text-white font-bold py-2 px-4 rounded-md transition-all duration-300 transform hover:scale-105 flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed disabled:scale-100 w-40"
                             >
                                {isLoading ? <LoadingIcon className="animate-spin h-5 w-5" /> : <FileIcon className="mr-2 h-5 w-5" />}
                                <span className={isLoading ? 'ml-2' : ''}>{isLoading ? 'Gerando...' : 'Gerar PDF'}</span>
                             </button>
                           </div>
                            <div className="h-[80vh] overflow-y-auto bg-slate-600 rounded-md p-2 ring-1 ring-slate-700">
                                {isParsed ? (
                                    <div className="transform scale-[0.6] sm:scale-[0.75] md:scale-[0.9] lg:scale-[0.7] xl:scale-[0.8] origin-top-left">
                                        <ContractDocument id="contract-preview-visible" formData={formData} clauses={clauses} terms={terms} />
                                    </div>
                                ) : (
                                    <div className="flex items-center justify-center h-full text-center text-slate-500 p-4">
                                        <div>
                                            <FileIcon className="mx-auto h-12 w-12 mb-4" />
                                            <h3 className="text-lg font-semibold text-slate-400">A pré-visualização aparecerá aqui</h3>
                                            <p className="text-sm">Insira os dados da aluna e clique em "Analisar Dados" para começar.</p>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </section>
                </main>
                <footer className="text-center py-6 border-t border-slate-800 mt-12">
                    <a 
                        href="https://www.instagram.com/InteligenciArte.IA" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="inline-flex items-center text-slate-400 hover:text-brand-secondary transition-colors text-sm"
                    >
                        Desenvolvido por @InteligenciArte.IA
                        <InstagramIcon className="ml-2 h-4 w-4" />
                    </a>
                </footer>
            </div>
        </>
    );
};

export default App;
