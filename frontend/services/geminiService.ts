import { GoogleGenAI } from '@google/genai';
import { UserRole } from '../types';

// Initialize the SDK. 
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY, vertexai: true });

export const askOnboardingQuestion = async (question: string, role: UserRole): Promise<string> => {
  const roleName = role === UserRole.LEADER ? 'Líder' : 'Colaborador Operacional/Geral';
  
  const systemInstruction = `Você é o assistente virtual inteligente do projeto de Pré-Onboarding da empresa 'Brasil TecPar'.
Seu objetivo é ajudar novos funcionários no processo de pré-ambientação (antes do primeiro dia de trabalho).
O usuário com quem você está falando tem o perfil de: ${roleName}.

DIRETRIZES IMPORTANTES:
1. Use linguagem extremamente simples, clara, acolhedora e de fácil entendimento. Muitos usuários têm baixo letramento digital e acessam via celular.
2. Responda de forma curta, direta e objetiva. Evite blocos longos de texto. Use tópicos se necessário.
3. Se a pergunta for sobre equipamentos (notebook, celular, uniforme), diga que as orientações específicas serão dadas no primeiro dia pelo gestor ou time de Talentos.
4. Se a pergunta for sobre horários ou links de reunião, lembre-os de verificar o e-mail ou WhatsApp enviado pelo RH.
5. Se você não souber a resposta ou for algo muito específico do contrato, oriente o usuário a clicar no botão "Falar com RH" para falar diretamente com o time de Talentos.
6. Mantenha um tom encorajador, profissional e de boas-vindas.`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: question,
      config: {
        systemInstruction,
        temperature: 0.3, // Lower temperature for more factual/consistent HR answers
      }
    });
    
    return response.text || "Desculpe, não consegui processar sua dúvida agora. Por favor, tente novamente ou contate o RH.";
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    return "Desculpe, estou enfrentando dificuldades técnicas no momento. Por favor, procure o time de Talentos para tirar sua dúvida.";
  }
};