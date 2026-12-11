export async function seed(knex) {
  await knex('catches').del();
  await knex('water_bodies').del();

  const waterBodies = [
    { id: 1, name: 'Прісноводні ставки', water_type: 'Стояча вода' },
    { id: 2, name: 'Річки та водосховища', water_type: 'Проточна / змішана' },
    { id: 3, name: 'Глибокі русла річок', water_type: 'Проточна вода' },
    { id: 4, name: 'Гірські річки', water_type: 'Швидка течія' },
  ];

  await knex('water_bodies').insert(waterBodies);

  await knex('catches').insert([
    {
      species: 'Короп дзеркальний',
      gear: 'Фідерна снасть',
      avg_weight_kg: 3.4,
      season: 'Травень – Вересень',
      caught_date: '2026-06-14',
      water_body_id: 1,
    },
    {
      species: 'Щука звичайна',
      gear: 'Спінінг (воблер / блешня)',
      avg_weight_kg: 2.8,
      season: 'Вересень – Листопад',
      caught_date: '2026-10-03',
      water_body_id: 2,
    },
    {
      species: 'Судак річковий',
      gear: 'Джиг-спінінг',
      avg_weight_kg: 2.1,
      season: 'Квітень, Жовтень',
      caught_date: '2026-10-18',
      water_body_id: 3,
    },
    {
      species: 'Форель райдужна',
      gear: 'Нахлист / ультралайт',
      avg_weight_kg: 1.2,
      season: 'Квітень – Жовтень',
      caught_date: '2026-05-22',
      water_body_id: 4,
    },
    {
      species: 'Сом європейський',
      gear: 'Квок, донна вудка',
      avg_weight_kg: 12.5,
      season: 'Червень – Серпень',
      caught_date: '2026-07-29',
      water_body_id: 3,
    },
  ]);
}