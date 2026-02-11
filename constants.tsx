
import React from 'react';

export const CATEGORIES = [
  { id: 'web', name: 'Web Development', nameBn: 'ওয়েব ডেভেলপমেন্ট', icon: '🌐' },
  { id: 'app', name: 'App Development', nameBn: 'অ্যাপ ডেভেলপমেন্ট', icon: '📱' },
  { id: 'design', name: 'UI/UX Design', nameBn: 'ইউআই/ইউএক্স ডিজাইন', icon: '🎨' },
  { id: 'marketing', name: 'Digital Marketing', nameBn: 'ডিজিটাল মার্কেটিং', icon: '📈' },
  { id: 'data', name: 'Data Science', nameBn: 'ডেটা সায়েন্স', icon: '📊' },
];

export const MOCK_COURSES = [
  {
    id: '1',
    title: 'Full Stack Web Development with MERN',
    titleBn: 'ফুল স্ট্যাক ওয়েব ডেভেলপমেন্ট (মার্ন)',
    instructorName: 'Minhazul Hasan',
    price: 8500,
    oldPrice: 12000,
    thumbnail: 'https://picsum.photos/seed/web/600/400',
    category: 'Web Development',
    level: 'Beginner',
    duration: '6 Months',
    lessons: 48,
    rating: 4.8,
    totalEnrollments: 1200,
    isLive: true,
    startDate: '15 March 2025',
    tags: ['React', 'Node', 'MongoDB']
  },
  {
    id: '2',
    title: 'Mastering App Development with Flutter',
    titleBn: 'ফ্লাটার দিয়ে অ্যাপ ডেভেলপমেন্ট আয়ত্ত করুন',
    instructorName: 'Abu Hasan',
    price: 7200,
    oldPrice: 10000,
    thumbnail: 'https://picsum.photos/seed/flutter/600/400',
    category: 'App Development',
    level: 'Intermediate',
    duration: '4 Months',
    lessons: 36,
    rating: 4.9,
    totalEnrollments: 850,
    isLive: false,
    tags: ['Flutter', 'Dart', 'Firebase']
  },
  {
    id: '3',
    title: 'UI/UX Design for Modern Products',
    titleBn: 'আধুনিক পণ্যের জন্য ইউআই/ইউএক্স ডিজাইন',
    instructorName: 'Shafayet Rana',
    price: 5500,
    oldPrice: 8000,
    thumbnail: 'https://picsum.photos/seed/design/600/400',
    category: 'UI/UX Design',
    level: 'Beginner',
    duration: '3 Months',
    lessons: 24,
    rating: 4.7,
    totalEnrollments: 2300,
    isLive: true,
    startDate: '20 March 2025',
    tags: ['Figma', 'Adobe XD']
  }
];
