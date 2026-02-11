
import React, { useState } from 'react';
import { auth, googleProvider } from '../firebase';
import { signInWithPopup, signInWithEmailAndPassword, createUserWithEmailAndPassword } from 'firebase/auth';
import { useNavigate, Link } from 'react-router-dom';

const Login: React.FC = () => {
  const [method, setMethod] = useState<'email' | 'google'>('google');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isRegistering, setIsRegistering] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleGoogleLogin = async () => {
    setError(null);
    setLoading(true);
    try {
      await signInWithPopup(auth, googleProvider);
      navigate('/dashboard');
    } catch (err: any) {
      console.error(err);
      setError("Login failed. Check if your domain is authorized in Firebase.");
    } finally {
      setLoading(false);
    }
  };

  const handleEmailAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      if (isRegistering) {
        await createUserWithEmailAndPassword(auth, email, password);
      } else {
        await signInWithEmailAndPassword(auth, email, password);
      }
      navigate('/dashboard');
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[85vh] bg-slate-50 flex items-center justify-center px-6 py-20 relative overflow-hidden">
      {/* Decors */}
      <div className="absolute -top-20 -left-20 w-80 h-80 bg-primary/5 rounded-full blur-[100px]"></div>
      <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-red-500/5 rounded-full blur-[100px]"></div>

      <div className="w-full max-w-lg bg-white p-12 rounded-[3.5rem] shadow-2xl relative z-10 border border-slate-100">
        <div className="space-y-10 text-center">
          <div className="space-y-3">
            <Link to="/" className="inline-flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-dark font-black text-xl">S</div>
              <span className="text-2xl font-black tracking-tighter text-slate-900">Symlex-Learn</span>
            </Link>
            <h1 className="text-4xl font-black text-slate-900 bn-text tracking-tighter">সিমপ্লেক্স-লার্নে স্বাগতম</h1>
            <p className="text-slate-500 font-medium bn-text">শিখা শুরু করতে লগিন অথবা রেজিস্ট্রেশন করুন</p>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-100 text-red-600 p-4 rounded-2xl text-xs text-left leading-relaxed">
              <p className="font-black mb-1">Error Occurred</p>
              {error}
            </div>
          )}

          {/* Toggle Tabs */}
          <div className="flex p-1.5 bg-slate-100 rounded-2xl border border-slate-200">
            {(['google', 'email'] as const).map((m) => (
              <button
                key={m}
                onClick={() => setMethod(m)}
                className={`flex-1 py-3 text-sm font-black uppercase tracking-widest rounded-xl transition-all ${
                  method === m ? 'bg-white shadow-lg text-slate-900' : 'text-slate-400 hover:text-slate-600'
                }`}
              >
                {m}
              </button>
            ))}
          </div>

          <div className="space-y-6">
            {method === 'google' && (
              <div className="space-y-8">
                <button
                  disabled={loading}
                  onClick={handleGoogleLogin}
                  className="w-full bg-white border-2 border-slate-100 text-slate-900 font-black py-5 rounded-2xl flex items-center justify-center space-x-4 hover:bg-slate-50 transition-all active:scale-95 shadow-xl shadow-slate-200/50"
                >
                  <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" className="w-6 h-6" alt="G" />
                  <span>Continue with Google</span>
                </button>
                <div className="flex items-center space-x-4 opacity-30">
                   <div className="h-px bg-slate-400 flex-grow"></div>
                   <span className="text-xs font-black uppercase tracking-widest">or secure login</span>
                   <div className="h-px bg-slate-400 flex-grow"></div>
                </div>
                <p className="text-sm font-bold text-slate-400 bn-text">গুগল দিয়ে দ্রুত এবং সুরক্ষিতভাবে শিখা শুরু করুন</p>
              </div>
            )}

            {method === 'email' && (
              <form onSubmit={handleEmailAuth} className="space-y-5 text-left">
                <div className="space-y-2">
                  <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Email Address</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 focus:outline-none focus:ring-4 focus:ring-primary/20 text-slate-900 transition-all font-bold"
                    placeholder="name@company.com"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Password</label>
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 focus:outline-none focus:ring-4 focus:ring-primary/20 text-slate-900 transition-all font-bold"
                    placeholder="••••••••"
                  />
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-primary text-dark font-black py-5 rounded-2xl transition-all active:scale-95 shadow-2xl shadow-yellow-500/20 bn-text text-xl"
                >
                  {isRegistering ? 'একাউন্ট তৈরি করুন' : 'লগিন করুন'}
                </button>
                <p className="text-center text-sm font-bold text-slate-400 bn-text">
                  {isRegistering ? 'আপনার একাউন্ট আছে?' : 'সিমপ্লেক্স-লার্নে নতুন?'}
                  <button
                    type="button"
                    onClick={() => setIsRegistering(!isRegistering)}
                    className="text-primary font-black ml-2 hover:underline"
                  >
                    {isRegistering ? 'লগিন করুন' : 'একাউন্ট খুলুন'}
                  </button>
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
