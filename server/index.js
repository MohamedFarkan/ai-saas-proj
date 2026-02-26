import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { ClerkExpressWithAuth } from '@clerk/clerk-sdk-node';
import aiRoutes from './routes/aiRoutes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Validate Clerk Keys
if (!process.env.CLERK_PUBLISHABLE_KEY || !process.env.CLERK_SECRET_KEY || process.env.CLERK_PUBLISHABLE_KEY.includes('your-clerk')) {
  console.error("❌ CLERK_PUBLISHABLE_KEY or CLERK_SECRET_KEY is missing or invalid in server/.env");
  process.exit(1);
}

// Middleware
app.use(cors());
app.use(express.json());
app.use(ClerkExpressWithAuth({
  publishableKey: process.env.CLERK_PUBLISHABLE_KEY,
  secretKey: process.env.CLERK_SECRET_KEY
}));

// Basic health check route
app.get('/', (req, res) => {
  res.json({ message: 'AI-SaaS API is running' });
});

// Routes
app.use('/api/ai', aiRoutes);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
