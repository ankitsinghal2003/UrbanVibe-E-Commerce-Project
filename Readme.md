🛒 UrbanVibe – Full-Stack MERN E-Commerce Platform

UrbanVibe is a full-stack MERN (MongoDB, Express, React, Node.js) e-commerce starter project featuring user and admin panels, secure authentication, product & order management, cloud image uploads, and a scalable modular architecture.

It is built to serve as a strong foundation for modern e-commerce applications and real-world full-stack learning.

🚀 Live Features

✨ User authentication with JWT (httpOnly cookies)
✨ Admin dashboard for managing products, orders & features
✨ Product listing, filtering, reviews & ratings
✨ Cart and checkout system (Cash on Delivery)
✨ PayPal integration scaffold (currently disabled)
✨ Image upload with Cloudinary
✨ State management using Redux Toolkit
✨ Modern UI with React 18, Tailwind CSS & Vite
✨ Clean, modular, and scalable folder structure

🏗️ Tech Stack

Frontend:
1.React+ Vite
2.Tailwind CSS
3.Redux Toolkit

Backend:
1.Node.js
2.Express.js
3.MongoDB (Mongoose)

JWT Authentication

Cloud & Tools:

Cloudinary (image uploads)

 PayPal (integration ready) <!--Not Completely Setup -->


⚡ Quick Start
1️⃣ Clone the repository
git clone <repo-url>

2️⃣ Install dependencies

Server

cd server
npm install


Client

cd client
npm install

3️⃣ Setup environment variables

Create a .env file inside the server folder.

PORT=5000
1. MONGO_URI=mongodb+srv://<user>:<pass>@cluster0.mongodb.net/your-db?retryWrites=true&w=majority
2. CLIENT_SECRET_KEY=replace_with_secure_random_string
3. CLOUDINARY_CLOUD_NAME=your_cloud_name
4. CLOUDINARY_API_KEY=your_api_key
5. CLOUDINARY_API_SECRET=your_api_secret
6. PAYPAL_CLIENT_ID=your_paypal_client_id


⚠️ PayPal is currently disabled/commented in the project.

4️⃣ Run the project locally

Start Backend

cd server
npm run dev


Start Frontend

cd client
npm run dev

Now open the Vite URL in your browser.
Backend will run on http://localhost:5000 (or your chosen PORT).


🔐 Authentication

JWT based authentication

Tokens stored securely in httpOnly cookies

Role-based access (Admin / User)


🧑‍💻 Author

Ankit Kumar Singhal

💼 LinkedIn:https://www.linkedin.com/in/ankit-singhal-514317256/

Thank You.