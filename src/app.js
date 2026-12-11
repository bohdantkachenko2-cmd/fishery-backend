import express from 'express';
import { apiRouter } from './routes/api.routes.js';

export function createApp() {
  const app = express();

  app.use(express.json({ limit: '1mb' }));
  app.use(express.static('public'));
  app.use('/api', apiRouter);

  app.use((req, res) => {
    res.status(404).json({ error: 'Маршрут не знайдено' });
  });

  app.use((err, req, res, next) => {
    console.error(err);
    res.status(500).json({ error: 'Внутрішня помилка сервера' });
  });

  return app;
}