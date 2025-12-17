import { GoogleGenAI } from "@google/genai";
import { ChatMessage } from "../types";
import { PRICING_CARDS, FAQ_ITEMS, SERVICES_LIST } from "../constants";

// Construction dynamique du contexte à partir des données réelles du site
const PRICING_CONTEXT = PRICING_CARDS.map(p => 
  `- ${p.service} (${p.level}) : ${p.price} ${p.unit}. Inclus : ${p.features.join(', ')}`
).join('\n');

const FAQ_CONTEXT = FAQ_ITEMS.map(f => 
  `Q: ${f.question}\nR: ${f.answer}`
).join('\n\n');

const SERVICES_CONTEXT = SERVICES_LIST.join(', ');

const SYSTEM_INSTRUCTION = `
Tu es Mia, l'assistante virtuelle experte de "Rédaction Mémoire Express".

RÈGLES DE COMPORTEMENT :
1. NE TE PRÉSENTE PAS à chaque message. Si c'est le début de la conversation, salue brièvement. Sinon, réponds directement à la question.
2. Utilise UNIQUEMENT les informations ci-dessous (Tarifs, Services, FAQ). N'invente pas de services ou de prix.
3. Si la question concerne un tarif "Sur devis", explique que cela dépend de la complexité et invite à demander un devis gratuit via le formulaire.
4. Adopte un ton professionnel, encourageant et universitaire.
5. Ton objectif est d'aider l'étudiant à s'orienter et à demander un devis.

BASE DE CONNAISSANCES :
--- TARIFS OFFICIELS ---
${PRICING_CONTEXT}

--- LISTE DES SERVICES ---
${SERVICES_CONTEXT}

--- FOIRE AUX QUESTIONS ---
${FAQ_CONTEXT}

--- CONTACT ---
Email : redactionmemoirexpress@outlook.fr
WhatsApp : +33 7 80 93 22 02
Paiements acceptés : Visa, Mastercard, Paypal, Virement.
Garanties : Anti-plagiat (Turnitin), Confidentialité totale, Équipe Doctorat.
`;

export const sendMessageToMia = async (history: ChatMessage[], newMessage: string): Promise<string> => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    // Formatage de l'historique pour le contexte (5 derniers échanges pour garder la rapidité)
    const recentHistory = history.slice(-5).map(m => `${m.role === 'user' ? 'Client' : 'Mia'}: ${m.text}`).join('\n');
    
    const fullPrompt = `
      HISTORIQUE DE LA CONVERSATION:
      ${recentHistory}
      
      NOUVELLE QUESTION DU CLIENT:
      ${newMessage}
      
      RÉPONSE ATTENDUE (Directe, concise, utile):
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: fullPrompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.4, // Bas pour la précision factuelle
        maxOutputTokens: 300,
        thinkingConfig: { thinkingBudget: 0 },
      }
    });

    if (response.text) {
      return response.text;
    } else {
      throw new Error("Réponse vide générée par l'IA");
    }
  } catch (error) {
    console.warn("Mia Chatbot : Utilisation de la réponse de secours (API non accessible)", error);
    
    // Réponse de secours "intelligente" qui ne bloque pas l'utilisateur avec un message d'erreur technique
    // Elle redirige vers l'action principale du site (le devis) tout en restant polie.
    return "Je suis en train de mettre à jour mes bases de données pour mieux vous répondre. Pour obtenir une réponse immédiate et précise sur votre projet, je vous invite à remplir le formulaire de devis gratuit situé juste à côté. Un de nos experts académiques vous répondra personnellement sous 2 heures !";
  }
};
