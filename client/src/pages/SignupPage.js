// src/pages/SignupPage.js
import { useState } from 'react';
import { supabase } from '../client';

export default function SignupPage() {
  const [email, setEmail]       = useState('');
  const [password, setPassword] = useState('');
  const [msg, setMsg]           = useState('');

  const handleSignup = async e => {
    e.preventDefault();
    const { error } = await supabase.auth.signUp({ email, password });
    setMsg(error?.message || '✅ Check your email for the confirmation link.');
  };

  return (
    <div style={{ maxWidth: 400, margin: '2rem auto' }}>
      <h1>Sign Up</h1>
      {msg && <p>{msg}</p>}
      <form onSubmit={handleSignup}>
        <input
          type="email"
          placeholder="you@example.com"
          value={email}
          onChange={e => setEmail(e.target.value)}
          required />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          required />
        <button type="submit">Create Account</button>
      </form>
    </div>
  );
}
