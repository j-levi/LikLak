//CreatePost.js
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../client';
import '../forms.css';

export default function CreatePost() {
  const nav = useNavigate();
  const [form, setForm] = useState({
    title:'', content:'', image_url:''
  });

  const submit = async e => {
    e.preventDefault();
    await supabase.from('posts').insert(form);
    nav('/');
  };

  return (
    <div className="form-container">
      <form onSubmit={submit}>
        <input
          placeholder="Title"
          value={form.title}
          onChange={e=>setForm({...form, title:e.target.value})}
          required
        />
        <textarea
          placeholder="Content (optional)"
          rows={4}
          value={form.content}
          onChange={e=>setForm({...form, content:e.target.value})}
        />
        <input
          placeholder="Image URL (optional)"
          value={form.image_url}
          onChange={e=>setForm({...form, image_url:e.target.value})}
        />
        <button type="submit">Create Post</button>
      </form>
    </div>
  );
}

