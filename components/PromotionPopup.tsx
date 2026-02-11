
import React, { useState, useEffect } from 'react';

const PromotionPopup: React.FC = () => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      const dismissed = sessionStorage.getItem('promo-dismissed');
      if (!dismissed) setShow(true);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  if (!show) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in">
      <div className="relative w-full max-w-lg bg-white rounded-3xl overflow-hidden shadow-2xl scale-100 transition-transform">
        <button 
          onClick={() => { setShow(false); sessionStorage.setItem('promo-dismissed', 'true'); }}
          className="absolute top-4 right-4 z-10 w-10 h-10 bg-black/20 text-white rounded-full flex items-center justify-center hover:bg-black/40 transition-colors"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-6 h-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
        
        <div className="relative aspect-[4/5] overflow-hidden">
          <img 
            src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=1000&auto=format&fit=crop" 
            alt="Promotion" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-8 text-center text-white space-y-4">
             <div className="bg-primary px-4 py-2 rounded-xl text-dark font-bold text-sm mx-auto bn-text">
               স্কলারশিপ অফার চলছে!
             </div>
             <h2 className="text-3xl font-bold bn-text leading-tight">পরিবর্তনের এই উৎসবে <br/><span className="text-primary text-4xl">৩৫% পর্যন্ত ছাড়</span></h2>
             <div className="border-2 border-dashed border-white/50 p-3 rounded-xl">
               <p className="text-xs font-bold uppercase tracking-widest text-white/70 mb-1">Use Promocode</p>
               <p className="text-2xl font-black tracking-tighter text-primary">VOTE</p>
             </div>
             <button className="w-full py-4 bg-primary text-dark font-bold rounded-2xl text-lg bn-text shadow-lg shadow-primary/20 hover:scale-[1.02] transition-transform">
               এখনই এনরোল করুন
             </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PromotionPopup;
