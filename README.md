♻️ Go-Green:AI-Powered Waste Management Platform

Built with the latest Next.js 14, Zero2Hero is an AI-driven waste management platform designed to incentivize and streamline waste reporting and collection.
Our mission is to build a community-driven approach to sustainability, rewarding users for their eco-friendly contributions.

Live Demo

🔗 https://go-green-navy.vercel.app

🚀 Built With

Next.js 

TypeScript 

Tailwind CSS and Shadcn UI

Clerk Authentication

Drizzle ORM 

Neon Database

🎯 Overview

Go-Green empowers users to report waste, earn rewards, and track community impact.
Through verification and gamified incentives, users can make eco-friendly actions both rewarding and impactful.

📚 Project Highlights

Waste Verification – Google Gemini AI validates waste reports
Reward System – Users earn tokens or points for verified actions
Task Management – Real-time waste collection coordination
Responsive Dashboard – Intuitive UI for users and admins

**Step-by-Step Build Guide:**
1️⃣ Project Setup
npx create-next-app@latest Go-Green --typescript
cd go-green
npm install

2️⃣ Install Dependencies
npm install drizzle-orm web3auth tailwindcss @google/generative-ai

3️⃣ Configure Database

Set up Neon Database and configure your .env file with the following variables:

DATABASE_URL=
DIRECT_URL=

NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=

CLERK_SECRET_KEY=

GEMINI_API_KEY=

NEXT_PUBLIC_APP_URL=http://localhost:3000

4️⃣ Run the Development Server
npm run dev

🚀 Deployment

Easily deploy your app using Vercel:

vercel


Or follow Next.js deployment docs: https://nextjs.org/docs/deployment

📄 License

This project is licensed under the MIT License.
Feel free to use and modify it for your own learning or projects.
