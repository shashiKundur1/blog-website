document.addEventListener("DOMContentLoaded", () => {
  setupNav();
  loadBlogs();

  // Filter Listener
  document.getElementById("category-filter").addEventListener("change", (e) => {
    loadBlogs(e.target.value);
  });
});

function setupNav() {
  const nav = document.getElementById("nav-menu");
  const isAdmin = localStorage.getItem("isAdmin");

  let html = '<a href="/">Home</a>';

  if (isAdmin) {
    html += '<a href="/create">Create New</a>';
    html += '<a href="#" onclick="logout()">Logout</a>';
  } else {
    html += '<a href="/login">Admin Login</a>';
  }
  nav.innerHTML = html;
}

function logout() {
  localStorage.removeItem("isAdmin");
  window.location.reload();
}

async function loadBlogs(category = "All") {
  const blogList = document.getElementById("blog-list");

  // Construct URL with query param
  let url = "/api/blogs";
  if (category !== "All") {
    url += `?category=${category}`;
  }

  try {
    const response = await fetch(url);
    const blogs = await response.json();

    blogList.innerHTML = ""; // Clear list

    if (blogs.length === 0) {
      blogList.innerHTML = "<p>No blogs found.</p>";
      return;
    }

    blogs.forEach((blog) => {
      const card = document.createElement("div");
      card.className = "blog-card";
      card.style =
        "border: 3px solid black; padding: 20px; background: white; box-shadow: 8px 8px 0 black; margin-bottom: 30px;";

      const date = new Date(blog.created_at).toLocaleDateString();

      card.innerHTML = `
                <div style="display:flex; justify-content:space-between;">
                    <span class="category-tag">${
                      blog.category || "General"
                    }</span>
                    <small style="color: #555;">${date}</small>
                </div>
                <h3 style="font-size: 1.5rem; margin: 10px 0;">${
                  blog.title
                }</h3>
                <p>${blog.content.substring(0, 100)}...</p>
                <br>
                <a href="/post/${
                  blog.id
                }" class="btn-main" style="text-decoration:none; display:inline-block;">Read More</a>
            `;
      blogList.appendChild(card);
    });
  } catch (error) {
    console.error("Error loading blogs:", error);
  }
}
