
import { Clause } from "./types";

// Nota: Usando o placeholder [course] para ser substituído dinamicamente no componente do contrato.
export const DEFAULT_MAIN_CLAUSES: Clause[] = [
    {
        id: 'cl-1',
        title: 'Cláusula Primeira - Do Objeto',
        content: 'O presente contrato tem por objeto a prestação de serviços educacionais pela CONTRATADA à CONTRATANTE, referente ao curso "[course]", compreendendo o material didático e as aulas teóricas e práticas conforme o cronograma do curso.',
    },
    {
        id: 'cl-2',
        title: 'Cláusula Segunda - Da Vigência e Pagamento',
        content: 'Este contrato passa a ter validade a partir da data de sua assinatura, condicionada à confirmação do pagamento, seja da entrada ou do valor integral, conforme a modalidade acordada.',
    },
    {
        id: 'cl-3',
        title: 'Cláusula Terceira - Das Responsabilidades da Contratante',
        content: 'O aproveitamento e o sucesso no curso dependem não apenas da qualidade do ensino oferecido, mas também do empenho, dedicação e prática contínua da CONTRATANTE. A CONTRATANTE compreende que seus resultados estão diretamente ligados à sua participação ativa e ao seguimento das orientações fornecidas.',
    },
];

export const DEFAULT_TERMS_AND_CONDITIONS_SECTIONS: Clause[] = [
    {
        id: 'term-1',
        title: "1. Inscrição e Pagamento",
        content: "A sua vaga no curso selecionado é confirmada apenas após a compensação do pagamento (seja integral ou da entrada, conforme a modalidade escolhida). As opções de parcelamento no cartão de crédito estão sujeitas à aprovação da operadora e podem incluir a cobrança de juros, que são de responsabilidade da mesma."
    },
    {
        id: 'term-2',
        title: "2. Política de Privacidade e Proteção de Dados (LGPD)",
        content: "Coleta de Dados: Coletamos seus dados pessoais (nome, CPF, e-mail, telefone, data de nascimento) com a finalidade exclusiva de realizar sua matrícula, emitir seu certificado, e nos comunicarmos sobre o curso. Consentimento: Ao aceitar estes termos, você consente com a coleta e o uso dos seus dados para os fins descritos acima. Segurança e Confidencialidade: Comprometemo-nos a proteger seus dados. Eles não serão vendidos, alugados ou compartilhados com terceiros para fins de marketing. Direitos do Titular: Você tem o direito de solicitar acesso, correção ou exclusão de seus dados a qualquer momento, entrando em contato conosco pelo e-mail luxury.joycialmeida@gmail.com."
    },
    {
        id: 'term-3',
        title: "3. Consentimento para Menores de Idade",
        content: "Alunas menores de 18 anos só podem se inscrever com a autorização explícita de um dos pais ou responsável legal. Ao preencher os dados do responsável e fornecer a assinatura digital, o responsável declara estar ciente e de acordo com a participação da menor no curso, assumindo a responsabilidade por todos os atos e obrigações decorrentes deste contrato."
    },
    {
        id: 'term-4',
        title: "4. Cancelamento e Reembolso",
        content: "Conforme o Código de Defesa do Consumidor, você tem o direito de desistir do curso em até 7 (sete) dias corridos após a data da inscrição, com direito ao reembolso integral do valor pago. Após este período, a desistência implicará no reembolso de 50% do valor pago. A retenção do valor restante destina-se a cobrir custos administrativos e de reserva de vaga. Se os materiais personalizados e exclusivos do curso já tiverem sido adquiridos no momento do cancelamento, o custo destes será descontado do valor a ser reembolsado. Após o início do curso, não haverá reembolso dos valores pagos. Todas as solicitações de cancelamento devem ser feitas por escrito para o e-mail luxury.joycialmeida@gmail.com."
    },
    {
        id: 'term-5',
        title: "5. Propriedade Intelectual",
        content: "Todo o material didático fornecido (apostilas, vídeos, etc.) é de propriedade exclusiva da LuxAcademy by Joyci Almeida e protegido por leis de direitos autorais. É estritamente proibida a reprodução, cópia, distribuição ou venda do material a terceiros sem autorização prévia e por escrito."
    },
    {
        id: 'term-6',
        title: "Confirmação Final",
        content: "Ao clicar em \"Eu li e aceito os termos e condições\", você confirma que leu, compreendeu e concorda com todas as cláusulas aqui apresentadas."
    }
];
