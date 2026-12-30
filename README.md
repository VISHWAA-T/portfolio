# VISHWAA T — Full-Stack MERN Developer Portfolio

Personal developer portfolio for **Vishwaa T** (Final-Year B.Tech Information Technology Student · MERN Stack & Full Stack Developer), built with **React, Vite, Tailwind CSS, Framer Motion, Three.js, Lucide React, Node.js, Express.js, MongoDB, and Nodemailer**.

## Project Structure

```text
portfolio/
├── frontend/
│   ├── index.html
│   ├── vite.config.js
│   └── src/
│       ├── components/
│       │   ├── Background3D.jsx
│       │   ├── DeveloperAvatar3D.jsx
│       │   ├── Navbar.jsx
│       │   ├── Hero.jsx
│       │   ├── About.jsx
│       │   ├── Skills.jsx
│       │   ├── Experience.jsx
│       │   ├── Projects.jsx
│       │   ├── Education.jsx
│       │   ├── Certifications.jsx
│       │   ├── Achievements.jsx
│       │   ├── Contact.jsx
│       │   ├── Footer.jsx
│       │   ├── ResumeModal.jsx
│       │   ├── BrandIcons.jsx
│       │   └── ui.jsx
│       ├── data/portfolio.js
│       ├── services/api.js
│       ├── App.jsx
│       ├── index.css
│       └── main.jsx
├── backend/
│   ├── config/
│   │   ├── db.js
│   │   └── mailer.js
│   ├── controllers/
│   │   └── contactController.js
│   ├── middleware/
│   │   └── errorMiddleware.js
│   ├── models/
│   │   └── ContactMessage.js
│   ├── routes/
│   │   └── portfolioRoutes.js
│   ├── .env.example
│   └── server.js
├── .gitignore
├── package.json
└── README.md
```

## Local Development

1. **Install dependencies**:
   ```powershell
   npm run install:all
   ```

2. **Configure backend environment** (`backend/.env` from `backend/.env.example`):
   ```env
   PORT=5000
   MONGO_URI=mongodb+srv://vishwaat021_db_user:<db_password>@vishwaa.mkcmlow.mongodb.net/portfolio?retryWrites=true&w=majority
   CLIENT_ORIGIN=http://localhost:5173
   SMTP_HOST=smtp.gmail.com
   SMTP_PORT=587
   SMTP_SECURE=false
   SMTP_USER=your-email@gmail.com
   SMTP_PASS=your-app-password
   CONTACT_RECEIVER_EMAIL=vishwaat021@gmail.com
   ```
   Replace `<db_password>` with the MongoDB Atlas database user's password. URL-encode special characters in the password. Keep the real URI in `backend/.env` and never commit it. The API requires MongoDB to connect before it starts; contact form submissions are saved in the `Request details` collection in the `portfolio` database.
   If Node reports `querySrv ECONNREFUSED`, set `MONGO_DNS_SERVERS` in `backend/.env` to a DNS server listed by `Get-DnsClientServerAddress` (comma-separated if needed).

3. **Run frontend and backend** (two terminals):
   ```powershell
   npm run dev:backend    # http://localhost:5000
   npm run dev:frontend   # http://localhost:5173
   ```

## Production Build & Single-Server Start

```powershell
npm run build
npm start
```

## Deployment

### Frontend (Vercel)
- Root Directory: `frontend`
- Build Command: `npm run build`
- Output Directory: `dist`
- Environment Variable: `VITE_API_BASE=https://your-render-backend.onrender.com`

### Backend (Render)
- Root Directory: `backend`
- Build Command: `npm install`
- Start Command: `npm start`
- Environment Variables: `PORT`, `MONGO_URI`, `CLIENT_ORIGIN` (your Vercel URL), `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `CONTACT_RECEIVER_EMAIL`
