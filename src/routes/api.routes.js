import { Router } from 'express';
import { db } from '../db.js';

export const apiRouter = Router();

apiRouter.get('/water-bodies', async (req, res) => {
  const list = await db('water_bodies').select().orderBy('id');
  res.json(list);
});

apiRouter.get('/catches', async (req, res) => {
  const search = String(req.query.search || '').trim().toLowerCase();

  const rows = await db('catches')
    .leftJoin('water_bodies', 'catches.water_body_id', 'water_bodies.id')
    .select(
      'catches.id',
      'catches.species',
      'catches.gear',
      'catches.avg_weight_kg',
      'catches.season',
      'catches.caught_date',
      'catches.water_body_id',
      'water_bodies.name as water_body'
    )
    .orderBy('catches.id', 'asc');

  if (!search) {
    return res.json(rows);
  }

  const filtered = rows.filter(
    (r) =>
      r.species.toLowerCase().includes(search) ||
      r.gear.toLowerCase().includes(search) ||
      (r.water_body && r.water_body.toLowerCase().includes(search))
  );
  res.json(filtered);
});

apiRouter.post('/catches', async (req, res) => {
  const { species, gear, avg_weight_kg, season, caught_date, water_body_id } = req.body;

  if (!species || !gear || avg_weight_kg === undefined) {
    return res.status(400).json({ error: 'Заповніть вид риби, снасть та вагу' });
  }

  const [id] = await db('catches').insert({
    species: String(species).trim(),
    gear: String(gear).trim(),
    avg_weight_kg: Number(avg_weight_kg),
    season: season ? String(season).trim() : null,
    caught_date: caught_date || null,
    water_body_id: water_body_id ? Number(water_body_id) : null,
  });

  res.status(201).json({ id });
});

apiRouter.delete('/catches/:id', async (req, res) => {
  const deleted = await db('catches').where({ id: Number(req.params.id) }).del();
  if (!deleted) {
    return res.status(404).json({ error: 'Запис не знайдено' });
  }
  res.status(204).end();
});

apiRouter.delete('/catches', async (req, res) => {
  await db('catches').del();
  res.status(204).end();
});