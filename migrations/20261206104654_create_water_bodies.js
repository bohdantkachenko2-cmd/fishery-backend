export async function up(knex) {
  await knex.schema.createTable('water_bodies', (t) => {
    t.increments('id').primary();
    t.string('name', 100).notNullable().unique();
    t.string('water_type', 60).notNullable();
  });
}

export async function down(knex) {
  await knex.schema.dropTableIfExists('water_bodies');
}