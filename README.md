GreenBasket🛒

GreenCart is a full-stack web application built with the MERN stack that allows users to browse products, manage authentication, and make secure payments using Stripe.

It features a modern React frontend with Tailwind CSS and a Node.js/Express backend connected to MongoDB.

Tech Stack
Frontend (Client)
React 19-Vite
Tailwind CSS
React Router DOM
Axios
React Hot Toast

Backend (Server)
Node.js
Express 5
MongoDB (Mongoose)
JWT Authentication
Bcrypt (password hashing)
Multer (file uploads)
Cloudinary (image storage)
Stripe (payments)
Cookie Parser & CORS

Features
User authentication (JWT + cookies)
Secure password hashing
Product management
Image upload with Cloudinary
Shopping cart
Stripe payment integration
Toast notifications
Responsive UI with Tailwind

Project Structure
GreenCart/
│
├── client/        # React frontend
│   └── src/
│
├── server/        # Express backend
│   ├── models/
│   ├── routes/
│   ├── controllers/
│   └── server.js
│
├── .gitignore
└── README.md

Environment Variables

Create a .env file inside the server folder:
PORT=4000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
STRIPE_SECRET_KEY=your_stripe_secret_key
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

Installation & Setup
1. Clone the repository
git clone https://github.com/yourusername/greencart.git
cd greencart

2. Backend Setup
cd server
npm install
npm run server
Backend runs on:
http://localhost:4000

4. Frontend Setup
cd client
npm install
npm run dev
Frontend runs on:
http://localhost:5173
Stripe Testing

Use Stripe test cards:

Card Number: 4242 4242 4242 4242
Expiry: Any future date
CVC: Any 3 digits

Scripts
Backend
npm run server   # start with nodemon
npm start        # start normally

Frontend
npm run dev
npm run build
npm run preview

Security Notes
.env is ignored via .gitignore
API keys are never pushed to GitHub
JWT used for authentication
Passwords hashed with bcrypt
