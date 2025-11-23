📦 AKM Store

AKM Store is a modern e-commerce interface built with Next.js, featuring product browsing UI, secure Google authentication, and restricted private sections.
The UI includes a fully responsive banner carousel, icon-based navigation, and beautifully styled pages using TailwindCSS + DaisyUI.

🚀 Tech Stack Used

Next.js 14

React

TailwindCSS

DaisyUI

React-Icons

React-Responsive-Carousel

Next Auth (Google Provider)

Next/Image Optimization

📝 Short Description

AKM Store is a modern eCommerce platform where users can:

Sign in securely using Google Login

Access private/protected pages only after authentication

View home UI with carousel

Browse product listings

Interact with responsive UI elements

This project lays the foundation for a full online marketplace.

⚙️ Setup & Installation
1️⃣ Clone repository
git clone <repo-url>
cd akm-store

2️⃣ Install packages
npm install

3️⃣ Configure Environment Variables

Create .env.local file:

GOOGLE_CLIENT_ID=xxxxxx
GOOGLE_CLIENT_SECRET=xxxxxx
NEXTAUTH_SECRET=xxxxxx
NEXTAUTH_URL=http://localhost:3000

(Get Google keys from Google Cloud Console)

4️⃣ Run Dev Server
npm run dev

Then open:

http://localhost:3000

🔐 Authentication

The app uses NextAuth with Google Provider.

Features:

✔ Google Login
✔ Google Logout
✔ Session persistence
✔ Protected pages
✔ Server-side session guard

🔒 Private Routing

Protected pages require authentication.

Example logic:

import { auth } from "@/auth"

export default async function Page() {
const session = await auth()

if (!session?.user) {
redirect('/login')
}
}

Private pages include:

/dashboard

/profile

/orders (if built)

🛣 Route Summary
Route Description
/ Home page with Banner
/products Product grid
/login Google login page
/dashboard Auth-protected
/profile Auth-protected
/api/auth/\* NextAuth routes
📁 Project Structure
app/
├── api/
│ └── auth/
│ └── [...nextauth]
├── dashboard/ (protected)
├── profile/ (protected)
├── page.jsx
├── layout.jsx
└── components/

📌 Features Included

Full responsiveness

Google sign in/out

Private routing

User sessions

Dynamic UI sections

Carousel banner

DaisyUI components

Mobile-friendly navbar
