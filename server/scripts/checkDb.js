import { sql } from '../configs/db.js';

const checkDb = async () => {
  console.log("🔍 Checking latest database entries...");
  try {
    const rows = await sql`SELECT id, user_id, type, prompt, SUBSTRING(content, 1, 50) as content_preview, created_at FROM creations ORDER BY created_at DESC LIMIT 5`;
    if (rows.length === 0) {
      console.log("📭 Database is empty.");
    } else {
      console.table(rows);
    }
    process.exit(0);
  } catch (error) {
    console.error("❌ Database check failed:");
    console.error(error.message);
    process.exit(1);
  }
};

checkDb();
