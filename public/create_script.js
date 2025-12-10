document.getElementById("create-form").addEventListener("submit", async (e) => {
  e.preventDefault();

  const title = document.getElementById("title").value;
  const content = document.getElementById("content").value;
  const image_url = document.getElementById("image_url").value;
  const category = document.getElementById("category").value;

  const data = { title, content, image_url, category };

  try {
    const response = await fetch("/api/blogs", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    if (response.ok) {
      alert("Post Created Successfully!");
      window.location.href = "/";
    } else {
      const error = await response.json();
      alert("Error: " + error.error);
    }
  } catch (err) {
    console.error(err);
    alert("Something went wrong.");
  }
});
