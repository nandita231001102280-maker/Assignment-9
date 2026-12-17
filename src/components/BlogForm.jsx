import { useState } from "react";

const LIMIT = 1000;
const countWords = (text) => text.trim().split(/\s+/).filter(Boolean).length;

export default function BlogForm({ blog, onSave, onCancel }) {
  const [form, setForm] = useState(blog ?? { title: "", content: "", image: "", video: "" });
  const [saving, setSaving] = useState(false);
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const words = countWords(form.content);

  async function submit(e) {
    e.preventDefault();
    if (!form.title.trim() || !form.content.trim() || words > LIMIT) return;
    setSaving(true);
    await onSave(form);
    setSaving(false);
  }

  return (
    <form onSubmit={submit}>
      <input name="title" aria-label="Title" placeholder="Title" value={form.title} onChange={change} required />
      <textarea name="content" aria-label="Content" placeholder="Content" rows="10" value={form.content} onChange={change} required />
      <p className={words > LIMIT ? "error" : ""}>{words} / {LIMIT} words</p>
      <input name="image" type="url" aria-label="Image URL" placeholder="Image URL (optional)" value={form.image} onChange={change} />
      <input name="video" type="url" aria-label="Video URL" placeholder="Video URL: YouTube or MP4 (optional)" value={form.video} onChange={change} />
      <div>
        <button disabled={saving || words > LIMIT}>{saving ? "Saving..." : "Save blog"}</button>
        <button type="button" onClick={onCancel}>Cancel</button>
      </div>
    </form>
  );
}
