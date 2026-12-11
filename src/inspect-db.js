import { db } from './db.js';

async function inspectTable(tableName) {
  const columns = await db.raw(`PRAGMA table_info(${tableName})`);
  const rows = await db(tableName).select();

  console.log(`\n=== Таблиця: ${tableName} ===`);
  console.table(
    columns.map((c) => ({
      поле: c.name,
      тип: c.type,
      обовязкове: c.notnull ? 'так' : 'ні',
      PK: c.pk ? 'так' : 'ні',
    }))
  );
  console.log(`Кількість записів: ${rows.length}`);
  if (rows.length > 0) {
    console.table(rows);
  }
}

try {
  await inspectTable('water_bodies');
  await inspectTable('catches');
} finally {
  await db.destroy();
}