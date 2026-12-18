import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
export default function Login() {
  const { login } = useAuth(); const navigate = useNavigate();
  const [email,setEmail]=useState(''); const [password,setPassword]=useState(''); const [error,setError]=useState('');
  async function submit(e){e.preventDefault();setError('');try{await login(email,password);navigate('/')}catch(err){setError(err.response?.data?.message||'Unable to sign in')}}
  return <div className="login-page"><form className="login-card" onSubmit={submit}><div className="brand">HR<span>MS</span></div><p className="muted">Sign in to your workspace</p>{error&&<p className="error">{error}</p>}<label>Email<input type="email" value={email} onChange={e=>setEmail(e.target.value)} required /></label><label>Password<input type="password" value={password} onChange={e=>setPassword(e.target.value)} required /></label><button className="primary full">Sign in</button></form></div>;
}
