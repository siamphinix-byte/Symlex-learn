
export enum UserRole {
  STUDENT = 'STUDENT',
  INSTRUCTOR = 'INSTRUCTOR',
  ADMIN = 'ADMIN'
}

export interface Course {
  id: string;
  title: string;
  titleBn: string;
  description: string;
  instructorName: string;
  price: number;
  oldPrice?: number;
  thumbnail: string;
  category: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  duration: string;
  lessons: number;
  rating: number;
  totalEnrollments: number;
  isLive: boolean;
  startDate?: string;
  tags: string[];
}

export interface UserProfile {
  uid: string;
  email: string | null;
  displayName: string | null;
  photoURL: string | null;
  phoneNumber?: string;
  role: UserRole;
  enrolledCourses: string[];
  points: number;
}
