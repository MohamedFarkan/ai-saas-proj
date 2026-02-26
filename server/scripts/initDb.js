import { sql } from '../configs/db.js';

const initDb = async () => {
  console.log("🛠️  Initializing Database...");
  try {
    await sql`
      CREATE TABLE IF NOT EXISTS creations (
        id SERIAL PRIMARY KEY,
        user_id TEXT NOT NULL,
        prompt TEXT NOT NULL,
        content TEXT NOT NULL,
        type TEXT NOT NULL,
        publish BOOLEAN DEFAULT FALSE,
        likes TEXT[] DEFAULT '{}',
        created_at TIMESTAMPTZ DEFAULT NOW(),
        updated_at TIMESTAMPTZ DEFAULT NOW()
      );
    `;
    console.log("✅ Table 'creations' is ready.");
    process.exit(0);
  } catch (error) {
    console.error("❌ Database initialization failed:");
    console.error(error.message);
    process.exit(1);
  }
};

initDb();
