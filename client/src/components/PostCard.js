//PostCard.js
import { Link, useNavigate } from 'react-router-dom';
import { supabase } from '../client';
import './PostCard.css';

export default function PostCard({ post, onDelete }) {
  const nav = useNavigate();
  const remove = async () => {
    await supabase.from('posts').delete().eq('id', post.id);
    onDelete(post.id);
  };

  return (
    <div className="post-card">
      {post.image_url && (
        <img src={post.image_url} alt="" className="thumb" />
      )}
      <h3>{post.title}</h3>
      <p className="meta">
        {new Date(post.created_at).toLocaleString()} · ↑{post.upvotes}
      </p>
      <div className="actions">
        <Link to={`/posts/${post.id}`}>View</Link>
        <button onClick={()=>nav(`/posts/${post.id}/edit`)}>Edit</button>
        <button className="delete" onClick={remove}>Delete</button>
      </div>
    </div>
  );
}
