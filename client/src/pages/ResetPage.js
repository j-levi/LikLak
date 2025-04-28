import { useState } from 'react';
import { supabase } from '../client';

export default function ResetPage() {
  const [email, setEmail] = useState('');
  const [msg, setMsg]     = useState('');

  const handleReset = async e => {
    e.preventDefault();
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: window.location.origin + '/confirm-reset'
    });
    setMsg(error?.message || '✅ Reset link sent. Check your inbox.');
  };

  return (
    <div style={{ maxWidth: 400, margin: '2rem auto' }}>
      <h1>Reset Password</h1>
      {msg && <p>{msg}</p>}
      <form onSubmit={handleReset}>
        <input
          type="email"
          placeholder="you@example.com"
          value={email}
          onChange={e => setEmail(e.target.value)}
          required />
        <button type="submit">Send Reset Email</button>
      </form>
    </div>
  );
}
