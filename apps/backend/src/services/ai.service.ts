import { generateObject, generateText } from 'ai';
import { groq } from '@ai-sdk/groq';
import { logger } from '@utils';
import * as JSMService from '@services/jsm.service';
import * as VectorSearchService from '@services/vector.search.service';
import { NewMessagePayload } from '@repo/types';
import { z } from 'zod';
import requestTypes from '@data/request-types.json';


const model = groq('meta-llama/llama-4-scout-17b-16e-instruct')

export const processSupportTicketChat = async (messages: NewMessagePayload[]) => {
  logger.info('[AI] Starting to process support chat.');

  const chatHistory = messages.map((msg) => `${msg.role.toUpperCase()}: ${msg.content}`).join('\n');

  const metadataSchema = z.object({
    title: z.string().min(5),
    description: z.string().min(10),
  });

  const classificationSchema = z.object({
    requestTypeId: z.string(),
    reason: z.string(),
  });

  const optionsText = requestTypes
    .map((rt) => `ID: ${rt.id} - ${rt.name}: ${rt.description}`)
    .join('\n');

  try {
    logger.info('[AI] Generating metadata and classification using AI models.');

    const [metadataResult, classificationResult] = await Promise.all([
      generateObject({
        model,
        schema: metadataSchema,
        prompt: `
You are a helpful assistant summarizing a customer support conversation.

Extract:
1. A short, clear issue title
2. A clear description for a support agent

Conversation:
${chatHistory}
`,
      }),

      generateObject({
        model,
        schema: classificationSchema,
        prompt: `
Given this support chat, classify the issue into one of the following Jira request types:

${optionsText}

Return:
{
  "requestTypeId": "<ID>",
  "reason": "Why this fits"
}

Chat:
${chatHistory}
`,
      }),
    ]);

    const { title, description } = metadataResult.object;
    const { requestTypeId, reason } = classificationResult.object;

    logger.info(`[AI] Generated ticket title: ${title}`);
    logger.info(`[AI] Classification reason: ${reason}`);

    logger.info(`[JIRA] Creating customer request for ServiceDesk ID: 1, RequestType ID: ${requestTypeId}, Title: ${title}`);

    // Create JSM ticket
    const serviceDeskId = '1';
    const ticket = await JSMService.createCustomerRequest(
      serviceDeskId,
      requestTypeId,
      title,
      description
    );

    const issueIdOrKey = ticket.issueKey || ticket.issueId;
    logger.info(`[JIRA] Created ticket with Issue ID/Key: ${issueIdOrKey}`);

    const ticketDetails = await JSMService.getCustomerRequest(issueIdOrKey);

    logger.info(`[JIRA] Ticket status: ${ticketDetails.currentStatus?.status || 'Open'}`);

    return {
      title,
      description,
      requestTypeId,
      ticketId: ticketDetails.issueId,
      ticketKey: ticketDetails.issueKey,
      ticketStatus: ticketDetails.currentStatus?.status || 'Open',
      ticketUrl: `https://support-overview.atlassian.net/servicedesk/customer/portal/${serviceDeskId}/${ticketDetails.issueKey}`,
    };
  } catch (error: any) {
    logger.error(`[AI] Error during chat processing: ${error.message}`);
    throw error;
  }
};


export const processSupportSearchChat = async (messages: NewMessagePayload[], userId: string) => {
  logger.info('[AI:ProcessSearchChat] Starting to process support chat.');

  const chatHistory = messages.map((msg) => `${msg.role.toUpperCase()}: ${msg.content}`).join('\n');

  try {
    logger.info('[AI:ProcessSearchChat] Generating response using AI models.');

    // Step 1: Query embeddings for knowledge retrieval
    const relevantDocs = await VectorSearchService.query(chatHistory, {
      topK: 3,
      minScore: 0.75,
    });

    // If relevant documents are found, generate a response based on them
    if (relevantDocs.length > 0) {
      const combinedDocs = relevantDocs.map(doc => `Title: ${doc.title}\nContent: ${doc.content}`).join('\n\n');

      // Generate a response using the context of the retrieved documents
      const response = await generateText({
        model,
        prompt: `
You are a support assistant. A customer asked the following question:

"${chatHistory}"

Using the following context from the support documentation, answer the question or link to the most relevant article:

${combinedDocs}

If the user needs a link to a support page, include it in the answer.
        `
      });

      logger.info('[AI:ProcessSearchChat] Generated response:', response.text);
      return {
        resolvedWithDocs: true,
        answer: response.text,
        suggestedArticles: relevantDocs.map(doc => ({ title: doc.title, url: doc.url })),
      };
    } else {
      logger.info('[AI] No suitable docs found.');
      return {
        resolvedWithDocs: false,
        answer: "I couldn't find any relevant information. Could you please provide more details or clarify your question?",
      };
    }
  } catch (error: any) {
    logger.error(`[AI] Error during chat processing: ${error.message}`);
    throw error;
  }
};


export const processAgentResponse = async (chatId: string, messages: NewMessagePayload[]) => {
  logger.info(`[AI] Generating agent response for chat ID: ${chatId}`);

  const chatHistory = messages.map(m => `${m.role.toUpperCase()}: ${m.content}`).join('\n');

  const prompt = `
You are a helpful and concise customer support agent.

Write max 50 words.

## Instructions:
- Focus on the most recent part of the conversation.
- Write in a friendly and helpful tone, avoiding technical jargon and acronyms.
- Provide a concise and clear response, avoiding unnecessary details or explanations.
- If the user's issue is not resolved, suggest possible next steps or escalation options.
- If the user's issue is resolved, thank them for their patience and offer a solution or next steps.

Chat:
${chatHistory}
`;

  try {
    const response = await generateText({
      model,
      prompt,
    });

    const assistant: NewMessagePayload = {
      content: response.text.trim(),
      role: 'agent',
    };

    logger.info(`[AI] Generated agent reply: ${assistant}`);

    return assistant;
  } catch (error: any) {
    logger.error(`[AI] Failed to generate agent response: ${error.message}`);
    throw error;
  }
};

const generateAIResponse = async (chatHistory: { role: string; content: string }[]) => {
  const history = chatHistory
    .map((msg) => `${msg.role.toUpperCase()}: ${msg.content}`)
    .join('\n');

  const prompt = `
  ${history}
  ASSISTANT:
  `;

  const { text } = await generateText({
    model: groq('meta-llama/llama-4-scout-17b-16e-instruct'),
    prompt,
  });

  return text;
};

// async function handleErrorStatus(errorMessage: string) {
//   const chatId = uuidv4();
//   chats[chatId] = [
//     { role: 'system', content: "You're a helpful monitoring AI." },
//     { role: 'user', content: `An error occurred in the system: ${errorMessage}` }
//   ];
//
//   const prompt = `System error reported: ${errorMessage}\nASSISTANT:`;
//
//   try {
//     const { text } = await generateText({
//       model: groq('meta-llama/llama-4-scout-17b-16e-instruct'),
//       prompt
//     });
//
//     chats[chatId].push({ role: 'assistant', content: text });
//     logger.info(`AI response: ${text}`);
//
//     await JSMService.createJiraTicket(errorMessage);
//   } catch (err) {
//     logger.error(`AI response generation failed: ${(err as Error).message}`);
//   }
// }
//
// export { generateAIResponse, handleErrorStatus };
