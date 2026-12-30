const { DatabaseSync } = require('node:sqlite');

const db = new DatabaseSync('./data/gazevoice_backup.db');

try {
  const tables = db.prepare(`
    SELECT name
    FROM sqlite_master
    WHERE type = 'table'
      AND name NOT LIKE 'sqlite_%'
    ORDER BY name
  `).all();

  console.log('\nGazeVoice AI SQLite Database Report\n');

  for (const table of tables) {
    const result = db.prepare(
      `SELECT COUNT(*) AS total FROM "${table.name}"`
    ).get();

    console.log(`${table.name}: ${result.total} records`);
  }

  console.log('\nInspection completed.');
} catch (error) {
  console.error('Inspection failed:', error.message);
} finally {
  db.close();
}