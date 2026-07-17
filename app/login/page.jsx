'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const submit = (e) => {
    e.preventDefault();
    if (username === 'admin' && password === 'dayeuhluhur2026') {
      localStorage.setItem('plaza_admin_logged_in', 'true');
      localStorage.setItem('plaza_admin_user', username);
      router.push('/dashboard');
    } else {
      setError('Username atau password salah!');
    }
  };

  return (
    <section className="py-20 min-h-screen flex items-center justify-center">
      <div className="max-w-md w-full mx-4">
        <div className="bg-white p-8 rounded-3xl shadow-lg border border-slate-100">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mx-auto text-3xl mb-4">
              <i className="fa-solid fa-lock"></i>
            </div>
            <h1 className="text-2xl font-bold text-slate-800">Login Admin</h1>
            <p className="text-sm text-slate-500 mt-1">Akses khusus administrator PlazaDayeuhluhur</p>
          </div>
          {error && <div className="bg-red-50 border border-red-200 text-red-700 p-3 rounded-xl mb-4 text-xs"><i className="fa-solid fa-circle-exclamation mr-1"></i> {error}</div>}
          <form onSubmit={submit} className="space-y-4">
            <div>
              <label className="block font-semibold text-slate-700 mb-1.5 text-sm">Username</label>
              <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} placeholder="Masukkan username" required className="w-full bg-slate-50 border border-slate-200 p-3 rounded-xl outline-none focus:border-blue-500 transition text-sm" />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1.5 text-sm">Password</label>
              <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Masukkan password" required className="w-full bg-slate-50 border border-slate-200 p-3 rounded-xl outline-none focus:border-blue-500 transition text-sm" />
            </div>
            <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl transition text-sm">
              <i className="fa-solid fa-right-to-bracket mr-2"></i> Masuk Dashboard
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
