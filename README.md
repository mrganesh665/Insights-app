# Business Insights App

A full-stack Business Insights application built using **React Native (Expo)** for the frontend and **Node.js + Express + MongoDB Atlas** for the backend.

## Features

### Authentication
- Simple Login

### Dashboard
- Profile Views
- Search Views
- Website Clicks
- Phone Calls
- Direction Requests

### Business Profile
- Business Name
- Category
- Address
- Phone Number
- Rating
- Total Reviews

### Reviews
- Customer Reviews List
- Rating
- Comment
- Date

---

## Tech Stack

### Frontend
- React Native
- Expo
- Expo Router
- Axios
- React Native Chart Kit
- React Native SVG
- Expo Vector Icons

### Backend
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- CORS
- dotenv

---

## Folder Structure

```
InsightsApp
│
├── frontend
│
├── backend
│
├── postman_collection.json
│
└── README.md
```

---

## Installation

### Clone Repository

```bash
git clone https://github.com/mrganesh665/InsightsApp.git
```

---

### Backend

```bash
cd backend
npm install
```

Create a `.env` file.

```
PORT=5001
MONGO_URI=your_mongodb_connection_string
```

Start backend

```bash
npm run dev
```

---

### Frontend

```bash
cd frontend
npm install
```

Start Expo

```bash
npx expo start
```

---

## API Endpoints

| Method | Endpoint | Description |
|---------|----------|-------------|
| POST | /login | Login |
| GET | /business | Get Business Profile |
| GET | /insights | Get Business Insights |
| GET | /reviews | Get Reviews |

---

## Demo Credentials

```
Email:
test@gmail.com

Password:
test@1234
```

---

## Screens

- Login
- Dashboard
- Business Profile
- Reviews

---

## Author

Ganesh Chaurasiya