//CommentItem.js
import './CommentItem.css';

export default function CommentItem({ comment }) {
  return (
    <div className="comment-item">
      <p className="c-meta">
        {new Date(comment.created_at).toLocaleString()}
      </p>
      <p>{comment.content}</p>
    </div>
  );
}
