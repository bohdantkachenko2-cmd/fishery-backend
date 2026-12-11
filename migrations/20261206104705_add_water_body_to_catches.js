export async function up(knex) {
  await knex.schema.alterTable('catches', (t) => {
    t.integer('water_body_id')
      .unsigned()
      .references('id')
      .inTable('water_bodies')
      .onDelete('SET NULL');
  });
}

export async function down(knex) {
  await knex.schema.alterTable('catches', (t) => {
    t.dropColumn('water_body_id');
  });
}