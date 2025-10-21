# Adesh Porfolio 

# 🚀 Adesh Portfolio - Frontend

This is the **frontend application** of my personal portfolio website, built using **React + Vite + TypeScript + Tailwind CSS**.  
It showcases my skills, projects, resume, and contact information.

---

## ✅ Features
- Responsive modern UI
- Smooth animations
- Dark/Light mode support (optional)
- Project showcase grid
- Downloadable resume button
- Working contact form (connected to backend)
- Clean folder structure

---

## 🛠️ Tech Stack
| Technology      | Description |
|-----------------|-------------|
| React + Vite    | Fast frontend development |
| TypeScript      | Type-safe JavaScript |
| Tailwind CSS    | Utility-first CSS framework |
| Framer Motion   | Animations |
| React Router    | Navigation |
| Fetch API       | Contact form API integration |

---

## 📁 Folder Structure
adesh-portfolio/
│── public/
│── src/
│ ├── components/
│ ├── pages/
│ ├── assets/
│ ├── styles/
│ ├── App.tsx
│ └── main.tsx
│── package.json
│── tsconfig.json
│── vite.config.ts

---

## ⚙️ Setup Instructions

### 1. Clone Repository
```bash
git clone https://github.com/yourusername/adesh-portfolio-frontend.git
cd adesh-portfolio-frontend

1. Install Dependencies
   npm install
2. Configure Environment
   Create a file named .env in the project root and add this:
   VITE_BACKEND_URL=http://localhost:5000
   When backend is deployed, replace with your live API: 
   VITE_BACKEND_URL=https://your-backend-domain.com
3. Run Development Server
   npm run dev
4. Build for Production
   npm run build

📡 Contact Form Backend

This frontend uses a backend API for the contact form. API request:

   - POST /api/contact

JSON Body:
{
  "name": "John Doe",
  "email": "john@email.com",
  "phone": "9876543210",
  "message": "Hello! I would like to connect."
}

✅ Deployment

You can deploy this frontend to:
Vercel (recommended)
Netlify
GitHub Pages
