import { useEffect, useState } from "react";
import BlogForm from "./components/BlogForm.jsx";
import BlogView from "./components/BlogView.jsx";
import { getBlogs, addBlog, updateBlog, deleteBlog } from "./api.js";

export default function App() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [screen, setScreen] = useState({ name: "list" });

  // Run an API request and report failures. Returns true on success.
  async function run(request) {
    setError("");
    try {
      await request();
      return true;
    } catch {
      setError("Request failed. Check that JSON Server is running (npm run server).");
      return false;
    }
  }

  useEffect(() => {
    run(async () => setBlogs((await getBlogs()).data)).finally(() => setLoading(false));
  }, []);

  async function save(blog) {
    const editing = screen.blog;
    const ok = await run(async () => {
      if (editing) {
        const { data } = await updateBlog(editing.id, blog);
        setBlogs((list) => list.map((b) => (b.id === editing.id ? data : b)));
      } else {
        const { data } = await addBlog(blog);
        setBlogs((list) => [...list, data]);
      }
    });
    if (ok) setScreen({ name: "list" });
  }

  function remove(id) {
    if (!window.confirm("Delete this blog?")) return;
    run(async () => {
      await deleteBlog(id);
      setBlogs((list) => list.filter((b) => b.id !== id));
    });
  }

  const word = search.toLowerCase();
  const visible = blogs.filter((b) => `${b.title} ${b.content}`.toLowerCase().includes(word));
  const back = () => setScreen({ name: "list" });

  return (
    <main>
      <h1>My Blog</h1>
      {error && <p className="error" role="alert">{error}</p>}
      {screen.name === "form" && <BlogForm blog={screen.blog} onSave={save} onCancel={back} />}
      {screen.name === "view" && <BlogView blog={screen.blog} onBack={back} />}
      {screen.name === "list" && (
        <>
          <p><button onClick={() => setScreen({ name: "form" })}>Add blog</button></p>
          <input aria-label="Search" placeholder="Search blogs" value={search} onChange={(e) => setSearch(e.target.value)} />
          {loading && <p role="status">Loading...</p>}
          {!loading && !error && blogs.length === 0 && <p>No blogs are available.</p>}
          {blogs.length > 0 && visible.length === 0 && <p>No blogs match your search.</p>}
          {visible.map((b) => (
            <article key={b.id}>
              <h2>{b.title}</h2>
              <p>{b.content.slice(0, 120)}{b.content.length > 120 && "..."}</p>
              <button onClick={() => setScreen({ name: "view", blog: b })}>View</button>
              <button onClick={() => setScreen({ name: "form", blog: b })}>Edit</button>
              <button onClick={() => remove(b.id)}>Delete</button>
            </article>
          ))}
        </>
      )}
    </main>
  );
}
