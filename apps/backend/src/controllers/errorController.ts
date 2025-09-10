// import { eventBus } from '@utils';
// import { Request, Response } from 'express';
//
// const triggerError = async (_req: Request, res: Response) => {
//   const errorMessage = "Critical system error: Database connection failed!"; // Simulated error message
//
//   try {
//     // Emit the error status event to the event bus
//     eventBus.emit('status', `ERROR: ${errorMessage}`);  // This is where the error is broadcasted
//
//     // Optionally create a Jira ticket directly as well
//     // const ticket = await createJiraTicket(errorMessage);  // Call the service function to create a ticket
//
//     res.json({
//       success: true,
//       message: `Error detected, Jira ticket created: ${ticket.key}`,
//     });
//   } catch (error) {
//     res.status(500).json({ error: 'Failed to create Jira ticket' });
//   }
// };
//
// export default { triggerError };
