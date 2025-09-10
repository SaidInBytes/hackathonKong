import { eventBus } from './eventBus';

setInterval(() => {
  const isError = Math.random() > 0.7;
  const status = isError ? 'ERROR: Service CPU spike' : 'OK: All systems running';
  eventBus.emit('status', status);
}, 3000);
