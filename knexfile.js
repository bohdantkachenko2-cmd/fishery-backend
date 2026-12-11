export default {
  client: 'better-sqlite3',
  connection: {
    filename: './fishery.db',
  },
  useNullAsDefault: true,
  migrations: {
    directory: './migrations',
  },
  seeds: {
    directory: './seeds',
  },
};