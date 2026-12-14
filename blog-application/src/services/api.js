
const API_URL = "http://localhost:3000/blogs";

export const getBlogs = async () => {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error("Failed to fetch blogs");
  }

  return response.json();
};

export const createBlog = async (blog) => {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(blog),
  });

  if (!response.ok) {
    throw new Error("Failed to create blog");
  }

  return response.json();
};

export const updateBlog = async (id, blog) => {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(blog),
  });

  if (!response.ok) {
    throw new Error("Failed to update blog");
  }

  return response.json();
};

export const deleteBlog = async (id) => {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error("Failed to delete blog");
  }

  return true;
};
