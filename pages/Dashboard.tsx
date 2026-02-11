
import React from 'react';
import { MOCK_COURSES } from '../constants';

const Dashboard: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-6 space-y-12">
      <header className="space-y-4">
        <h1 className="text-4xl font-bold text-white tracking-tight bn-text">ড্যাশবোর্ডে আপনাকে স্বাগতম! 👋</h1>
        <div className="flex flex-wrap items-center gap-4">
          <div className="glass px-4 py-2 rounded-xl flex items-center space-x-2">
            <span className="text-primary font-bold">১০</span>
            <span className="text-slate-400 text-sm bn-text">কোর্স সম্পন্ন</span>
          </div>
          <div className="glass px-4 py-2 rounded-xl flex items-center space-x-2">
            <span className="text-primary font-bold">৪৫২</span>
            <span className="text-slate-400 text-sm bn-text">রিওয়ার্ড পয়েন্ট</span>
          </div>
          <div className="glass px-4 py-2 rounded-xl flex items-center space-x-2">
            <span className="text-green-400 font-bold">৯০%</span>
            <span className="text-slate-400 text-sm bn-text">গড় অগ্রগতি</span>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Enrolled Courses */}
        <div className="lg:col-span-2 space-y-6">
          <h2 className="text-xl font-bold text-white bn-text">আমার কোর্সসমূহ</h2>
          <div className="space-y-4">
            {MOCK_COURSES.slice(0, 2).map((course, idx) => (
              <div key={course.id} className="glass-card p-4 rounded-2xl flex gap-6 items-center">
                <img src={course.thumbnail} alt={course.title} className="w-24 h-24 rounded-xl object-cover hidden sm:block" />
                <div className="flex-grow space-y-2">
                   <h3 className="font-bold text-white leading-tight">{course.title}</h3>
                   <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden">
                      <div className="bg-primary h-full" style={{ width: idx === 0 ? '65%' : '30%' }}></div>
                   </div>
                   <div className="flex items-center justify-between text-xs text-slate-400">
                     <span>{idx === 0 ? '১২' : '৪'} / {course.lessons} লেসন</span>
                     <span className="text-primary font-bold">{idx === 0 ? '৬৫%' : '৩০%'}</span>
                   </div>
                </div>
                <button className="bg-white/5 hover:bg-white/10 p-3 rounded-xl transition-colors shrink-0">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5 text-primary">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.348a1.125 1.125 0 010 1.971l-11.54 6.347a1.125 1.125 0 01-1.667-.985V5.653z" />
                  </svg>
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Sidebar Widgets */}
        <div className="space-y-8">
          {/* Calendar Widget */}
          <div className="glass p-6 rounded-3xl space-y-4">
             <h4 className="font-bold text-white bn-text">আজকের শিডিউল</h4>
             <div className="space-y-3">
                <div className="p-3 bg-primary/5 border-l-4 border-primary rounded-r-xl">
                   <p className="text-xs font-bold text-primary uppercase">8:00 PM - 10:00 PM</p>
                   <p className="text-sm font-medium text-white bn-text">মার্ন স্ট্যাক লাইভ সেশন</p>
                </div>
                <div className="p-3 bg-white/5 border-l-4 border-slate-500 rounded-r-xl">
                   <p className="text-xs font-bold text-slate-400 uppercase">Tomorrow</p>
                   <p className="text-sm font-medium text-white/80 bn-text">প্রজেক্ট রিভিউ</p>
                </div>
             </div>
          </div>

          {/* Job Board Promo */}
          <div className="relative glass p-6 rounded-3xl overflow-hidden group">
            <div className="relative z-10 space-y-4">
              <h4 className="text-xl font-bold text-white bn-text tracking-tight">জব বোর্ড</h4>
              <p className="text-xs text-slate-400 bn-text leading-relaxed">আপনার স্কিল অনুযায়ী নতুন জবে অ্যাপ্লাই করুন একদম ফ্রিতে।</p>
              <button className="w-full py-3 bg-white/5 hover:bg-primary hover:text-dark font-bold rounded-xl transition-all bn-text text-sm border border-white/10">অন্বেষণ করুন</button>
            </div>
            <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-primary/10 rounded-full blur-2xl group-hover:scale-150 transition-transform"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
