import { Router } from 'express';
import * as ChatController from '@controllers/chat.controller';
// import errorController from "@controllers/errorController";

const router: Router = Router();

// 1. Create a new chat with messages
router.post('/chat', ChatController.createTicketChat);
router.get('/chats/:userId', ChatController.getChats);


router.post('/chat/new', ChatController.determineRoute);

// 2. Post a message to an existing chat
router.post('/chats/:chatId/message', ChatController.postMessage);

// Optional routes you can still wire up:
// router.get('/chats/:chatId/messages', ChatController.getMessages);
// router.get('/simulate-error', errorController.triggerError);

export default router;
