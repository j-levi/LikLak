import React, { useState, useEffect } from 'react';
import { Routes, Route, Link }          from 'react-router-dom';
import { supabase }                     from './client';

import ReadPosts        from './pages/ReadPosts';
import CreatePost       from './pages/CreatePost';
import PostDetail       from './pages/PostDetail';
import EditPost         from './pages/EditPost';
import SignupPage       from './pages/SignupPage';
import LoginPage        from './pages/LoginPage';
import ResetPage        from './pages/ResetPage';
import ConfirmResetPage from './pages/ConfirmResetPage';

import './App.css';

export default function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user || null);
    });
    const { subscription } = supabase.auth.onAuthStateChange(
      (_event, session) => setUser(session?.user || null)
    );
    return () => subscription.unsubscribe();
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
  };

  return (
    <>
      <nav>
        <Link to="/">LikLak</Link>
        <Link to="/create">New Post</Link>
        <Link to="/signup">Sign Up</Link>
        <Link to="/login">Log In</Link>
        {user && <button onClick={handleLogout}>Logout</button>}
      </nav>

      <div className="auth-status">
        {user
          ? <>Logged in as <strong>{user.email}</strong></>
          : <>You are a guest. Please <Link to="/login">log in</Link> or <Link to="/signup">sign up</Link>.</>
        }
      </div>

      <Routes>
        <Route path="/signup"         element={<SignupPage/>}/>
        <Route path="/login"          element={<LoginPage/>}/>
        <Route path="/reset"          element={<ResetPage/>}/>
        <Route path="/confirm-reset"  element={<ConfirmResetPage/>}/>
        <Route path="/"               element={<ReadPosts />} />
        <Route path="/create"         element={<CreatePost />} />
        <Route path="/posts/:id"      element={<PostDetail />} />
        <Route path="/posts/:id/edit" element={<EditPost />} />
      </Routes>
    </>
  );
}
