## 📋 Prerequisites

- **Node.js** v18 or higher — [https://nodejs.org](https://nodejs.org)
- **MongoDB** — local install or a free [MongoDB Atlas](https://www.mongodb.com/atlas) cluster
- **Cloudinary** account (free tier) — see setup below

---

## ☁️ Cloudinary Setup (Image Storage)

All image uploads (hero background, portrait, focus-area icons, update thumbnails, gallery photos) are stored on **Cloudinary**.

1. Create a free account at [https://cloudinary.com](https://cloudinary.com).
2. After signing in, go to the **Dashboard** (it opens by default).
3. Locate your **Cloud Name**, **API Key**, and **API Secret** — you'll need these for the backend `.env` file.
4. That's it! No additional configuration is needed on the Cloudinary side.

---

## ⚙️ Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the `backend/` folder:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/political_site
JWT_SECRET=your_jwt_secret_here

CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
INITIAL_ADMIN_USERNAME=initial_admin_username
INITIAL_ADMIN_PASSWORD=initial_password
FRONTEND_URL=http://localhost:5173
```

> **Note:** On the first run the server automatically seeds a default admin user:
> - **Username:** `admin`
> - **Password:** `admin`
>
> Change these credentials after your first login.

Start the development server:

```bash
npm run dev
```

The API will be available at `http://localhost:5000`.

---

## 🖥️ Frontend Setup

```bash
cd frontend
npm install
```

Create a `.env` file inside the `frontend/` folder:

```env
VITE_API_BASE_URL=http://localhost:5000
```

Start the Vite development server:

```bash
npm run dev
```

The site will be available at `http://localhost:5173` (default Vite port).

### Accessing the Admin Dashboard

- Click the **Login** button on the homepage, or
- Navigate directly to `/admin` in your browser.

Log in with the seeded admin credentials (`admin` / `admin`) to manage all sections of the website.

---
