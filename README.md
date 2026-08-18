# Auction Platform Backend

A Node.js/Express backend for a full‑stack auction platform.  
Features include authentication, bidding, transactions with escrow, reviews, real‑time auction updates via WebSockets, and scheduled jobs for automatic auction closure.

---

## 🚀 Features
- **Authentication & Authorization**: JWT‑based login, role‑based access control.
- **Auctions & Bids**: Create auctions, place bids, track highest bidder in real time.
- **Transactions**: Escrow system, release/refund flows, buyer/seller protection.
- **Reviews**: Customers can leave ratings and comments for services/providers.
- **Sockets**: Real‑time auction updates using Socket.io.
- **Scheduler**: Cron jobs automatically end auctions when time expires.
- **Email Notifications**: Nodemailer integration for confirmations and alerts.

---
```
## 📂 Project Structure
├── config/             # Environment, DB, CORS
│   └── env.js
├── controllers/        # Route logic
│   ├── userController.js
│   └── reviewController.js
├── jobs/               # Scheduled cron jobs
│   └── auctionScheduler.js
├── middleware/         # JWT, error handling, validation
│   └── validateRequest.js
├── models/             # Mongoose schemas
│   └── Review.js
├── routes/             # Express routes
│   ├── userRoutes.js
│   ├── transactionRoutes.js
│   └── reviewRoutes.js
├── sockets/            # WebSocket handlers
│   └── auctionSocket.js
├── utils/              # Helpers (logger, email, etc.)
│   └── emailService.js
├── package.json
├── .env
├── .gitignore
└── README.md
```
Code

---

## ⚙️ Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/auction-platform.git
   cd auction-platform
Install dependencies:

bash
npm install
Create a .env file in the root directory:

env
NODE_ENV=development
PORT=5000
MONGO_URI=mongodb://localhost:27017/auctiondb
JWT_SECRET=your_jwt_secret_key_here
EMAIL_USER=your_email@example.com
EMAIL_PASS=your_email_password
STRIPE_SECRET_KEY=sk_test_your_stripe_secret
STRIPE_PUBLIC_KEY=pk_test_your_stripe_public
CORS_ORIGIN=http://localhost:3000
🖥️ Running the Server
Development mode (with hot reload):

bash
npm run dev
Production mode:

bash
npm start
🔌 API Endpoints (Examples)
POST /api/auth/register → Register new user

POST /api/auth/login → Login user

GET /api/users/profile → Get logged‑in user profile

POST /api/transactions → Create transaction

PUT /api/transactions/:id/escrow → Move funds to escrow

GET /api/reviews/service/:serviceId → Get reviews for a service

📡 WebSockets
join-auction → Join auction room

place-bid → Place a bid

end-auction → End auction and announce winner

⏰ Scheduler
Runs every minute to check for expired auctions.

Ends auctions automatically and broadcasts results via Socket.io.

📧 Email Notifications
Uses Nodemailer to send transactional emails (e.g., registration confirmation, auction results, payment updates).

🛠️ Testing
Run tests with:

bash
npm test