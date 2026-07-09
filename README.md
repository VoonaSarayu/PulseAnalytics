# PulseAnalytics AI

PulseAnalytics AI is an AI-powered business intelligence platform designed to deliver a polished, executive-ready experience for analytics, forecasting, and intelligent decision support.

It combines a modern landing experience, an interactive dashboard, and a conversational AI assistant to present how organizations can monitor performance, identify risks, and act faster with data-driven insights.

## Why this project

PulseAnalytics AI was built to showcase:
- A premium, modern SaaS-style product experience
- AI-assisted business analysis for non-technical users
- Clear executive dashboards with business KPIs and trends
- A solid frontend/backend architecture suitable for demo and presentation use

## Key Features

- Executive-ready landing page
- Interactive analytics dashboard preview
- AI assistant experience for business questions
- Customer insights and notifications modules
- Authentication flow with demo-friendly fallback behavior
- Clean, responsive UI with motion and visual polish

## Tech Stack

### Frontend
- React
- TypeScript
- Vite
- Tailwind CSS
- Framer Motion
- Lucide Icons

### Backend
- Node.js
- Express
- TypeScript
- MongoDB with Mongoose
- JWT-based authentication

## Project Structure

- client/ — React frontend application
- backend/ — Express and TypeScript API
- package.json — root scripts for running the full stack

## Architecture

PulseAnalytics AI follows a simple full-stack architecture:

- Frontend: React + TypeScript + Vite renders the landing page, auth experience, dashboard UI, and AI assistant interface
- Backend: Express + TypeScript handles API routes, authentication, and business logic
- Data layer: MongoDB with Mongoose stores application data and supports future production-ready integrations
- Communication: the frontend calls backend endpoints through a structured API layer, while demo-friendly fallbacks keep the experience smooth locally

A typical request flow looks like this:

1. User interacts with the frontend UI
2. The frontend sends a request to the backend API
3. The backend processes the request and returns structured data
4. The UI updates dashboards, insights, and AI outputs in real time

## Getting Started

### 1. Install dependencies

From the project root:

```bash
npm run install:all
```

### 2. Run the application locally

Start the frontend:

```bash
npm run dev:client
```

Start the backend:

```bash
npm run dev:backend
```

Open the app at:
- http://localhost:5173

### 3. Build for production

```bash
npm run build
```

## Demo Notes

This project is designed as a strong presentation and demo experience. It includes realistic sample data and a polished interface to make the product feel credible to stakeholders, clients, or evaluators.

## License

This project is licensed under the MIT License.
