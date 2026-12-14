function BlogCard({ blog, onEdit, onDelete, onView }) {
  const preview =
    blog.content.length > 160
      ? blog.content.substring(0, 160) + "..."
      : blog.content;

  return (
    <article className="blog-card">
      {blog.image ? (
        <img
          src={blog.image}
          alt={blog.title}
          className="blog-image"
          onError={(e) => {
            e.currentTarget.style.display = "none";
          }}
        />
      ) : (
        <div className="blog-placeholder">
          <span>✦</span>
        </div>
      )}

      <div className="blog-card-content">
        <div className="blog-date">
          {blog.createdAt || "Recently published"}
        </div>

        <h3>{blog.title}</h3>

        <p className="blog-preview">{preview}</p>

        <div className="blog-card-footer">
          <span>By {blog.author || "Admin"}</span>

          <button
            className="read-more"
            onClick={() => onView(blog)}
          >
            Read More →
          </button>
        </div>

        <div className="card-actions">
          <button onClick={() => onEdit(blog)}>Edit</button>
          <button
            className="delete-btn"
            onClick={() => onDelete(blog.id)}
          >
            Delete
          </button>
        </div>
      </div>
    </article>
  );
}

export default BlogCard;