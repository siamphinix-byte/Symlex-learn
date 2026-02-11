
import React, { useState, useEffect } from 'react';
import { auth, googleProvider } from '../firebase';
import { onAuthStateChanged, signOut, User, signInWithPopup } from 'firebase/auth';
import { Link, useNavigate } from 'react-router-dom';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  const handleLogout = async () => {
    await signOut(auth);
    navigate('/');
  };

  const handleLogin = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
      navigate('/dashboard');
    } catch (e) {
      console.error(e);
      navigate('/login');
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#f8fafc]">
      {/* Top Banner Bar */}
      <div className="bg-[#ef4444] text-white py-2 px-4 text-center overflow-hidden">
        <div className="max-w-7xl mx-auto flex items-center justify-center space-x-3 text-sm font-bold bn-text animate-pulse">
           <span className="bg-white text-[#ef4444] text-[10px] px-2 py-0.5 rounded-full uppercase">নতুন</span>
           <p>যাত্রা শুরু হলো প্রি-রেকর্ডেড কোর্সের! পছন্দের কোর্সে এনরোল করে এগিয়ে যান ক্যারিয়ারে</p>
           <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-4 h-4 hidden sm:block">
              <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3" />
           </svg>
        </div>
      </div>

      {/* Navbar */}
      <nav className="sticky top-0 z-[90] bg-white/95 backdrop-blur-md border-b border-slate-100 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-8">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-dark font-black text-xl">S</div>
              <span className="text-2xl font-black tracking-tighter text-slate-900">Symlex<span className="text-primary font-bold">-Learn</span></span>
            </Link>
            
            <div className="hidden lg:flex items-center space-x-6 text-sm font-bold text-slate-600">
              <Link to="/" className="hover:text-primary transition-colors">হোম</Link>
              <Link to="/courses" className="hover:text-primary transition-colors">কোর্সসমূহ</Link>
              <Link to="/" className="hover:text-primary transition-colors">ফ্রি রিসোর্স</Link>
              <Link to="/" className="hover:text-primary transition-colors">সাকসেস স্টোরি</Link>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            {user ? (
              <div className="flex items-center space-x-4">
                <Link to="/dashboard" className="hidden sm:flex items-center space-x-2 bg-slate-50 hover:bg-slate-100 px-3 py-1.5 rounded-full border border-slate-200 transition-all">
                  <img src={user.photoURL || 'https://api.dicebear.com/7.x/avataaars/svg?seed=' + user.uid} alt="Profile" className="w-7 h-7 rounded-full border border-primary" />
                  <span className="text-xs font-bold text-slate-700">{user.displayName?.split(' ')[0]}</span>
                </Link>
                <button onClick={handleLogout} className="text-xs font-bold text-slate-500 hover:text-red-500">Log out</button>
              </div>
            ) : (
              <div className="flex items-center space-x-3">
                 <button onClick={handleLogin} className="bn-text font-bold text-slate-700 px-4 py-2 hover:bg-slate-50 rounded-xl transition-all">লগিন</button>
                 <Link to="/login" className="bg-primary hover:bg-[#eab308] text-dark font-bold px-6 py-2.5 rounded-xl transition-all bn-text shadow-lg shadow-yellow-500/20 active:scale-95">রেজিস্ট্রেশন</Link>
              </div>
            )}
            
            <button className="lg:hidden text-slate-900" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-8 h-8">
                <path strokeLinecap="round" strokeLinejoin="round" d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"} />
              </svg>
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="lg:hidden absolute top-full left-0 right-0 bg-white border-b border-slate-100 p-6 flex flex-col space-y-4 animate-in slide-in-from-top-4">
            <Link to="/" onClick={() => setIsMenuOpen(false)} className="text-lg font-bold text-slate-800 bn-text">হোম</Link>
            <Link to="/courses" onClick={() => setIsMenuOpen(false)} className="text-lg font-bold text-slate-800 bn-text">কোর্সসমূহ</Link>
            <Link to="/dashboard" onClick={() => setIsMenuOpen(false)} className="text-lg font-bold text-slate-800 bn-text">ড্যাশবোর্ড</Link>
            {!user && <Link to="/login" onClick={() => setIsMenuOpen(false)} className="w-full bg-primary text-dark font-bold py-4 rounded-xl text-center bn-text">রেজিস্ট্রেশন</Link>}
          </div>
        )}
      </nav>

      <main className="flex-grow">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-100 py-16 px-6">
        <div className="max-w-7xl mx-auto">
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
             <div className="space-y-6">
                <Link to="/" className="flex items-center space-x-2">
                  <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-dark font-black text-xl">S</div>
                  <span className="text-2xl font-black tracking-tighter text-slate-900">Symlex-Learn</span>
                </Link>
                <p className="bn-text text-slate-500 leading-relaxed text-sm">সিমপ্লেক্স-লার্ন বাংলাদেশের অন্যতম একটি অনলাইন লার্নিং প্ল্যাটফর্ম। যেখানে দক্ষ মেন্টর এবং ইন্ডাস্ট্রি প্রজেক্টের সাথে শুরু হোক আপনার যাত্রা।</p>
                <div className="flex space-x-4">
                  {['FB', 'YT', 'IN', 'TW'].map(social => (
                    <div key={social} className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-400 font-bold hover:bg-primary hover:text-dark transition-all cursor-pointer">
                      {social}
                    </div>
                  ))}
                </div>
             </div>

             <div>
                <h4 className="font-bold text-slate-900 mb-6 bn-text">পপুলার ক্যাটাগরি</h4>
                <ul className="space-y-3 text-sm font-medium text-slate-500">
                  <li><Link to="/" className="hover:text-primary">ওয়েব ডেভেলপমেন্ট</Link></li>
                  <li><Link to="/" className="hover:text-primary">গ্রাফিক্স ডিজাইন</Link></li>
                  <li><Link to="/" className="hover:text-primary">ডিজিটাল মার্কেটিং</Link></li>
                  <li><Link to="/" className="hover:text-primary">অ্যাপ ডেভেলপমেন্ট</Link></li>
                </ul>
             </div>

             <div>
                <h4 className="font-bold text-slate-900 mb-6 bn-text">কোম্পানি</h4>
                <ul className="space-y-3 text-sm font-medium text-slate-500">
                  <li><Link to="/" className="hover:text-primary">আমাদের সম্পর্কে</Link></li>
                  <li><Link to="/" className="hover:text-primary">প্রাইভেসি পলিসি</Link></li>
                  <li><Link to="/" className="hover:text-primary">টার্মস ও শর্তাবলী</Link></li>
                  <li><Link to="/" className="hover:text-primary">রিফান্ড পলিসি</Link></li>
                </ul>
             </div>

             <div>
                <h4 className="font-bold text-slate-900 mb-6 bn-text">কানেক্ট করুন</h4>
                <ul className="space-y-4">
                  <li className="flex items-start space-x-3 text-sm text-slate-500">
                    <svg className="w-5 h-5 text-primary mt-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
                    <span>support@symlexlearn.com</span>
                  </li>
                  <li className="flex items-start space-x-3 text-sm text-slate-500">
                    <svg className="w-5 h-5 text-primary mt-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                    <span>Plot 12, Block C, Dhaka 1213</span>
                  </li>
                </ul>
             </div>
           </div>
           
           <div className="pt-8 border-t border-slate-100 flex flex-col md:flex-row items-center justify-between text-slate-400 text-xs gap-4">
             <p>&copy; {new Date().getFullYear()} Symlex-Learn. All rights reserved.</p>
             <div className="flex space-x-4">
               <img src="https://ostad.app/_next/static/media/bkash.04b8b843.svg" className="h-6" alt="Bkash" />
               <img src="https://ostad.app/_next/static/media/nagad.93b9e676.svg" className="h-6" alt="Nagad" />
               <img src="https://ostad.app/_next/static/media/visa.c83a7c64.svg" className="h-6" alt="Visa" />
             </div>
           </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
