# PH-TUTOR (Full MERN + Firebase Deploy Ready)

A complete MERN-based tutoring marketplace where users can find tutors, book sessions, add tutorials, update/delete their tutorials, and manage authentication with JWT.

---

## 🚀 Tech Stack

### **Frontend**

* React (Vite or CRA)
* React Router
* Axios
* Tailwind CSS
* DaisyUI
* Firebase Hosting (Deployment)

### **Backend**

* Node.js + Express
* MongoDB Atlas
* JWT Authentication
* CORS, dotenv, cookie-parser

---

## 🎯 Features

### **User Features**

* Register and Login with JWT
* View Tutors by Language Category
* View Tutor Details
* Book Tutors (Private Routes)
* View Booked Tutors

### **Tutor Features**

* Add Tutorials
* Edit Tutorials
* Delete Tutorials
* View Own Tutorials

### **Additional Features**

* Modal-based tutor details
* Loader animations
* Error 404 page
* Fully responsive UI using Tailwind + DaisyUI

---

## 📁 Folder Structure

```
project-root/
├── FRONT/               # React Frontend
│   ├── src/
│   │   ├── pages/
│   │   ├── pages202/
│   │   ├── components/
│   │   ├── context/AuthContext.jsx
│   │   └── router/routes.jsx
│   └── public/
│
├── BACKEND/             # Node.js Backend
│   ├── index.js
│   ├── .env
│   └── package.json
```

---

## 🔑 Backend API Endpoints

### **Auth**

* POST `/jwt` – generate token
* POST `/logout` – clear token

### **Tutorials CRUD**

* GET `/tutorials` – all tutorials
* GET `/tutorials/:id` – single tutorial
* POST `/tutorials` – add new tutorial
* PUT `/tutorials/:id` – update tutorial
* DELETE `/tutorials/:id` – delete tutorial

### **Tutor Details**

* GET `/tutors/details/:id`

### **Booking**

* GET `/booked-tutors?email=user@example.com`
* POST `/book-tutor`

---

## 🔒 JWT Protected Routes

Frontend Private Routes:

```
/my-booked-tutors
/add-tutorials
/my-tutorials
```

Backend Middleware:

```
verifyToken → verifies HTTP-only cookie JWT
```

---

## 🛠️ Setup Instructions

### **1️⃣ Clone the repository**


```

---

## 🛠️ Backend Setup

```bash
cd BACKEND
npm install
```

### **Create `.env`**

```
DB_USER=yourMongoUser
DB_PASSWORD=yourMongoPass
ACCESS_TOKEN_SECRET=yourJWTSecret
```

### **Run Server**

```bash
node index.js
```

Runs on: `https://server-pi-tan.vercel.app`

---

## 💻 Frontend Setup

```bash
cd FRONT
npm install
```

### **Start Dev Server**

```bash
npm start
```

---

## 🚀 Firebase Deployment

### Install tools

```bash
npm install -g firebase-tools
firebase login
```

### Initialize hosting

```bash
firebase init hosting
```

* Select **Use existing project**
* Public directory: `build` or `dist`
* Configure as SPA? **Yes**

### Build & Deploy

```bash
npm run build
firebase deploy --only hosting
```

---

## ⚠️ Error Handling

### **404 Page**

* Custom `Error404.jsx`
* Added into router as:

```
{ path: "*", element: <Error404 /> }
```

---

## 🧪 Testing Checklist

* [ ] Register/Login works
* [ ] JWT stored in HTTP-only cookie
* [ ] Private routes block unauthenticated access
* [ ] Add/Delete/Update tutorials working
* [ ] Tutor Details fetch working
* [ ] React Router reload works on Firebase

---



---

## 🏁 Final Notes

This project is built with clean folder structure, production-ready backend API, secured authentication, and a fully responsive frontend UI. Firebase hosting ensures global performance, and MongoDB Atlas provides scalable data storage.


