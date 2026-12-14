import { useEffect, useState } from "react";

import Navbar from "./components/Navbar";
import BlogCard from "./components/BlogCard";
import BlogForm from "./components/BlogForm";
import SearchBar from "./components/SearchBar";
import Loader from "./components/Loader";

import {
  getBlogs,
  createBlog,
  updateBlog,
  deleteBlog,
} from "./services/api";

import "./App.css";

function App() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  const [showForm, setShowForm] = useState(false);
  const [selectedBlog, setSelectedBlog] = useState(null);
  const [viewBlog, setViewBlog] = useState(null);

  const fetchBlogs = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getBlogs();
      setBlogs(data);
    } catch {
      setError("Unable to load blogs. Please check whether JSON Server is running.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let ignore = false;

    const loadInitialBlogs = async () => {
      try {
        const data = await getBlogs();
        if (!ignore) {
          setBlogs(data);
          setError("");
        }
      } catch {
        if (!ignore) {
          setError("Unable to load blogs. Please check whether JSON Server is running.");
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    };

    loadInitialBlogs();

    return () => {
      ignore = true;
    };
  }, []);

  const handleSave = async (blogData) => {
    try {
      setError("");

      if (selectedBlog) {
        await updateBlog(selectedBlog.id, blogData);
      } else {
        await createBlog(blogData);
      }

      setShowForm(false);
      setSelectedBlog(null);

      await fetchBlogs();
    } catch {
      setError("Unable to save your blog. Please try again.");
    }
  };

  const handleEdit = (blog) => {
    setSelectedBlog(blog);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this blog?"
    );

    if (!confirmDelete) return;

    try {
      await deleteBlog(id);
      setBlogs((previousBlogs) =>
        previousBlogs.filter((blog) => blog.id !== id)
      );

      if (viewBlog?.id === id) {
        setViewBlog(null);
      }
    } catch {
      setError("Unable to delete this blog. Please try again.");
    }
  };

  const openCreateForm = () => {
    setSelectedBlog(null);
    setShowForm(true);
  };

  const filteredBlogs = blogs.filter((blog) => {
    const keyword = search.toLowerCase();

    return (
      blog.title.toLowerCase().includes(keyword) ||
      blog.content.toLowerCase().includes(keyword)
    );
  });

  return (
    <div className="app">
      <Navbar onCreate={openCreateForm} />

      <main className="main-container">
        <section className="hero-section">
          <div className="hero-content">
            <span className="hero-tag">YOUR CREATIVE SPACE</span>

            <h1>
              Every story deserves
              <br />
              <span>a beautiful place.</span>
            </h1>

            <p>
              Share your thoughts, experiences and ideas with the world.
              Create something meaningful, one story at a time.
            </p>

            <button
              className="primary-btn hero-btn"
              onClick={openCreateForm}
            >
              Start Writing ✦
            </button>
          </div>

          <div className="hero-decoration">
            <div className="decor-circle">✦</div>
            <div className="decor-text">Write. Create. Inspire.</div>
          </div>
        </section>

        <section className="blogs-section">
          <div className="section-heading">
            <div>
              <span className="section-tag">THE BLOG COLLECTION</span>
              <h2>Explore Stories</h2>
              <p>Discover thoughts and stories from our community.</p>
            </div>

            <div className="blog-count">
              {blogs.length} {blogs.length === 1 ? "Story" : "Stories"}
            </div>
          </div>

          <SearchBar search={search} setSearch={setSearch} />

          {error && (
            <div className="error-message">
              <p>{error}</p>
              <button onClick={fetchBlogs}>Try Again</button>
            </div>
          )}

          {loading ? (
            <Loader />
          ) : filteredBlogs.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">✧</div>
              <h3>
                {search ? "No matching stories found" : "No blogs yet"}
              </h3>
              <p>
                {search
                  ? "Try searching with a different keyword."
                  : "Be the first to share your story with the world."}
              </p>

              {!search && (
                <button
                  className="primary-btn"
                  onClick={openCreateForm}
                >
                  Create Your First Blog
                </button>
              )}
            </div>
          ) : (
            <div className="blog-grid">
              {filteredBlogs.map((blog) => (
                <BlogCard
                  key={blog.id}
                  blog={blog}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                  onView={setViewBlog}
                />
              ))}
            </div>
          )}
        </section>
      </main>

      <footer className="footer">
  <p>Every story has a place here.</p>
  <span>© 2026 The Blog Journal</span>
</footer>

      {showForm && (
        <div
          className="modal-overlay"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) {
              setShowForm(false);
              setSelectedBlog(null);
            }
          }}
        >
          <div className="modal">
            <div className="modal-header">
              <div>
                <span className="section-tag">
                  {selectedBlog ? "EDIT YOUR STORY" : "CREATE SOMETHING"}
                </span>
                <h2>{selectedBlog ? "Update Blog" : "Write a Blog"}</h2>
              </div>

              <button
                className="close-btn"
                onClick={() => {
                  setShowForm(false);
                  setSelectedBlog(null);
                }}
              >
                ✕
              </button>
            </div>

            <BlogForm
              key={selectedBlog?.id ?? "new"}
              selectedBlog={selectedBlog}
              onSave={handleSave}
              onCancel={() => {
                setShowForm(false);
                setSelectedBlog(null);
              }}
            />
          </div>
        </div>
      )}

      {viewBlog && (
        <div
          className="modal-overlay"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setViewBlog(null);
          }}
        >
          <div className="modal view-modal">
            <button
              className="close-btn view-close"
              onClick={() => setViewBlog(null)}
            >
              ✕
            </button>

            <span className="section-tag">BLOG STORY</span>
            <h2 className="view-title">{viewBlog.title}</h2>

            <div className="view-meta">
              By {viewBlog.author || "Admin"} · {viewBlog.createdAt}
            </div>

            {viewBlog.image && (
              <img
                src={viewBlog.image}
                alt={viewBlog.title}
                className="view-image"
              />
            )}

            <p className="view-content">{viewBlog.content}</p>

            {viewBlog.video && (
              <div className="video-container">
                <video controls src={viewBlog.video}>
                  Your browser does not support video playback.
                </video>
              </div>
            )}

            <div className="form-actions">
              <button
                className="secondary-btn"
                onClick={() => setViewBlog(null)}
              >
                Close
              </button>

              <button
                className="primary-btn"
                onClick={() => {
                  handleEdit(viewBlog);
                  setViewBlog(null);
                }}
              >
                Edit Story
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;