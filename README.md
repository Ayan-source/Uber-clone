# Uber Clone Application

A full-stack Uber Clone application featuring ride booking, driver routing, user authentication, and real-time interactions.

## 🚀 Tech Stack

- **Backend**: Node.js, Express.js, MongoDB (Mongoose), JWT authentication, Bcrypt
- **Frontend**: React.js / Vite
- **Tooling & Libraries**: `dotenv`, `cors`, `morgan`, `joi`

---

## 📁 Repository Structure

```text
uber-clone/
├── backend/            # Express REST API & MongoDB database interactions
│   ├── src/
│   │   ├── app.js      # Express app setup & middleware
│   │   ├── config/     # Database connection & configurations
│   │   ├── router/     # API routes (Auth, Rides, Users)
│   │   └── middlewares/# Custom middleware (Auth, Validation)
│   ├── .env.example    # Environment variable template
│   ├── package.json
│   └── server.js       # Entry point for backend server
├── frontend/           # React frontend application
└── README.md           # Project documentation
```

---

## ⚙️ Getting Started

### Prerequisites

Make sure you have the following installed on your local machine:
- [Node.js](https://nodejs.org/) (v16 or higher)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)
- [MongoDB](https://www.mongodb.com/) (Local instance or MongoDB Atlas cluster)

---

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure Environment Variables:
   Copy `.env.example` to `.env` and fill in your values:
   ```bash
   cp .env.example .env
   ```
   *Example `.env` configuration:*
   ```env
   PORT=5000
   MONGO_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/uber-clone
   JWT_SECRET=your_secret_key_here
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```
   The backend server will run at `http://localhost:5000`.

---

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

---

## 🔐 Environment Variables

Ensure you create a `.env` file inside the `backend/` directory with the required variables:

| Variable | Description | Default / Format |
|---|---|---|
| `PORT` | Backend server port | `5000` |
| `MONGO_URI` | MongoDB connection URI | `mongodb+srv://...` |
| `JWT_SECRET` | Secret key for JWT token generation | Secret string |

---

## 📝 License

This project is licensed under the ISC License.
