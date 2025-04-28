import { useState, useEffect } from 'react';
import { useNavigate }            from 'react-router-dom';
import { supabase }               from '../client';

export default function ConfirmResetPage() {
  const [password, setPassword] = useState('');
  const [msg, setMsg]           = useState('');
  const nav                     = useNavigate();

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const token  = params.get('access_token');
    if (!token) {
      setMsg('❌ Invalid or expired link.');
      return;
    }
    supabase.auth.setSession({ access_token: token, refresh_token: token });
  }, []);

  const handleUpdate = async e => {
    e.preventDefault();
    const { error } = await supabase.auth.updateUser({ password });
    if (error) {
      setMsg(error.message);
    } else {
      setMsg('✅ Password updated! Redirecting to login…');
      setTimeout(() => nav('/login'), 2000);
    }
  };

  return (
    <div style={{ maxWidth: 400, margin: '2rem auto' }}>
      <h1>Choose a New Password</h1>
      {msg && <p>{msg}</p>}
      <form onSubmit={handleUpdate}>
        <input
          type="password"
          placeholder="New password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          required
        />
        <button type="submit">Update Password</button>
      </form>
    </div>
  );
}
