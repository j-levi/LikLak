//App.js
import { Routes, Route, Link } from 'react-router-dom';
import ReadPosts      from './pages/ReadPosts';
import CreatePost     from './pages/CreatePost';
import PostDetail     from './pages/PostDetail';
import EditPost       from './pages/EditPost';
import './App.css';

export default function App() {
  return (
    <>
      <nav>
        <Link to="/">LikLak</Link>
        <Link to="/create">New Post</Link>
      </nav>
      <Routes>
        <Route path="/" element={<ReadPosts />} />
        <Route path="/create" element={<CreatePost />} />
        <Route path="/posts/:id" element={<PostDetail />} />
        <Route path="/posts/:id/edit" element={<EditPost />} />
      </Routes>
    </>
  );
}


