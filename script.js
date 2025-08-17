const API_URL = 'https://blogs-backend-5rfp.onrender.com/api/blogs';
const blogForm = document.getElementById("blog-form");
const blogIdInput = document.getElementById("blog-id");
const submitBtn = document.getElementById("submit-btn");
const resetBtn = document.getElementById("reset-btn");

//  Fetch and display blogs
async function fetchBlogs() {
  try {
    const res = await fetch(API_URL);
    console.log("Response status:", res.status);
    const data = await res.json();
    console.log("Fetched blogs:", data);

    const blogList = document.getElementById("blog-list");
    blogList.innerHTML = "";

    // Use data.data because your backend sends { data: [...] }
    const blogs = data.data || [];

    blogs.forEach((blog) => {
      const div = document.createElement('div');
      div.className = 'blog-card'; // 👈 use CSS styling

      div.innerHTML = `
    <img src="${
      blog.image || 'https://via.placeholder.com/300x200'
    }" alt="Blog Image">
    <div class="blog-text">
      <h2>${blog.title}</h2>
      <p>${blog.content}</p>
      <div>
        <button class="edit-btn" onclick="editBlog('${blog._id}','${
        blog.title
      }','${blog.content}')">Edit</button>
        <button class="delete-btn" onclick="deleteBlog('${
          blog._id
        }')">Delete</button>
      </div>
    </div>
  `;
      blogList.appendChild(div);
    });

  } catch (err) {
    console.error("Error fetching blogs:", err);
    const blogList = document.getElementById("blog-list");
    if (blogList) {
      blogList.innerHTML = "<p>Error fetching blogs</p>";
    }
  }
}

// Create or Update Blog
blogForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const formData = new FormData();
  formData.append("title", document.getElementById("title").value);
  formData.append("content", document.getElementById("content").value);
  if (document.getElementById("image").files[0]) {
    formData.append("image", document.getElementById("image").files[0]);
  }

  const blogId = blogIdInput.value;
  const url = blogId ? `${API_URL}/${blogId}` : API_URL;
  const method = blogId ? "PUT" : "POST";

  try {
    const res = await fetch(url, { method, body: formData });
    const result = await res.json();
    console.log("Save result:", result);

    fetchBlogs();
    blogForm.reset();
    blogIdInput.value = "";
    submitBtn.textContent = "Create Blog";
  } catch (error) {
    console.error("Save error:", error);
  }
});

// Edit Blog
function editBlog(id, title, content) {
  blogIdInput.value = id;
  document.getElementById("title").value = title;
  document.getElementById("content").value = content;
  submitBtn.textContent = "Update Blog";
}

// Delete Blog
async function deleteBlog(id) {
  if (!confirm("Are you sure you want to delete this blog?")) return;

  try {
    const res = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    const result = await res.json();
    console.log("Delete result:", result);

    fetchBlogs();
  } catch (error) {
    console.error("Delete error:", error);
  }
}

// Reset form
resetBtn.addEventListener("click", () => {
  blogForm.reset();
  blogIdInput.value = "";
  submitBtn.textContent = "Create Blog";
});

//  Load blogs on page load
fetchBlogs();
