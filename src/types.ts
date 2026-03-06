export type AvailabilityStatus =
  | 'available'
  | 'borrowed'
  | 'in_library'
  | 'lost';

export interface Book {
  id: string;
  title: string;
  author: string;
  translator?: string;
  year: number;
  edition: string;
  isbn: string;
  college: string;
  major: string;
  subject: string;
  wing: string;
  shelf: string;
  status: AvailabilityStatus;
  digitalUrl?: string;
  description: string;
  keywords: string[];
  coverUrl?: string;
  createdAt: string;
  borrowCount: number;
}

export interface User {
  id: string;
  name: string;
  role: 'student' | 'faculty' | 'admin';
  universityId: string;
  active: boolean;
  fines: number;
}

export interface Loan {
  id: string;
  bookId: string;
  userId: string;
  borrowedAt: string;
  dueAt: string;
  returnedAt?: string;
}

export interface Reservation {
  id: string;
  bookId: string;
  userId: string;
  reservedAt: string;
  expiresAt: string;
  claimed: boolean;
}

export interface Review {
  id: string;
  bookId: string;
  userId: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface Suggestion {
  id: string;
  userId: string;
  title: string;
  author: string;
  notes?: string;
  createdAt: string;
  status: 'pending' | 'accepted' | 'rejected';
}

