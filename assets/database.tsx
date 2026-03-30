import * as SQLite from 'expo-sqlite';


export const db = SQLite.openDatabaseSync('dss_db.db');

export interface Insight {
  id: number;
  type: string;
  value: number;
  date: string;
}


export const initDB = async () => {
  try {
    await db.execAsync(`
      CREATE TABLE IF NOT EXISTS insights (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        type TEXT NOT NULL,
        value REAL NOT NULL,
        date DATETIME DEFAULT CURRENT_TIMESTAMP
      );
    `);
    console.log('Table created successfully');
  } catch (error) {
    console.error('Error creating table:', error);
  }
};


export const insertInsight = async (type: string, value: number) => {
  try {
    const result = await db.runAsync(
      'INSERT INTO insights (type, value) VALUES (?, ?);',
      [type, value]
    );
    console.log('Insight inserted with ID:', result.lastInsertRowId);
    return result.lastInsertRowId;
  } catch (error) {
    console.error('Error inserting insight:', error);
    throw error;
  }
};


export const fetchInsights = async (): Promise<Insight[]> => {
  try {
    const allRows = await db.getAllAsync<Insight>('SELECT * FROM insights ORDER BY date DESC;');
    return allRows;
  } catch (error) {
    console.error('Error fetching insights:', error);
    return [];
  }
};


export const fetchLatestInsight = async (type: string): Promise<Insight | null> => {
  try {
    const row = await db.getFirstAsync<Insight>(
      'SELECT * FROM insights WHERE type = ? ORDER BY date DESC LIMIT 1;',
      [type]
    );
    return row;
  } catch (error) {
    console.error('Error fetching latest insight:', error);
    return null;
  }
};