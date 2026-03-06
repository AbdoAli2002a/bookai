import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getBook, reserveBook, getCurrentUser } from '../dataStore';
import { Book } from '../types';

export function BookDetailsPage() {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const [book, setBook] = useState<Book | null>(null);
    const [message, setMessage] = useState('');

    useEffect(() => {
        if (id) {
            const b = getBook(id);
            setBook(b);
        }
    }, [id]);

    const handleReserve = () => {
        if (!book) return;
        const user = getCurrentUser();
        const res = reserveBook(book.id, user.id);
        if (res) {
            setMessage('تم حجز الكتاب بنجاح لمدة 24 ساعة.');
            setBook({ ...book, status: 'borrowed' });
        } else {
            setMessage('عذراً، الكتاب غير متاح حالياً للحجز.');
        }
    };

    if (!book) {
        return (
            <div className="card" style={{ textAlign: 'center', padding: '50px' }}>
                <h2>عذراً، الكتاب غير موجود</h2>
                <button onClick={() => navigate('/')} className="btn btn-primary" style={{ marginTop: '20px' }}>
                    العودة للرئيسية
                </button>
            </div>
        );
    }

    return (
        <div className="book-details">
            <button onClick={() => navigate(-1)} className="btn btn-link" style={{ marginBottom: '20px' }}>
                ← العودة للنتائج
            </button>

            <div className="card" style={{ display: 'flex', gap: '30px' }}>
                <div className="book-large-cover" style={{ width: '300px', height: '400px', background: '#eee', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <span>غلاف الكتاب</span>
                </div>

                <div className="book-full-info" style={{ flex: 1 }}>
                    <h1 style={{ color: 'var(--primary-color)', marginBottom: '10px' }}>{book.title}</h1>
                    <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)', marginBottom: '20px' }}>المؤلف: {book.author}</p>

                    <div className="detail-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginBottom: '30px' }}>
                        <div><strong>رقم ISBN:</strong> {book.isbn}</div>
                        <div><strong>سنة النشر:</strong> {book.year}</div>
                        <div><strong>الكلية:</strong> {book.college}</div>
                        <div><strong>التخصص:</strong> {book.major}</div>
                        <div><strong>الجناح:</strong> {book.wing}</div>
                        <div><strong>الرف:</strong> {book.shelf}</div>
                    </div>

                    <div style={{ padding: '20px', background: '#f9f9f9', borderRadius: '5px', marginBottom: '20px' }}>
                        <h3>الوصف</h3>
                        <p>{book.description}</p>
                    </div>

                    {message && <div style={{ padding: '10px', background: '#d4edda', color: '#155724', borderRadius: '5px', marginBottom: '20px' }}>{message}</div>}

                    <div className="actions">
                        {book.status === 'available' ? (
                            <button onClick={handleReserve} className="btn btn-primary" style={{ padding: '12px 30px', fontSize: '1.1rem' }}>حجز الكتاب</button>
                        ) : (
                            <button disabled className="btn btn-secondary" style={{ opacity: 0.5 }}>الكتاب غير متاح حالياً</button>
                        )}

                        {book.digitalUrl && book.digitalUrl !== '#' && (
                            <a href={book.digitalUrl} className="btn btn-secondary" style={{ marginRight: '10px' }}>قراءة النسخة الرقمية</a>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
