export default function BlogView({ blog, onBack }) {
  const youtube = blog.video.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|shorts\/))([\w-]{11})/);

  return (
    <article>
      <h2>{blog.title}</h2>
      {blog.image && <img src={blog.image} alt={blog.title} />}
      <p className="content">{blog.content}</p>
      {youtube ? (
        <iframe src={`https://www.youtube.com/embed/${youtube[1]}`} title={blog.title} allowFullScreen />
      ) : (
        blog.video && <video src={blog.video} controls />
      )}
      <button onClick={onBack}>Back</button>
    </article>
  );
}
