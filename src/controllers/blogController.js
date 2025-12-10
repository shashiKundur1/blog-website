import pool from "../../config/db.js";

// LOGIN (Simple Check)
export const loginUser = async (req, res) => {
  const { username, password } = req.body;
  try {
    const result = await pool.query("SELECT * FROM users WHERE username = $1", [
      username,
    ]);

    if (result.rows.length > 0) {
      const user = result.rows[0];
      if (user.password === password) {
        // Simple plain text check
        return res.json({ success: true, username: user.username });
      }
    }
    res.status(401).json({ error: "Invalid Credentials" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET ALL (With Category Filter Optional)
export const getAllBlogs = async (req, res) => {
  const { category } = req.query;
  try {
    let query = "SELECT * FROM blogs";
    let params = [];

    if (category && category !== "All") {
      query += " WHERE category = $1";
      params.push(category);
    }

    query += " ORDER BY created_at DESC";
    const result = await pool.query(query, params);
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getBlogById = async (req, res) => {
  const { id } = req.params;
  try {
    const result = await pool.query("SELECT * FROM blogs WHERE id = $1", [id]);
    if (result.rows.length === 0)
      return res.status(404).json({ error: "Not found" });
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const createBlog = async (req, res) => {
  const { title, content, image_url, category } = req.body;
  try {
    const result = await pool.query(
      "INSERT INTO blogs (title, content, image_url, category) VALUES ($1, $2, $3, $4) RETURNING *",
      [title, content, image_url, category || "General"]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const updateBlog = async (req, res) => {
  const { id } = req.params;
  const { title, content, image_url, category } = req.body;
  try {
    const result = await pool.query(
      "UPDATE blogs SET title = $1, content = $2, image_url = $3, category = $4 WHERE id = $5 RETURNING *",
      [title, content, image_url, category, id]
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const deleteBlog = async (req, res) => {
  const { id } = req.params;
  try {
    await pool.query("DELETE FROM blogs WHERE id = $1", [id]);
    res.json({ message: "Deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
