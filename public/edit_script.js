document.addEventListener("DOMContentLoaded", async () => {
  const pathSegments = window.location.pathname.split("/");
  const blogId = pathSegments[pathSegments.length - 1];

  // 1. Fetch current data
  try {
    const response = await fetch(`/api/blogs/${blogId}`);
    const blog = await response.json();

    document.getElementById("title").value = blog.title;
    document.getElementById("content").value = blog.content;
    document.getElementById("image_url").value = blog.image_url || "";
    document.getElementById("category").value = blog.category || "Tech"; // Set Category
  } catch (err) {
    alert("Error loading blog data");
  }

  // 2. Handle Update
  document.getElementById("edit-form").addEventListener("submit", async (e) => {
    e.preventDefault();

    const title = document.getElementById("title").value;
    const content = document.getElementById("content").value;
    const image_url = document.getElementById("image_url").value;
    const category = document.getElementById("category").value; // Get Category

    try {
      const response = await fetch(`/api/blogs/${blogId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, content, image_url, category }),
      });

      if (response.ok) {
        alert("Updated successfully!");
        window.location.href = `/post/${blogId}`;
      } else {
        alert("Update failed");
      }
    } catch (err) {
      console.error(err);
    }
  });
});
