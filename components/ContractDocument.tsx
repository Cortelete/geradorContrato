
import React from 'react';
import { FormData, Clause } from '../types';
import TermsAndConditions from './TermsAndConditions';

interface ContractDocumentProps {
    id: string;
    formData: FormData;
    clauses: Clause[];
    terms: Clause[];
}

const Placeholder: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <span className="text-slate-500 italic">{children}</span>
);

const ContractDocument: React.FC<ContractDocumentProps> = ({ id, formData, clauses, terms }) => {
    const { 
        name, cpf, rg, address, isMinor, 
        parentName, parentCpf, parentRg, course, signatureConfirmation 
    } = formData;
    
    const renderContentWithPlaceholders = (text: string) => {
        const replacements: Record<string, React.ReactNode> = {
            '[course]': <strong>"{course || <Placeholder>(Curso Escolhido)</Placeholder>}"</strong>,
        };

        const regex = new RegExp(`(${Object.keys(replacements).map(key => key.replace(/\[|\]/g, '\\$&')).join('|')})`, 'g');
        const parts = text.split(regex).filter(Boolean);

        return parts.map((part, index) => {
            if (replacements[part]) {
                return <React.Fragment key={index}>{replacements[part]}</React.Fragment>;
            }
            return <span key={index}>{part}</span>;
        });
    };

    return (
        <div id={id} className="bg-white text-black px-12 pt-16 pb-24 font-serif" style={{ width: '21cm', minHeight: '29.7cm' }}>
            <div className="text-center mb-10">
                <h1 className="text-2xl font-bold uppercase">Contrato de Prestação de Serviços Educacionais</h1>
                <h2 className="text-xl font-semibold mt-2">LuxAcademy by Joyci Almeida</h2>
            </div>

            <div className="mb-8 text-sm leading-relaxed">
                <h3 className="text-base font-bold mb-3 uppercase underline underline-offset-4">Partes Contratantes</h3>
                <p className="mb-3 text-justify">
                    <strong>CONTRATADA:</strong> Luxury Studio de Beleza Joyci Almeida, pessoa jurídica de direito privado, com sede na Rua Teixeira Mendes, 700, Uvaranas, Ponta Grossa - PR, doravante denominada simplesmente <strong>CONTRATADA</strong>.
                </p>
                <p className="text-justify">
                    <strong>CONTRATANTE:</strong> {name || <Placeholder>(Nome do Aluno)</Placeholder>}, portador(a) do CPF nº {cpf || <Placeholder>(CPF do Aluno)</Placeholder>} e do RG nº {rg || <Placeholder>(RG do Aluno)</Placeholder>}, residente e domiciliado(a) no endereço: {address || <Placeholder>(Endereço do Aluno)</Placeholder>}.
                </p>
                {isMinor && (
                     <p className="mt-3 bg-gray-100 p-3 border border-gray-200 text-justify">
                        <strong>REPRESENTADO(A) POR SEU RESPONSÁVEL LEGAL:</strong> {parentName || <Placeholder>(Nome do Responsável)</Placeholder>}, portador(a) do CPF nº {parentCpf || <Placeholder>(CPF do Responsável)</Placeholder>} e do RG nº {parentRg || <Placeholder>(RG do Responsável)</Placeholder>}, que assina o presente instrumento.
                     </p>
                )}
            </div>

            {clauses.map((clause) => (
                <div key={clause.id} className="mb-8 text-sm leading-relaxed">
                    <h3 className="text-base font-bold mb-3 uppercase underline underline-offset-4">{clause.title}</h3>
                    <p className="text-justify">
                       {renderContentWithPlaceholders(clause.content)}
                    </p>
                </div>
            ))}
            
            <div className="break-before-page pt-8">
                <div className="mb-8 text-sm leading-relaxed">
                    <h3 className="text-base font-bold mb-3 uppercase underline underline-offset-4">Termos e Condições Gerais</h3>
                    <p className="text-justify">A CONTRATANTE declara ter lido, compreendido e concordado com todos os Termos e Condições apresentados durante o processo de inscrição, os quais passam a fazer parte integrante deste contrato para todos os fins de direito. As cláusulas abaixo reproduzem os referidos termos:</p>
                </div>
                
                <div className="text-sm leading-relaxed">
                    <TermsAndConditions terms={terms} />
                </div>

                <div className="mt-16 text-center text-sm">
                    <p className="mb-8">E, por estarem assim justas e contratadas, as partes assinam o presente instrumento.</p>
                    
                    <div className="mt-20 inline-block">
                        <div className="border-t border-black pt-2 px-12">
                        <p className="font-serif text-base">{isMinor ? parentName || <Placeholder>(Nome do Responsável)</Placeholder> : name || <Placeholder>(Nome do Aluno)</Placeholder>}</p>
                        <p className="text-xs mt-1">({isMinor ? "Assinatura do Responsável Legal" : "Assinatura do(a) Aluno(a)"})</p>
                        <p className="text-xs">CPF: {isMinor ? parentCpf || <Placeholder>(CPF do Responsável)</Placeholder> : cpf || <Placeholder>(CPF do Aluno)</Placeholder>}</p>
                        </div>
                    </div>
                    
                    {signatureConfirmation && (
                        <div className="mt-12 text-xs text-gray-500">
                            <p>Assinatura digital confirmada pela digitação da frase:</p>
                            <p className="italic">"{signatureConfirmation}"</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ContractDocument;
