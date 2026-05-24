# 🎓 College Discovery Platform - Backend

Backend API for the College Discovery Platform built using Node.js, Express.js, and MongoDB Atlas.

---

# 🚀 Live API

https://college-platform-backend-mu.vercel.app

---

# ✨ Features

- REST APIs
- MongoDB Atlas integration
- College search API
- College details API
- Rank predictor API

---

# 🛠️ Technologies Used

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- dotenv
- cors

---

# 📂 Folder Structure

```bash
controllers/
models/
routes/
data/
server.js
```

---

# ⚙️ Installation

## Clone Repository

```bash
git clone https://github.com/koayush1310/college-platform-backend
```

## Navigate to Project

```bash
cd college-discovery-backend
```

## Install Dependencies

```bash
npm install
```

---

# 🔐 Environment Variables

Create:

```bash
.env
```

Add:

```env
MONGO_URI=your_mongodb_connection_string
PORT=5000
```

---

# ▶️ Run Backend

```bash
node server.js
```

---

# 🌍 API Endpoints

## Get All Colleges

```http
GET /api/colleges
```

---

## Get College By ID

```http
GET /api/colleges/:id
```

---

## Predict Colleges By Rank

```http
GET /api/colleges/predict/rank?rank=3000
```

---

# 🧠 Database

MongoDB Atlas is used to store:

- College details
- Fees
- Ratings
- Placements
- Courses
- Rank ranges

---

# 👨‍💻 Author

Ayush