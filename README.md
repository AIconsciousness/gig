# 🚀 Advanced Freelancing Platform

A world-class freelancing platform built with modern technologies to compete with Upwork and Freelancer.com.

## 🏗️ Project Structure

```
freelance-platform/
├── 📁 frontend/                 # React + Next.js Frontend
│   ├── 📁 src/
│   │   ├── 📁 app/             # Next.js 13+ app directory
│   │   ├── 📁 components/      # Reusable UI components
│   │   ├── 📁 hooks/           # Custom React hooks
│   │   ├── 📁 lib/             # Utility functions
│   │   ├── 📁 store/           # State management
│   │   └── 📁 types/           # TypeScript definitions
│   └── package.json
│
├── 📁 backend/                  # Node.js + Express Backend
│   ├── 📁 src/
│   │   ├── 📁 controllers/     # Route controllers
│   │   ├── 📁 middleware/      # Express middleware
│   │   ├── 📁 models/          # Database models
│   │   ├── 📁 routes/          # API routes
│   │   ├── 📁 services/        # Business logic
│   │   ├── 📁 utils/           # Utilities
│   │   └── 📁 types/           # TypeScript types
│   ├── 📁 prisma/              # Database schema & migrations
│   └── package.json
│
├── 📁 admin/                    # Admin Control Panel
│   ├── 📁 src/
│   │   ├── 📁 components/      # Admin-specific components
│   │   ├── 📁 pages/           # Admin pages
│   │   ├── 📁 hooks/           # Admin hooks
│   │   └── 📁 utils/           # Admin utilities
│   └── package.json
│
├── 📁 database/                 # Database scripts & configs
│   ├── 📁 migrations/          # Database migrations
│   ├── 📁 seeds/               # Sample data
│   └── 📁 config/              # Database configuration
│
├── 📁 docs/                     # Documentation
├── 📁 scripts/                  # Build & deployment scripts
├── 📁 .env.example             # Environment variables template
├── 📁 docker-compose.yml       # Docker setup
└── 📁 package.json             # Root package.json
```

## 🚀 Quick Start

### 1. Install Dependencies
```bash
npm run install:all
```

### 2. Environment Setup
```bash
cp .env.example .env
# Edit .env with your configuration
```

### 3. Database Setup
```bash
npm run db:setup
npm run db:migrate
npm run db:seed
```

### 4. Start Development
```bash
npm run dev
```

## 🛠️ Technology Stack

### Frontend
- **React 18.2+** with TypeScript
- **Next.js 14+** for SSR/SSG
- **Tailwind CSS** for styling
- **Framer Motion** for animations
- **React Query** for state management

### Backend
- **Node.js** with Express.js
- **TypeScript** for type safety
- **Prisma ORM** for database
- **Redis** for caching
- **Socket.io** for real-time features

### Database
- **PostgreSQL 15+** for main data
- **Redis** for caching and sessions
- **Elasticsearch** for search

### Payment Integration
- **Razorpay** for Indian payments
- **Stripe** for international payments
- **PayPal** integration

## 📱 Features

- ✅ Multi-type user management (Freelancer, Client, Admin)
- ✅ Advanced project management system
- ✅ Real-time communication & video calls
- ✅ Secure payment system with escrow
- ✅ AI-powered matching algorithm
- ✅ Portfolio & showcase system
- ✅ Review & rating system
- ✅ Mobile-responsive design
- ✅ Admin control panel

## 🔧 Development Commands

```bash
# Development
npm run dev                    # Start all services
npm run dev:frontend          # Start frontend only
npm run dev:backend           # Start backend only
npm run dev:admin             # Start admin panel only

# Building
npm run build                 # Build all services
npm run build:frontend        # Build frontend only
npm run build:backend         # Build backend only

# Database
npm run db:setup              # Setup database
npm run db:migrate            # Run migrations
npm run db:seed               # Seed sample data

# Testing & Quality
npm run test                  # Run all tests
npm run lint                  # Lint all code
```

## 🌐 Ports

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000
- **Admin Panel**: http://localhost:3001
- **Socket.io**: http://localhost:5000
- **Database**: localhost:5432
- **Redis**: localhost:6379

## 📚 Documentation

- [API Documentation](./docs/api.md)
- [Database Schema](./docs/database.md)
- [Deployment Guide](./docs/deployment.md)
- [Contributing Guidelines](./docs/contributing.md)

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## 📄 License

This project is licensed under the MIT License.

