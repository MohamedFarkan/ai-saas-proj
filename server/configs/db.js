import pg from 'pg';
import dotenv from 'dotenv';

dotenv.config();

const { Pool } = pg;

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

/**
 * Custom SQL helper to work with standard PostgreSQL using node-postgres.
 * Maintains the tagged template literal syntax for consistency.
 */
export const sql = async (strings, ...values) => {
  // Construct query with $1, $2, etc. placeholders
  const queryText = strings.reduce((acc, str, i) => 
    acc + str + (i < values.length ? `$${i + 1}` : ''), '');

  try {
    const result = await pool.query(queryText, values);
    return result.rows;
  } catch (error) {
    console.error('Database query error:', error.message);
    throw error;
  }
};

export default pool;
