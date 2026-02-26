# AI-SaaS Platform

A full-stack AI-powered SaaS application built with React (Vite), Node.js (Express), and Supabase. This platform provides multiple AI tools including article generation, image creation, background removal, and resume analysis.

## 🚀 Tech Stack

- **Frontend:** React 19, Vite, Tailwind CSS v4, Clerk (Authentication), Axios, Lucide React.
- **Backend:** Node.js, Express, Clerk Express SDK.
- **AI Models:** 
  - **Text/Document:** Google Gemini 2.0 Flash (via `@google/generative-ai`).
  - **Image Generation:** Clipdrop API.
  - **Image Editing:** Cloudinary AI Transformations.
- **Database:** Supabase (using a custom HTTP-based SQL translation layer to bypass network/DNS restrictions).
- **Storage:** Cloudinary (for generated and edited images).

## 🛠️ Installation & Setup

### 1. Clone the repository
```bash
git clone <repository-url>
cd AI-Saas
```

### 2. Backend Setup
```bash
cd server
npm install
```
Create a `.env` file in the `server` folder with the following:
```env
PORT=3000
DATABASE_URL='postgresql://postgres:[PASSWORD]@db.[PROJECT_REF].supabase.co:5432/postgres'
SUPABASE_URL='https://[PROJECT_REF].supabase.co'
SUPABASE_ANON_KEY='your-supabase-anon-key'
GEMINI_API_KEY='your-google-gemini-api-key'
CLIPDROP_API_KEY='your-clipdrop-api-key'
CLERK_SECRET_KEY='your-clerk-secret-key'
CLERK_PUBLISHABLE_KEY='your-clerk-publishable-key'
CLOUDINARY_CLOUD_NAME='your-cloud-name'
CLOUDINARY_API_KEY='your-api-key'
CLOUDINARY_API_SECRET='your-api-secret'
```

### 3. Frontend Setup
```bash
cd ../client
npm install
```
Create a `.env` file in the `client` folder with the following:
```env
VITE_CLERK_PUBLISHABLE_KEY='your-clerk-publishable-key'
VITE_BASE_URL='http://localhost:3000'
```

## 🗄️ Database Schema
Run the following SQL in your Supabase SQL Editor to initialize the database:

```sql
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
```

## 🧠 Key Architecture Notes

### AI Controller Migration
The project has been migrated from the OpenAI SDK to the native **`@google/generative-ai`** SDK to utilize the Gemini 2.0 Flash model efficiently.

### Database Translation Layer (`server/configs/db.js`)
To bypass local ISP blocks on standard PostgreSQL ports (5432/6543), the project uses a custom `sql` helper that translates standard SQL template literals into **Supabase HTTP Client** calls (Port 443). This ensures the app works in restrictive network environments.

### Authentication
User authentication and plan management (Freemium logic) are handled via **Clerk**. Premium features are gated using `clerkClient` private metadata.

## 🏃‍♂️ Running the App

### Start Backend
```bash
cd server
npm run server  # Starts with nodemon
```

### Start Frontend
```bash
cd client
npm run dev
```

The application will be available at `http://localhost:5173` (Frontend) and `http://localhost:3000` (Backend).
