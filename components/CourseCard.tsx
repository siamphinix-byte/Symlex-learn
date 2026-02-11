
import React from 'react';
import { Course } from '../types';
import { Link } from 'react-router-dom';

interface CourseCardProps {
  course: Course;
}

const CourseCard: React.FC<CourseCardProps> = ({ course }) => {
  return (
    <div className="bg-white border border-slate-200 rounded-3xl overflow-hidden flex flex-col h-full transition-all course-card-shadow group">
      {/* Thumbnail */}
      <div className="relative aspect-[16/9] overflow-hidden">
        <img src={course.thumbnail} alt={course.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
        {course.isLive && (
          <div className="absolute top-4 left-4 flex items-center space-x-2 bg-red-500 text-white text-[10px] font-bold px-2 py-1 rounded-lg uppercase tracking-wider shadow-lg">
            <span className="live-dot"></span>
            <span>Live Class</span>
          </div>
        )}
        <div className="absolute bottom-4 right-4 bg-black/60 backdrop-blur-md text-white px-2 py-1 rounded-lg text-[10px] font-bold">
          {course.duration}
        </div>
      </div>

      <div className="p-6 flex flex-col flex-grow">
        {/* Course Info Header */}
        <div className="flex items-center space-x-2 mb-3">
           <div className="w-2 h-2 rounded-full bg-primary"></div>
           <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{course.category}</span>
        </div>
        
        <h3 className="text-xl font-bold text-slate-900 mb-3 leading-tight group-hover:text-primary transition-colors line-clamp-2">
          {course.title}
        </h3>
        
        {/* Additional Stats */}
        <div className="grid grid-cols-2 gap-2 mb-4">
           <div className="flex items-center space-x-2 text-slate-500">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
              </svg>
              <span className="text-[11px] font-bold bn-text">২২ সিট বাকি</span>
           </div>
           <div className="flex items-center space-x-2 text-slate-500">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4 text-red-400">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="text-[11px] font-bold bn-text">১৭ দিন বাকি</span>
           </div>
        </div>
        
        <div className="mt-auto space-y-4">
           <div className="flex items-center justify-between border-t border-slate-50 pt-4">
              <div className="flex flex-col">
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-tight">Price</span>
                <div className="flex items-baseline space-x-2">
                   <span className="text-xl font-black text-slate-900">৳{course.price.toLocaleString()}</span>
                   {course.oldPrice && <span className="text-xs text-slate-400 line-through">৳{course.oldPrice.toLocaleString()}</span>}
                </div>
              </div>
              <div className="flex -space-x-2">
                {[1,2,3].map(i => (
                  <img key={i} src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${course.id + i}`} className="w-6 h-6 rounded-full border-2 border-white bg-slate-100" />
                ))}
              </div>
           </div>
           
           <Link 
             to={`/course/${course.id}`}
             className="w-full bg-slate-50 hover:bg-primary hover:text-dark text-slate-700 font-bold py-3 rounded-2xl text-sm transition-all flex items-center justify-center space-x-2 bn-text group-hover:bg-primary group-hover:text-dark"
           >
             <span>বিস্তারিত দেখি</span>
             <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor" className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform">
               <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
             </svg>
           </Link>
        </div>
      </div>
    </div>
  );
};

export default CourseCard;
