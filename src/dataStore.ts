import { Book, Loan, Reservation, Review, Suggestion, User } from './types';

// Simple in-memory store backed by localStorage to simulate a backend

const STORAGE_KEY = 'college-library-data-v1';

interface DataState {
  books: Book[];
  users: User[];
  loans: Loan[];
  reservations: Reservation[];
  reviews: Review[];
  suggestions: Suggestion[];
}

function getInitialData(): DataState {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (raw) {
    try {
      return JSON.parse(raw) as DataState;
    } catch {
      // ignore and fall back
    }
  }

  const now = new Date().toISOString();

  const demoBooks: Book[] = [
    {
      id: '1',
      title: 'مقدمة في الذكاء الاصطناعي',
      author: 'أحمد علي',
      year: 2023,
      edition: 'الطبعة الأولى',
      isbn: '978-3-16-148410-0',
      college: 'كلية الحاسبات',
      major: 'هندسة البرمجيات',
      subject: 'الذكاء الاصطناعي',
      wing: 'A',
      shelf: '3',
      status: 'available',
      digitalUrl: '#',
      description:
        'كتاب تمهيدي يشرح مفاهيم الذكاء الاصطناعي وتطبيقاته في الأنظمة الحديثة.',
      keywords: ['ذكاء اصطناعي', 'تعلم آلي', 'برمجة'],
      coverUrl: '',
      createdAt: now,
      borrowCount: 15
    },
    {
      id: '2',
      title: 'أساسيات بيولوجيا الإشعاع',
      author: 'سارة محمد',
      year: 2021,
      edition: 'الطبعة الثانية',
      isbn: '978-1-23-456789-7',
      college: 'كلية العلوم',
      major: 'الفيزياء الحيوية',
      subject: 'بيوفيزياء',
      wing: 'B',
      shelf: '5',
      status: 'in_library',
      description:
        'مرجع أساسي يغطي تأثير الإشعاع على الأنظمة الحيوية والتطبيقات الطبية.',
      keywords: ['فيزياء حيوية', 'إشعاع', 'طب نووي'],
      coverUrl: '',
      createdAt: now,
      borrowCount: 9
    }
  ];

  const demoUsers: User[] = [
    {
      id: 'u1',
      name: 'طالب تجريبي',
      role: 'student',
      universityId: '20210001',
      active: true,
      fines: 0
    },
    {
      id: 'admin1',
      name: 'أمين المكتبة',
      role: 'admin',
      universityId: 'LIB-001',
      active: true,
      fines: 0
    }
  ];

  const data: DataState = {
    books: demoBooks,
    users: demoUsers,
    loans: [],
    reservations: [],
    reviews: [],
    suggestions: []
  };

  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  return data;
}

let state: DataState | null = null;

function load(): DataState {
  if (!state) {
    state = getInitialData();
  }
  return state;
}

function save() {
  if (state) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }
}

export function getBooks() {
  return load().books;
}

export function getBook(id: string) {
  return load().books.find((b) => b.id === id) ?? null;
}

export function getNewArrivals(limit = 6) {
  return [...getBooks()]
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .slice(0, limit);
}

export function getMostBorrowed(limit = 6) {
  return [...getBooks()]
    .sort((a, b) => b.borrowCount - a.borrowCount)
    .slice(0, limit);
}

export function searchBooks(params: {
  query?: string;
  subject?: string;
  major?: string;
  status?: string;
  yearFrom?: number;
}) {
  const { query, subject, major, status, yearFrom } = params;
  return getBooks().filter((b) => {
    if (query) {
      const q = query.toLowerCase();
      const text =
        (b.title + b.author + (b.translator ?? '') + b.keywords.join(' ')).toLowerCase();
      if (!text.includes(q)) return false;
    }
    if (subject && b.subject !== subject) return false;
    if (major && b.major !== major) return false;
    if (status && b.status !== status) return false;
    if (yearFrom && b.year < yearFrom) return false;
    return true;
  });
}

export function getCurrentUser(): User {
  // For demo purposes, always return first student
  const user = load().users[0];
  return user;
}

export function getLoansForUser(userId: string) {
  return load().loans.filter((l) => l.userId === userId);
}

export function getReservationsForUser(userId: string) {
  const now = new Date();
  const data = load();
  const expiredReservations = data.reservations.filter((r) => {
    const exp = new Date(r.expiresAt);
    return exp <= now && !r.claimed;
  });

  if (expiredReservations.length > 0) {
    expiredReservations.forEach((r) => {
      const book = data.books.find((b) => b.id === r.bookId);
      if (book && book.status === 'borrowed') {
        book.status = 'available';
      }
    });
    data.reservations = data.reservations.filter((r) => {
      const exp = new Date(r.expiresAt);
      return exp > now && !r.claimed;
    });
    save();
  }
  return data.reservations.filter((r) => r.userId === userId);
}

export function reserveBook(bookId: string, userId: string): Reservation | null {
  const data = load();
  const book = data.books.find((b) => b.id === bookId);
  if (!book || book.status !== 'available') return null;

  const now = new Date();
  const expires = new Date(now.getTime() + 24 * 60 * 60 * 1000);

  const reservation: Reservation = {
    id: `res-${Date.now()}`,
    bookId,
    userId,
    reservedAt: now.toISOString(),
    expiresAt: expires.toISOString(),
    claimed: false
  };

  data.reservations.push(reservation);
  book.status = 'borrowed';
  save();
  return reservation;
}

export function addReview(
  bookId: string,
  userId: string,
  rating: number,
  comment: string
): Review {
  const data = load();
  const review: Review = {
    id: `rev-${Date.now()}`,
    bookId,
    userId,
    rating,
    comment,
    createdAt: new Date().toISOString()
  };
  data.reviews.push(review);
  save();
  return review;
}

export function getReviewsForBook(bookId: string) {
  return load().reviews.filter((r) => r.bookId === bookId);
}

export function addSuggestion(input: {
  userId: string;
  title: string;
  author: string;
  notes?: string;
}): Suggestion {
  const data = load();
  const suggestion: Suggestion = {
    id: `sug-${Date.now()}`,
    userId: input.userId,
    title: input.title,
    author: input.author,
    notes: input.notes,
    createdAt: new Date().toISOString(),
    status: 'pending'
  };
  data.suggestions.push(suggestion);
  save();
  return suggestion;
}

export function getSuggestions() {
  return load().suggestions;
}

// Admin utilities (simplified)

export function addBook(book: Omit<Book, 'id' | 'createdAt' | 'borrowCount'>) {
  const data = load();
  const full: Book = {
    ...book,
    id: `b-${Date.now()}`,
    createdAt: new Date().toISOString(),
    borrowCount: 0
  };
  data.books.push(full);
  save();
  return full;
}

export function updateBook(id: string, updates: Partial<Book>) {
  const data = load();
  const book = data.books.find((b) => b.id === id);
  if (!book) return null;
  Object.assign(book, updates);
  save();
  return book;
}

export function deleteBook(id: string) {
  const data = load();
  data.books = data.books.filter((b) => b.id !== id);
  save();
}

