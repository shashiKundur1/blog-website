# 🟡 The Yellow Blog

> A brutalist, yellow/black themed blog application built with raw Node.js, Express, and PostgreSQL.

**The Yellow Blog** is a lightweight content management system featuring a distinct brutalist design. It allows users to read posts, filter by category, and provides a secure admin dashboard for creating, editing, and deleting content.

![License](https://img.shields.io/badge/license-ISC-yellow.svg)
![Node](https://img.shields.io/badge/node-v14+-black.svg)
![Postgres](https://img.shields.io/badge/postgres-v12+-blue.svg)

---

## ⚡ Features

- **Brutalist UI:** A distinct high-contrast Yellow/Black/White design.
- **Admin Authentication:** Secure login for content managers.
- **CRUD Operations:** Create, Read, Update, and Delete blog posts.
- **Categories:** Filter posts by Tech, Lifestyle, or Random tags.
- **Responsive:** Works on desktop and mobile.
- **Tech Stack:**
  - **Frontend:** HTML5, CSS3, Vanilla JavaScript.
  - **Backend:** Node.js, Express.js.
  - **Database:** PostgreSQL.

---

## 🛠 Prerequisites

Before you begin, ensure you have the following installed on your machine:

1. **Node.js**: [Download Here](https://nodejs.org/)
2. **PostgreSQL**: [Download Here](https://www.postgresql.org/download/)
3. **Git**: [Download Here](https://git-scm.com/)

---

## 🚀 Installation & Setup

Follow these steps to get the project running on your local machine.

### 1. Clone the Repository

Open your terminal (Mac) or Command Prompt (Windows) and run:

```bash
git clone https://github.com/shashiKundur1/blog-website
cd blog-app
```

### 2. Install Dependencies

Install the required Node.js packages:

```bash
npm install
```

### 3. Database Setup

You need to set up the PostgreSQL database.

#### Step A: Enter Postgres Console

- **Mac:** `psql postgres`
- **Windows:** Open "SQL Shell (psql)" from your Start menu.

#### Step B: Run these SQL Commands

Copy and paste these commands one by one into your SQL shell to create the database, tables, and the admin user.

```sql
-- 1. Create the Database
CREATE DATABASE blog_db;

-- 2. Connect to the Database
\c blog_db

-- 3. Create Users Table
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  username VARCHAR(50) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL
);

-- 4. Create Blogs Table
CREATE TABLE blogs (
  id SERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  content TEXT NOT NULL,
  image_url TEXT,
  category VARCHAR(50) DEFAULT 'General',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 5. Create Admin User (Default Password: password123)
INSERT INTO users (username, password) VALUES ('admin', 'password123');

-- 6. Exit
\q
```

### 4. Configure Environment Variables

Create a file named `.env` in the root directory and add your database details:

```env
PORT=3000
DB_USER=postgres
DB_PASSWORD=your_password_here
DB_HOST=localhost
DB_PORT=5432
DB_NAME=blog_db
```

**Note:** Replace `your_password_here` with the password you set when installing PostgreSQL.

---

## 🏃‍♂️ Running the App

Start the development server:

```bash
npm run dev
```

Open your browser and navigate to: [http://localhost:3000](http://localhost:3000)

---

## 🔐 Admin Access

To create, edit, or delete posts, you must log in as an Admin.

1. Go to the Home Page.
2. Click "Admin Login" in the navigation bar (or go to `/login`).
3. Use the default credentials:
   - **Username:** admin
   - **Password:** password123

Once logged in, you will see the "Create New" button and "Edit/Delete" options on posts.

---

## 📂 Project Structure

```
blog-app/
├── config/          # Database connection configuration
├── public/          # Static assets (CSS, Client-side JS)
├── src/
│   ├── controllers/ # Logic for handling requests
│   └── routes/      # API route definitions
├── views/           # HTML pages
├── .env             # Environment variables (do not commit)
├── .gitignore       # Files to ignore in Git
├── server.js        # Entry point of the application
└── package.json     # Project dependencies
```

---

## 🤝 Contributing

1. Fork the repo
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the ISC License - see the [LICENSE](LICENSE) file for details.

---

## 📞 Support

If you have any questions or issues, feel free to open an issue on GitHub or contact the maintainers.
