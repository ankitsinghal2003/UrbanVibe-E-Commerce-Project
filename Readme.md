A full-stack MERN (MongoDB, Express, React, Node) e-commerce starter project with admin and shopping views, product management, orders, cart, user authentication (JWT), image upload via Cloudinary, and a modular folder structure.

🚀 Quick Start
Clone the repo

1. git clone <repo-url>

2. Install dependencies

Server: cd server && npm install
Client: cd client && npm install
Create a .env in server (see Environment Variables below).

Run locally

Server (dev): npm run dev (from server)
Client: npm run dev (from client)
Open the client in your browser (Vite default) and point the server to your API port (server runs on PORT or 5000 by default).

✨ Features
User registration/login (JWT in httpOnly cookie)
Admin dashboard for products, orders, features
Product listing, filtering, reviews, ratings
Cart and checkout (COD; PayPal scaffolding present but disabled)
Image uploads via Cloudinary
State management with Redux Toolkit
Tailwind CSS + Vite + React 18


.env File (server)
PORT=5000
MONGO_URI=mongodb+srv://<user>:<pass>@cluster0.mongodb.net/your-db?retryWrites=true&w=majority
CLIENT_SECRET_KEY=replace_with_secure_random_string
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
PAYPAL_CLIENT_ID=your_paypal_client_id  (PayPal currently disabled/commented)


Thank You.
Made By Ankit Kumar Singhal