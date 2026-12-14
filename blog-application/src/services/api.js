const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000/blogs";
const STORAGE_KEY = "blog-journal-posts";

const SEED_BLOGS = [
  {
    id: "1",
    title: "Welcome to My Blog",
    content:
      "This is my first blog post. I am excited to share my thoughts and experiences here.",
    image: "",
    video: "",
    author: "Admin",
    createdAt: "2026-12-14",
  },
  {
    id: "2",
    title: "Why I Love Technology",
    content:
      "Technology makes our lives easier and opens new opportunities for learning, creativity, and innovation.",
    image: "",
    video: "",
    author: "Admin",
    createdAt: "2026-12-14",
  },
];

const isLocalHost = () =>
  typeof window !== "undefined" &&
  (window.location.hostname === "localhost" ||
    window.location.hostname === "127.0.0.1");

const readLocalBlogs = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(SEED_BLOGS));
      return SEED_BLOGS;
    }
    return JSON.parse(raw);
  } catch {
    return SEED_BLOGS;
  }
};

const writeLocalBlogs = (blogs) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(blogs));
};

const shouldTryApi = () => Boolean(import.meta.env.VITE_API_URL) || isLocalHost();

export const getBlogs = async () => {
  if (shouldTryApi()) {
    try {
      const response = await fetch(API_URL);
      if (response.ok) return response.json();
    } catch {
      // Fall back to localStorage when JSON Server is unavailable
    }
  }
  return readLocalBlogs();
};

export const createBlog = async (blog) => {
  if (shouldTryApi()) {
    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(blog),
      });
      if (response.ok) return response.json();
    } catch {
      // Fall back to localStorage when JSON Server is unavailable
    }
  }
  const blogs = readLocalBlogs();
  const created = { ...blog, id: String(Date.now()) };
  writeLocalBlogs([created, ...blogs]);
  return created;
};

export const updateBlog = async (id, blog) => {
  if (shouldTryApi()) {
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(blog),
      });
      if (response.ok) return response.json();
    } catch {
      // Fall back to localStorage when JSON Server is unavailable
    }
  }
  const blogs = readLocalBlogs();
  const updated = { ...blog, id: String(id) };
  writeLocalBlogs(
    blogs.map((item) => (String(item.id) === String(id) ? updated : item))
  );
  return updated;
};

export const deleteBlog = async (id) => {
  if (shouldTryApi()) {
    try {
      const response = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
      if (response.ok) return true;
    } catch {
      // Fall back to localStorage when JSON Server is unavailable
    }
  }
  const blogs = readLocalBlogs();
  writeLocalBlogs(blogs.filter((item) => String(item.id) !== String(id)));
  return true;
};
