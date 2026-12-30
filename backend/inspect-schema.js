const { DatabaseSync } = require('node:sqlite');

const db = new DatabaseSync('./data/gazevoice_backup.db');

try {
  const tables = db.prepare(`
    SELECT name, sql
    FROM sqlite_master
    WHERE type = 'table'
      AND name NOT LIKE 'sqlite_%'
    ORDER BY name
  `).all();

  for (const table of tables) {
    console.log('\n================================');
    console.log('TABLE:', table.name);
    console.log('================================');

    const columns = db.prepare(
      `PRAGMA table_info("${table.name}")`
    ).all();

    for (const column of columns) {
      console.log({
        name: column.name,
        type: column.type,
        notNull: column.notnull,
        primaryKey: column.pk,
        defaultValue: column.dflt_value
      });
    }

    const foreignKeys = db.prepare(
      `PRAGMA foreign_key_list("${table.name}")`
    ).all();

    if (foreignKeys.length > 0) {
      console.log('FOREIGN KEYS:', foreignKeys);
    }

    console.log('CREATE SQL:', table.sql);
  }
} finally {
  db.close();
}