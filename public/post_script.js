document.addEventListener("DOMContentLoaded", async () => {
  // Get ID from URL path (e.g., /post/5 -> 5)
  const pathSegments = window.location.pathname.split("/");
  const blogId = pathSegments[pathSegments.length - 1];

  const container = document.getElementById("post-content");

  try {
    const response = await fetch(`/api/blogs/${blogId}`);
    if (!response.ok) throw new Error("Post not found");

    const blog = await response.json();
    const date = new Date(blog.created_at).toLocaleDateString();

    let imageHTML = "";
    if (blog.image_url) {
      imageHTML = `<img src="${blog.image_url}" style="max-width:100%; border:2px solid black; margin-bottom:20px; display:block;">`;
    }

    // Check for Admin Status
    const isAdmin = localStorage.getItem("isAdmin");
    let buttonsHTML = "";

    // Only render buttons if user is Admin
    if (isAdmin) {
      buttonsHTML = `
            <div>
                <a href="/edit/${blog.id}" class="btn-main" style="text-decoration:none; margin-right:10px;">Edit</a>
                <button id="delete-btn" class="btn-main" style="background:red; color:white; border-color:black;">Delete</button>
            </div>
        `;
    }

    // Render Post
    container.innerHTML = `
            <div style="display:flex; justify-content:space-between; align-items:flex-start;">
                <div>
                    <span class="category-tag">${
                      blog.category || "General"
                    }</span>
                    <h1 style="font-size: 2.5rem; margin: 10px 0;">${
                      blog.title
                    }</h1>
                </div>
                ${buttonsHTML}
            </div>
            <small style="color: #555; display:block; margin-bottom:20px; font-weight:bold;">Published: ${date}</small>
            <hr style="border: 1px solid black; margin-bottom: 20px;">
            ${imageHTML}
            <div style="font-size: 1.1rem; line-height: 1.6; white-space: pre-wrap;">${
              blog.content
            }</div>
        `;

    // Attach Delete Event Listener (Only if button exists)
    const deleteBtn = document.getElementById("delete-btn");
    if (deleteBtn) {
      deleteBtn.addEventListener("click", async () => {
        if (confirm("Are you sure you want to delete this post?")) {
          try {
            const delResponse = await fetch(`/api/blogs/${blog.id}`, {
              method: "DELETE",
            });
            if (delResponse.ok) {
              alert("Deleted!");
              window.location.href = "/";
            } else {
              alert("Failed to delete");
            }
          } catch (err) {
            console.error(err);
            alert("Error deleting post");
          }
        }
      });
    }
  } catch (err) {
    console.error(err);
    container.innerHTML = `<h2>Error 404</h2><p>Post not found.</p><a href="/" class="btn-main">Go Home</a>`;
  }
});
