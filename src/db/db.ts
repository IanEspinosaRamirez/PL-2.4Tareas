import { Database } from 'bun:sqlite';

/**
 * Database initialization
 * Creates and configures the SQLite database
 */
export function initDatabase(): Database {
  const db = new Database('employees.db');

  // Check if table exists and has correct structure
  const tableInfo = db.query('PRAGMA table_info(employees)').all() as Array<{
    cid: number;
    name: string;
    type: string;
    notnull: number;
    dflt_value: string | null;
    pk: number;
  }>;

  const hasIdColumn = tableInfo.some((col) => col.name === 'id' && col.pk === 1);

  if (tableInfo.length > 0 && !hasIdColumn) {
    // Table exists but has old structure - recreate it
    db.exec('DROP TABLE IF EXISTS employees');
  }

  // Create employees table with correct structure
  db.exec(`
    CREATE TABLE IF NOT EXISTS employees (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      type TEXT NOT NULL CHECK(type IN ('teacher', 'administrative')),
      name TEXT NOT NULL,
      age INTEGER NOT NULL,
      cpf TEXT NOT NULL UNIQUE,
      qualification TEXT,
      sector TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  return db;
}

