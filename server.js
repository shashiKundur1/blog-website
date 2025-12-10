import express from "express";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import blogRoutes from "./src/routes/blogRoutes.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.static("public"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api/blogs", blogRoutes);

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "views", "index.html"));
});

app.get("/create", (req, res) => {
  res.sendFile(path.join(__dirname, "views", "create.html"));
});

// Serve Single Post Page
app.get("/post/:id", (req, res) => {
  res.sendFile(path.join(__dirname, "views", "post.html"));
});

// Serve Edit Page
app.get("/edit/:id", (req, res) => {
  res.sendFile(path.join(__dirname, "views", "edit.html"));
});

app.get("/login", (req, res) => {
  res.sendFile(path.join(__dirname, "views", "login.html"));
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
