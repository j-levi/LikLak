// src/pages/PostDetail.js
import { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { supabase } from '../client';
import CommentItem from '../components/CommentItem';
import '../forms.css';

export default function PostDetail() {
  const { id }    = useParams();
  const nav       = useNavigate();
  const [post, setPost]           = useState(null);
  const [comments, setComments]   = useState([]);
  const [newComment, setNewComment] = useState('');

  useEffect(() => {
    (async () => {
      const { data: p } = await supabase
        .from('posts').select().eq('id', id).single();
      setPost(p);

      const { data: c } = await supabase
        .from('comments')
        .select()
        .eq('post_id', id)
        .order('created_at', { ascending: true });
      setComments(c || []);
    })();
  }, [id]);

  const addComment = async e => {
    e.preventDefault();
    const { data: c, error } = await supabase
      .from('comments')
      .insert([{ post_id: id, content: newComment }])
      .select();
    if (error) return console.error(error);
    setComments([...comments, c[0]]);
    setNewComment('');
  };

  const upvote = async () => {
    await supabase
      .from('posts')
      .update({ upvotes: post.upvotes + 1 })
      .eq('id', id);
    setPost({ ...post, upvotes: post.upvotes + 1 });
  };

  const del = async () => {
    await supabase.from('posts').delete().eq('id', id);
    nav('/');
  };

  if (!post) return <p>Loading…</p>;

  return (
    <div className="form-container">
      <div style={{
        maxWidth: 500,
        width: '100%',
        background: '#fff',
        padding: '2rem',
        borderRadius: 8,
        boxShadow: '0 4px 16px rgba(0,0,0,0.05)'
      }}>
        <h1>{post.title}</h1>
        <p className="meta">
          {new Date(post.created_at).toLocaleString()} · ↑{post.upvotes}
        </p>

        {post.image_url && (
          <img
            src={post.image_url}
            alt=""
            style={{
              width: '100%',
              borderRadius: 4,
              margin: '1rem 0'
            }}
          />
        )}
        {post.content && <p>{post.content}</p>}

        <div style={{ display: 'flex', gap: '.5rem', margin: '1rem 0' }}>
          <button onClick={upvote}>Upvote</button>

          <Link to={`/posts/${id}/edit`}>
            <button>Edit</button>
          </Link>

          <button className="delete" onClick={del}>
            Delete
          </button>

          <Link to="/">
            <button>Back</button>
          </Link>
        </div>

        <hr />

        <h2>Comments</h2>
        {comments.map(c => (
          <CommentItem key={c.id} comment={c} />
        ))}

        <form onSubmit={addComment} style={{ marginTop: '1rem' }}>
          <textarea
            placeholder="Leave a comment…"
            rows={3}
            value={newComment}
            onChange={e => setNewComment(e.target.value)}
            required
          />
          <button type="submit">Post Comment</button>
        </form>
      </div>
    </div>
  );
}
