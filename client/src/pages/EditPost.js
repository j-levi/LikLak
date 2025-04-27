// src/pages/EditPost.js
import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { supabase } from '../client';
import '../forms.css';

export default function EditPost() {
  const { id }    = useParams();
  const nav       = useNavigate();
  const [form, setForm] = useState(null);

  useEffect(() => {
    (async () => {
      const { data } = await supabase
        .from('posts').select().eq('id', id).single();
      setForm(data);
    })();
  }, [id]);

  if (!form) return <p>Loading…</p>;

  const update = async e => {
    e.preventDefault();
    await supabase
      .from('posts')
      .update({
        title:     form.title,
        content:   form.content,
        image_url: form.image_url
      })
      .eq('id', id);
    nav(`/posts/${id}`);
  };

  return (
    <div className="form-container">
      <form onSubmit={update}>
        <input
          value={form.title}
          onChange={e => setForm({ ...form, title: e.target.value })}
          required
        />
        <textarea
          placeholder="Content (optional)"
          rows={4}
          value={form.content}
          onChange={e => setForm({ ...form, content: e.target.value })}
        />
        <input
          placeholder="Image URL (optional)"
          value={form.image_url}
          onChange={e => setForm({ ...form, image_url: e.target.value })}
        />
        <button type="submit">Save Changes</button>
      </form>
    </div>
  );
}
