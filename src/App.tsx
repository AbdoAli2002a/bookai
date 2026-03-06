import { Routes, Route, Navigate, Link } from 'react-router-dom';
import { HomePage } from './pages/HomePage';
import { AdvancedSearchPage } from './pages/AdvancedSearchPage';
import { BookDetailsPage } from './pages/BookDetailsPage';
import { UserDashboardPage } from './pages/UserDashboardPage';
import { AdminPanelPage } from './pages/AdminPanelPage';

export function App() {
  return (
    <div className="app" dir="rtl">
      <header className="app-header">
        <div className="container header-content">
          <h1 className="logo">مكتبة الكلية</h1>
          <nav className="nav">
            <Link to="/">الرئيسية</Link>
            <Link to="/search">بحث متقدم</Link>
            <Link to="/dashboard">حسابي</Link>
            <Link to="/admin">لوحة الموظفين</Link>
          </nav>
        </div>
      </header>
      <main className="app-main">
        <div className="container">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/search" element={<AdvancedSearchPage />} />
            <Route path="/books/:id" element={<BookDetailsPage />} />
            <Route path="/dashboard" element={<UserDashboardPage />} />
            <Route path="/admin" element={<AdminPanelPage />} />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </div>
      </main>
      <footer className="app-footer">
        <div className="container">
          <p>© {new Date().getFullYear()} مكتبة الكلية - جميع الحقوق محفوظة</p>
        </div>
      </footer>
    </div>
  );
}

