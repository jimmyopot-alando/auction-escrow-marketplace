# === Frontend folders ===
New-Item -ItemType Directory -Force -Path client\public
New-Item -ItemType Directory -Force -Path client\src\api
New-Item -ItemType Directory -Force -Path client\src\components
New-Item -ItemType Directory -Force -Path client\src\pages
New-Item -ItemType Directory -Force -Path client\src\context
New-Item -ItemType Directory -Force -Path client\src\redux
New-Item -ItemType Directory -Force -Path client\src\hooks
New-Item -ItemType Directory -Force -Path client\src\utils
New-Item -ItemType Directory -Force -Path client\src\styles

# === Backend folders ===
New-Item -ItemType Directory -Force -Path server\src\config
New-Item -ItemType Directory -Force -Path server\src\middleware
New-Item -ItemType Directory -Force -Path server\src\models
New-Item -ItemType Directory -Force -Path server\src\controllers
New-Item -ItemType Directory -Force -Path server\src\routes
New-Item -ItemType Directory -Force -Path server\src\sockets
New-Item -ItemType Directory -Force -Path server\src\jobs
New-Item -ItemType Directory -Force -Path server\src\utils
New-Item -ItemType Directory -Force -Path server\src\tests

# === Docs and scripts ===
New-Item -ItemType Directory -Force -Path docs
New-Item -ItemType Directory -Force -Path scripts

# === Frontend files ===
New-Item client\public\index.html -ItemType File
New-Item client\public\favicon.ico -ItemType File
New-Item client\src\App.jsx -ItemType File
New-Item client\src\index.js -ItemType File
New-Item client\src\api\axiosConfig.js -ItemType File
New-Item client\src\context\AuthContext.js -ItemType File
New-Item client\src\redux\authSlice.js -ItemType File
New-Item client\src\redux\auctionSlice.js -ItemType File
New-Item client\src\hooks\useAuth.js -ItemType File
New-Item client\src\utils\validators.js -ItemType File
New-Item client\src\styles\global.css -ItemType File
New-Item client\package.json -ItemType File
New-Item client\src\pages\Home.jsx -ItemType File
New-Item client\src\pages\AuctionRoom.jsx -ItemType File
New-Item client\src\pages\Checkout.jsx -ItemType File
New-Item client\src\pages\Login.jsx -ItemType File
New-Item client\src\pages\Register.jsx -ItemType File
New-Item client\src\pages\Profile.jsx -ItemType File
New-Item client\src\pages\MyBids.jsx -ItemType File
New-Item client\src\pages\SellerDashboard.jsx -ItemType File
New-Item client\src\components\Navbar.jsx -ItemType File
New-Item client\src\components\Footer.jsx -ItemType File
New-Item client\src\components\AuctionCard.jsx -ItemType File
New-Item client\src\components\BidForm.jsx -ItemType File

# === Backend files ===
New-Item server\src\config\db.js -ItemType File
New-Item server\src\config\env.js -ItemType File
New-Item server\src\middleware\authMiddleware.js -ItemType File
New-Item server\src\middleware\errorHandler.js -ItemType File
New-Item server\src\middleware\validateRequest.js -ItemType File
New-Item server\src\models\User.js -ItemType File
New-Item server\src\models\Auction.js -ItemType File
New-Item server\src\models\Bid.js -ItemType File
New-Item server\src\models\Transaction.js -ItemType File
New-Item server\src\models\Review.js -ItemType File
New-Item server\src\controllers\authController.js -ItemType File
New-Item server\src\controllers\userController.js -ItemType File
New-Item server\src\controllers\auctionController.js -ItemType File
New-Item server\src\controllers\bidController.js -ItemType File
New-Item server\src\controllers\transactionController.js -ItemType File
New-Item server\src\controllers\reviewController.js -ItemType File
New-Item server\src\routes\authRoutes.js -ItemType File
New-Item server\src\routes\userRoutes.js -ItemType File
New-Item server\src\routes\auctionRoutes.js -ItemType File
New-Item server\src\routes\bidRoutes.js -ItemType File
New-Item server\src\routes\transactionRoutes.js -ItemType File
New-Item server\src\routes\reviewRoutes.js -ItemType File
New-Item server\src\sockets\auctionSocket.js -ItemType File
New-Item server\src\jobs\auctionScheduler.js -ItemType File
New-Item server\src\utils\logger.js -ItemType File
New-Item server\src\utils\emailService.js -ItemType File
New-Item server\src\tests\auth.test.js -ItemType File
New-Item server\src\tests\auction.test.js -ItemType File
New-Item server\src\app.js -ItemType File
New-Item server\src\server.js -ItemType File
New-Item server\package.json -ItemType File
New-Item server\.env.example -ItemType File

# === Docs and scripts files ===
New-Item docs\API.md -ItemType File
New-Item docs\SOCKETS.md -ItemType File
New-Item docs\DB_SCHEMA.md -ItemType File
New-Item docs\README.md -ItemType File
New-Item scripts\concurrencyTest.js -ItemType File

# === Root files ===
New-Item README.md -ItemType File
New-Item .gitignore -ItemType File
New-Item package.json -ItemType File
