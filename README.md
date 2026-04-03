# 💰 Wealth2Skill

**Wealth2Skill** is a full-stack financial literacy and skill development platform that empowers users to **Learn**, **Earn**, **Invest**, and manage their **Wallet** — all in one place. Built with React and Node.js, it features AI-powered assistance, an admin panel, and a comprehensive dashboard.

---

## 🚀 Features

### 🎓 Learn
- Browse and enroll in curated courses
- Track progress with **My Courses**
- Explore guided **Learning Paths**
- Detailed course pages with structured content

### 💼 Earn
- **Job Marketplace** — discover freelance and full-time opportunities
- **Post Jobs** — create and publish job listings
- **My Jobs** — manage your posted and applied jobs
- Detailed job pages with application flow

### 📈 Invest
- Investment dashboard with portfolio overview
- **SIP Plans** — explore systematic investment plans
- **IPO Listings** — stay updated on upcoming IPOs
- **Portfolio** tracker for managing investments

### 💳 Wallet
- Digital wallet with balance management
- Transaction history and records
- Seamless fund transfers

### 🤖 AI Assistant
- AI-powered financial assistant (Google Gemini / OpenAI)
- Get personalized financial advice and learning recommendations

### 📊 Dashboard
- Personalized user dashboard with analytics
- Visual charts and performance metrics
- Activity history and insights

### 🔐 Authentication
- Secure user registration and login
- **OTP-based email verification**
- Password recovery via **Forgot Password**
- JWT-based session management

### 🛡️ Admin Panel
- **User Management** — view, create, and manage users/roles
- **Course Management** — add, edit, and remove courses
- **Job Management** — oversee all job listings
- Admin dashboard with platform analytics

---

## 🛠️ Tech Stack

### Frontend
| Technology | Purpose |
|---|---|
| **React 18** | UI library |
| **Vite** | Build tool & dev server |
| **React Router v6** | Client-side routing |
| **Chart.js** | Data visualization |
| **Lucide React** | Icon library |
| **Axios** | HTTP client |

### Backend
| Technology | Purpose |
|---|---|
| **Node.js** | Runtime environment |
| **Express 5** | Web framework |
| **MySQL2** | Database driver |
| **JWT** | Authentication tokens |
| **bcryptjs** | Password hashing |
| **Nodemailer** | Email/OTP service |
| **Google Generative AI** | AI assistant |
| **OpenAI** | AI assistant (alternate) |

### Database
| Technology | Purpose |
|---|---|
| **MySQL** | Relational database (via XAMPP) |

---

## 📁 Project Structure

```
wealth2skill/
├── client/                     # Frontend (React + Vite)
│   ├── src/
│   │   ├── components/         # Reusable UI components
│   │   │   └── layouts/        # Layout components (Sidebar, etc.)
│   │   ├── context/            # React context providers
│   │   ├── pages/
│   │   │   ├── auth/           # Login, Register, OTP, Forgot Password
│   │   │   ├── admin/          # Admin Dashboard, Manage Users/Courses/Jobs
│   │   │   ├── learn/          # Courses, Course Detail, My Courses, Learning Paths
│   │   │   ├── earn/           # Job Marketplace, Post Job, My Jobs, Job Detail
│   │   │   ├── invest/         # Invest, SIP Plans, IPO List, Portfolio
│   │   │   ├── wallet/         # Wallet, Transactions
│   │   │   ├── Dashboard.jsx   # Main user dashboard
│   │   │   ├── AIAssistant.jsx # AI chat assistant
│   │   │   ├── Analytics.jsx   # Analytics page
│   │   │   ├── Profile.jsx     # User profile
│   │   │   ├── History.jsx     # Activity history
│   │   │   └── Landing.jsx     # Landing/Home page
│   │   ├── services/           # API service functions
│   │   ├── styles/             # Global CSS styles
│   │   ├── App.jsx             # Main app with routing
│   │   └── main.jsx            # Entry point
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
│
├── server/                     # Backend (Node.js + Express)
│   ├── config/                 # Database & app configuration
│   ├── controllers/            # Route controllers
│   │   ├── authController.js   # Auth logic (login, register, OTP)
│   │   ├── dashboardController.js
│   │   ├── courseController.js
│   │   ├── jobController.js
│   │   ├── investController.js
│   │   ├── walletController.js
│   │   └── adminController.js
│   ├── middleware/              # Auth & validation middleware
│   ├── routes/                 # API route definitions
│   │   ├── auth.js
│   │   ├── dashboard.js
│   │   ├── courses.js
│   │   ├── jobs.js
│   │   ├── ai.js
│   │   ├── invest.js
│   │   ├── wallet.js
│   │   └── admin.js
│   ├── server.js               # Express app entry point
│   └── package.json
│
├── database/                   # SQL schema files
│   ├── init.sql                # Users & OTP tables
│   ├── learn_schema.sql        # Courses & learning tables
│   ├── earn_schema.sql         # Jobs & earnings tables
│   ├── invest_schema.sql       # Investment tables
│   └── wallet_schema.sql       # Wallet & transaction tables
│
├── .gitignore
└── README.md
```

---

## ⚙️ Prerequisites

- **Node.js** (v18 or higher)
- **npm** (v9 or higher)
- **XAMPP** (for MySQL database)
- **Git**

---

## 🏁 Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/MeetKV/Wealth2Skill.git
cd Wealth2Skill
```

### 2. Set Up the Database

1. Start **XAMPP** and launch **MySQL**
2. Open **phpMyAdmin** (`http://localhost/phpmyadmin`)
3. Run the SQL files in this order:
   ```
   database/init.sql
   database/learn_schema.sql
   database/earn_schema.sql
   database/invest_schema.sql
   database/wallet_schema.sql
   ```

### 3. Configure Environment Variables

Create a `.env` file in the `server/` directory:

```env
PORT=5001
DB_HOST=127.0.0.1
DB_USER=root
DB_PASSWORD=
DB_NAME=wealth2skill

JWT_SECRET=your-super-secret-jwt-key-change-in-production

# Email configuration (for OTP verification)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-gmail-app-password

# AI API Key (Google Gemini or OpenAI)
OPENAI_API_KEY=your-api-key
```

### 4. Install Dependencies

```bash
# Install backend dependencies
cd server
npm install

# Install frontend dependencies
cd ../client
npm install
```

### 5. Run the Application

Open **two terminals**:

**Terminal 1 — Backend:**
```bash
cd server
npm run dev
```
> Server runs on `http://localhost:5001`

**Terminal 2 — Frontend:**
```bash
cd client
npm run dev
```
> Client runs on `http://localhost:5173`

---

## 🔌 API Endpoints

| Route | Description |
|---|---|
| `POST /api/auth/register` | Register a new user |
| `POST /api/auth/login` | User login |
| `POST /api/auth/verify-otp` | OTP verification |
| `GET /api/dashboard` | User dashboard data |
| `GET /api/courses` | Browse courses |
| `GET /api/jobs` | Browse job listings |
| `POST /api/ai/chat` | AI assistant chat |
| `GET /api/wallet` | Wallet details |
| `GET /api/invest` | Investment data |
| `GET /api/admin/*` | Admin management routes |
| `GET /api/health` | Server health check |

---

## 👥 User Roles

| Role | Access Level |
|---|---|
| **User** | Dashboard, Learn, Earn, Invest, Wallet, AI Assistant |
| **Instructor** | All User features + Course management |
| **Admin** | Full access + Admin Panel (Manage Users, Courses, Jobs) |

---

## 📄 License

This project is licensed under the **ISC License**.

---

<p align="center">
  Built with ❤️ by <a href="https://github.com/MeetKV">MeetKV</a>
</p>
