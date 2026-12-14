import { useState } from "react";

function BlogForm({ selectedBlog, onSave, onCancel }) {
  const [title, setTitle] = useState(selectedBlog?.title || "");
  const [content, setContent] = useState(selectedBlog?.content || "");
  const [author, setAuthor] = useState(selectedBlog?.author || "Admin");
  const [image, setImage] = useState(selectedBlog?.image || "");
  const [video, setVideo] = useState(selectedBlog?.video || "");
  const [error, setError] = useState("");

  const wordCount = content.trim()
    ? content.trim().split(/\s+/).length
    : 0;

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim() || !content.trim()) {
      setError("Please enter both a title and blog content.");
      return;
    }

    if (wordCount > 1000) {
      setError("Blog content cannot exceed 1000 words.");
      return;
    }

    onSave({
      title: title.trim(),
      content: content.trim(),
      author: author.trim() || "Admin",
      image: image.trim(),
      video: video.trim(),
      createdAt:
        selectedBlog?.createdAt ||
        new Date().toISOString().split("T")[0],
    });
  };

  return (
    <form className="blog-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label>Blog Title *</label>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Enter your blog title"
          maxLength={120}
          required
        />
      </div>

      <div className="form-group">
        <label>Author</label>
        <input
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
          placeholder="Author name"
        />
      </div>

      <div className="form-group">
        <label>Blog Content *</label>
        <textarea
          rows="9"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Write your story here..."
          required
        />

        <div className={`word-counter ${wordCount > 1000 ? "limit-error" : ""}`}>
          {wordCount} / 1000 words
        </div>
      </div>

      <div className="form-group">
        <label>Image URL (Optional)</label>
        <input
          type="url"
          value={image}
          onChange={(e) => setImage(e.target.value)}
          placeholder="https://example.com/image.jpg"
        />
      </div>

      <div className="form-group">
        <label>Video URL (Optional)</label>
        <input
          type="url"
          value={video}
          onChange={(e) => setVideo(e.target.value)}
          placeholder="https://example.com/video.mp4"
        />
      </div>

      {error && <p className="form-error">{error}</p>}

      <div className="form-actions">
        <button
          type="button"
          className="secondary-btn"
          onClick={onCancel}
        >
          Cancel
        </button>

        <button type="submit" className="primary-btn">
          {selectedBlog ? "Update Blog" : "Publish Blog"}
        </button>
      </div>
    </form>
  );
}

export default BlogForm;