
import React, { useState } from 'react';
import CourseCard from '../components/CourseCard';
import { MOCK_COURSES, CATEGORIES } from '../constants';

const Home: React.FC = () => {
  const [activeTab, setActiveTab] = useState('All');

  return (
    <div className="space-y-32">
      {/* Hero Section */}
      <section className="relative px-6 pt-16 pb-32 overflow-hidden bg-white">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-16">
          <div className="lg:w-1/2 space-y-10 text-center lg:text-left relative z-10">
            <div className="inline-flex items-center space-x-3 bg-red-50 px-5 py-2 rounded-full border border-red-100 animate-bounce">
              <span className="flex h-3 w-3 rounded-full bg-red-500"></span>
              <span className="text-red-600 text-[11px] font-black uppercase tracking-widest bn-text">যাত্রা শুরু হলো প্রি-রেকর্ডেড কোর্সের!</span>
            </div>
            
            <h1 className="text-5xl md:text-8xl font-black leading-[1.1] tracking-tighter text-slate-900">
              বাংলাদেশ শিখবে <br />
              <span className="text-red-500 italic bn-text">লাইভে</span>
              <span className="inline-block w-4 h-4 bg-red-500 rounded-full animate-ping ml-2"></span>
            </h1>
            
            <p className="bn-text text-xl md:text-2xl text-slate-600 max-w-xl leading-relaxed font-medium">
              স্কিল শেখার মাধ্যমে বদলে ফেলুন নিজের ভবিষ্যৎ। দক্ষ মেন্টর এবং ইন্ডাস্ট্রি প্রজেক্টের সাথে শুরু হোক আপনার যাত্রা।
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-5">
              <button className="w-full sm:w-auto bg-primary hover:bg-[#eab308] text-dark font-black py-5 px-12 rounded-2xl text-xl transition-all shadow-xl shadow-yellow-500/20 flex items-center justify-center space-x-3 group active:scale-95">
                <span className="bn-text">শিখা শুরু করুন</span>
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor" className="w-6 h-6 group-hover:translate-x-2 transition-transform">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </button>
            </div>

            <div className="pt-8 border-t border-slate-100 flex flex-col sm:flex-row items-center gap-6">
               <div className="flex -space-x-3">
                 {[1,2,3,4].map(i => <img key={i} src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${i}`} className="w-10 h-10 rounded-full border-2 border-white bg-slate-100 shadow-sm" />)}
               </div>
               <p className="text-sm font-bold text-slate-400 bn-text">
                  <span className="text-slate-900 font-black">১০০০+</span> গ্রাজুয়েটরা কর্মরত আছেন বিভিন্ন দেশি ও বিদেশি প্রতিষ্ঠানে
               </p>
            </div>
          </div>

          <div className="lg:w-1/2 relative group">
            <div className="relative z-10 p-4 bg-slate-50 border border-slate-200 rounded-[3rem] shadow-2xl transition-transform duration-500 group-hover:rotate-1">
              <img src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=2070&auto=format&fit=crop" alt="Mockup" className="rounded-[2.5rem] w-full" />
              <div className="absolute -bottom-8 -left-8 bg-white p-6 rounded-3xl shadow-2xl border border-slate-100 hidden md:block animate-bounce">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-green-100 rounded-2xl flex items-center justify-center text-2xl">🏆</div>
                  <div>
                    <p className="text-xs font-black text-slate-400 uppercase tracking-widest">Enrollment</p>
                    <p className="text-xl font-black text-slate-900">12k+ Active</p>
                  </div>
                </div>
              </div>
            </div>
            {/* Background elements */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-primary/5 blur-[120px] rounded-full -z-10"></div>
          </div>
        </div>
      </section>

      {/* Brands Slider */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="bg-slate-50 py-10 rounded-[3rem] px-12">
          <div className="flex flex-wrap items-center justify-center gap-12 opacity-50 grayscale hover:grayscale-0 transition-all duration-700">
             <span className="text-2xl font-black tracking-tighter">BRAIN STATION 23</span>
             <span className="text-2xl font-black tracking-tighter">TechnoSoft</span>
             <span className="text-2xl font-black tracking-tighter">excel</span>
             <span className="text-2xl font-black tracking-tighter">REVE Systems</span>
             <span className="text-2xl font-black tracking-tighter">ASTHA IT</span>
          </div>
        </div>
      </section>

      {/* Upcoming Courses */}
      <section className="max-w-7xl mx-auto px-6 space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
           <div className="space-y-4">
             <div className="flex items-center space-x-3 text-red-500 font-black uppercase tracking-[0.2em] text-xs">
                <span className="live-dot"></span>
                <span>Upcoming Live Courses</span>
             </div>
             <h2 className="text-4xl md:text-5xl font-black tracking-tighter bn-text text-slate-900">আপকামিং লাইভ ব্যাচ সমূহ</h2>
           </div>
           
           <div className="flex items-center bg-slate-100 p-1 rounded-2xl border border-slate-200">
             <button 
               onClick={() => setActiveTab('All')} 
               className={`px-6 py-3 rounded-xl text-sm font-bold transition-all ${activeTab === 'All' ? 'bg-white shadow-md text-slate-900' : 'text-slate-500 hover:text-slate-700'}`}
             >
               All
             </button>
             {CATEGORIES.slice(0, 3).map(cat => (
               <button 
                 key={cat.id}
                 onClick={() => setActiveTab(cat.name)}
                 className={`px-6 py-3 rounded-xl text-sm font-bold transition-all ${activeTab === cat.name ? 'bg-white shadow-md text-slate-900' : 'text-slate-500 hover:text-slate-700'}`}
               >
                 {cat.nameBn}
               </button>
             ))}
           </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
           {MOCK_COURSES
             .filter(c => activeTab === 'All' || c.category === activeTab)
             .map(course => <CourseCard key={course.id} course={course} />)}
        </div>
        
        <div className="text-center">
           <button className="bg-slate-100 hover:bg-slate-200 text-slate-900 font-black py-4 px-12 rounded-2xl text-sm bn-text transition-all active:scale-95 border border-slate-200">
             সব দেখুন
           </button>
        </div>
      </section>

      {/* Ostad for Business (Symlex for Business) */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="bg-[#e9f5e9] rounded-[3.5rem] p-12 md:p-24 flex flex-col lg:flex-row items-center gap-16 overflow-hidden relative">
          <div className="lg:w-1/2 space-y-8 relative z-10 text-center lg:text-left">
            <h2 className="text-4xl md:text-6xl font-black text-[#1a3a1a] tracking-tighter leading-tight">
               Symlex <span className="text-[#2a5a2a]">for Business</span>
            </h2>
            <p className="bn-text text-xl text-[#3a5a3a] leading-relaxed font-medium">
               জয়েন করুন আমাদের কর্পোরেট স্কিল ট্রেনিং প্রোগ্রামে, ট্রেনিং দিন আপনার দলকে ইন্ডাস্ট্রি স্ট্যান্ডার্ড প্র্যাকটিস।
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
               <button className="bg-[#1a3a1a] text-white font-black py-4 px-10 rounded-2xl bn-text text-lg shadow-xl shadow-green-900/20 active:scale-95">ফ্রি কনসালটেশন বুক করুন</button>
               <button className="bg-white text-[#1a3a1a] font-black py-4 px-10 rounded-2xl bn-text text-lg border border-green-200 active:scale-95">বিস্তারিত দেখি</button>
            </div>
          </div>
          <div className="lg:w-1/2 relative z-10">
             <div className="bg-white p-4 rounded-3xl shadow-2xl border border-green-100 rotate-2">
                <img src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1000&auto=format&fit=crop" className="rounded-2xl" alt="Business Dash" />
             </div>
          </div>
          {/* Decorative shapes */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-green-200/50 rounded-full blur-[100px] -z-0"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-green-200/50 rounded-full blur-[100px] -z-0"></div>
        </div>
      </section>

      {/* Free Resources Section */}
      <section className="max-w-7xl mx-auto px-6">
         <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-slate-900 rounded-[2.5rem] p-10 flex flex-col sm:flex-row items-center justify-between gap-8 group cursor-pointer overflow-hidden border border-slate-800">
               <div className="space-y-2">
                  <h4 className="text-2xl font-black text-white bn-text">সিভি বানিয়ে ফেলুন একদম ফ্রি তে</h4>
                  <p className="text-sm font-bold text-slate-400 bn-text uppercase tracking-widest">Professional CV Builder</p>
               </div>
               <div className="bg-white/10 p-4 rounded-2xl group-hover:bg-primary group-hover:text-dark transition-all text-white">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-8 h-8">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3" />
                  </svg>
               </div>
            </div>
            <div className="bg-slate-50 rounded-[2.5rem] p-10 flex flex-col sm:flex-row items-center justify-between gap-8 group cursor-pointer overflow-hidden border border-slate-200">
               <div className="space-y-2">
                  <h4 className="text-2xl font-black text-slate-900 bn-text">কোডিং নলেজ এক্সপ্লোর করুন</h4>
                  <p className="text-sm font-bold text-slate-400 bn-text uppercase tracking-widest">Code Playground</p>
               </div>
               <div className="bg-slate-200 p-4 rounded-2xl group-hover:bg-primary group-hover:text-dark transition-all text-slate-900">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-8 h-8">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3" />
                  </svg>
               </div>
            </div>
         </div>
      </section>

      {/* Mobile App CTA */}
      <section className="bg-slate-900 py-32 overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-6 flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2 space-y-10 relative z-10 text-center lg:text-left">
             <h2 className="text-4xl md:text-7xl font-black text-white tracking-tighter leading-tight">
               ডাউনলোড করুন <br />
               <span className="text-primary italic">Symlex App</span>
             </h2>
             <p className="bn-text text-xl text-slate-400 leading-relaxed font-medium">
               লাইভ ক্লাসের বেস্ট এক্সপেরিয়েন্স পেতে এখনই ডাউনলোড করুন আমাদের অ্যাপ। যেখানে পাবেন প্রি-রেকর্ডেড লেসন, অফলাইন ডাউনলোড এবং আরো অনেক কিছু।
             </p>
             <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
               <img src="https://ostad.app/_next/static/media/google-play.e4776c5b.svg" className="h-14 cursor-pointer hover:scale-105 transition-transform" alt="Play Store" />
               <img src="https://ostad.app/_next/static/media/app-store.28620853.svg" className="h-14 cursor-pointer hover:scale-105 transition-transform" alt="App Store" />
             </div>
          </div>
          <div className="lg:w-1/2 relative">
             <div className="relative z-10 w-full max-w-sm mx-auto">
                <img src="https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=1000&auto=format&fit=crop" className="rounded-[3rem] border-8 border-slate-800 shadow-2xl rotate-3" alt="App Mockup" />
                <div className="absolute -top-10 -right-10 bg-primary p-6 rounded-3xl shadow-2xl rotate-12 hidden md:block">
                   <p className="text-2xl font-black text-dark">4.9/5 ★</p>
                   <p className="text-[10px] font-bold text-dark/70 uppercase tracking-widest">User Rating</p>
                </div>
             </div>
             {/* Glowing backgrounds */}
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-primary/10 blur-[150px] rounded-full"></div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
