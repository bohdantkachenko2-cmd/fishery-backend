export async function up(knex) {
  await knex.schema.createTable('catches', (t) => {
    t.increments('id').primary();
    t.string('species', 120).notNullable();
    t.string('gear', 120).notNullable();
    t.float('avg_weight_kg').notNullable();
    t.string('season', 80);
    t.date('caught_date');
  });
}

export async function down(knex) {
  await knex.schema.dropTableIfExists('catches');
}