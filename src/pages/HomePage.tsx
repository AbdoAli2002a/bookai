import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getNewArrivals, getMostBorrowed } from '../dataStore';
import { Book } from '../types';

export function HomePage() {
    const [newArrivals, setNewArrivals] = useState<Book[]>([]);
    const [popularBooks, setPopularBooks] = useState<Book[]>([]);

    useEffect(() => {
        setNewArrivals(getNewArrivals(4));
        setPopularBooks(getMostBorrowed(4));
    }, []);

    const renderBookCard = (book: Book) => (
        <div key={book.id} className="book-card">
            <div className="book-cover">
                <span>{book.title}</span>
            </div>
            <div className="book-info">
                <h3 className="book-title">{book.title}</h3>
                <p className="book-author">{book.author}</p>
                <div className="book-meta">
                    <span className={`status-badge status-${book.status.replace('_', '-')}`}>
                        {book.status === 'available' ? 'متوفر' :
                            book.status === 'borrowed' ? 'مستعار' :
                                book.status === 'in_library' ? 'للاستخدام الداخلي' : 'مفقود'}
                    </span>
                    <Link to={`/books/${book.id}`} className="btn btn-primary btn-sm">التفاصيل</Link>
                </div>
            </div>
        </div>
    );

    return (
        <div className="home-page">
            <section className="hero card">
                <h1>مرحباً بك في المكتبة الرقمية المتطورة</h1>
                <p>ابحث عن الكتب، تصفح الأقسام، وادر استعاراتك بسهولة.</p>
                <div style={{ marginTop: '20px' }}>
                    <Link to="/search" className="btn btn-primary">ابدأ البحث الآن</Link>
                </div>
            </section>

            <section className="featured-section">
                <h2 className="section-title">أحدث الكتب المضافة</h2>
                <div className="book-grid">
                    {newArrivals.map(renderBookCard)}
                </div>
            </section>

            <section className="featured-section" style={{ marginTop: '40px' }}>
                <h2 className="section-title">الأكثر استعارة</h2>
                <div className="book-grid">
                    {popularBooks.map(renderBookCard)}
                </div>
            </section>
        </div>
    );
}
