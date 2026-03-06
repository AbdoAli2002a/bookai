import React, { useState } from 'react';
import { getBooks, addBook, deleteBook } from '../dataStore';
import { Book } from '../types';

export function AdminPanelPage() {
    const [books, setBooks] = useState(getBooks());
    const [isAdding, setIsAdding] = useState(false);
    const [newBook, setNewBook] = useState({
        title: '', author: '', subject: '', major: '', college: '',
        isbn: '', year: 2024, edition: 'الأولى', wing: 'A', shelf: '1',
        description: '', keywords: [] as string[], status: 'available' as any
    });

    const handleAdd = (e: React.FormEvent) => {
        e.preventDefault();
        addBook(newBook);
        setBooks(getBooks());
        setIsAdding(false);
    };

    const handleDelete = (id: string) => {
        if (window.confirm('هل أنت متأكد من حذف هذا الكتاب؟')) {
            deleteBook(id);
            setBooks(getBooks());
        }
    };

    return (
        <div className="admin-page">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <h2 className="section-title">لوحة الإدارة والموظفين</h2>
                <button className="btn btn-primary" onClick={() => setIsAdding(true)}>إضافة كتاب جديد</button>
            </div>

            {isAdding && (
                <div className="card" style={{ marginBottom: '30px' }}>
                    <h3>إضافة كتاب جديد للمستودع</h3>
                    <form onSubmit={handleAdd} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginTop: '15px' }}>
                        <input type="text" placeholder="العنوان" required className="search-input" onChange={e => setNewBook({ ...newBook, title: e.target.value })} />
                        <input type="text" placeholder="المؤلف" required className="search-input" onChange={e => setNewBook({ ...newBook, author: e.target.value })} />
                        <input type="text" placeholder="ISBN" required className="search-input" onChange={e => setNewBook({ ...newBook, isbn: e.target.value })} />
                        <input type="text" placeholder="التخصص" required className="search-input" onChange={e => setNewBook({ ...newBook, major: e.target.value })} />
                        <textarea placeholder="الوصف" style={{ gridColumn: 'span 2' }} className="search-input" onChange={e => setNewBook({ ...newBook, description: e.target.value })}></textarea>
                        <button type="submit" className="btn btn-primary">حفظ الكتاب</button>
                        <button type="button" className="btn btn-secondary" onClick={() => setIsAdding(false)}>إلغاء</button>
                    </form>
                </div>
            )}

            <div className="card">
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'right' }}>
                    <thead>
                        <tr style={{ borderBottom: '2px solid #eee' }}>
                            <th style={{ padding: '10px' }}>العنوان</th>
                            <th style={{ padding: '10px' }}>المؤلف</th>
                            <th style={{ padding: '10px' }}>الحالة</th>
                            <th style={{ padding: '10px' }}>الإجراءات</th>
                        </tr>
                    </thead>
                    <tbody>
                        {books.map(book => (
                            <tr key={book.id} style={{ borderBottom: '1px solid #eee' }}>
                                <td style={{ padding: '10px' }}>{book.title}</td>
                                <td style={{ padding: '10px' }}>{book.author}</td>
                                <td style={{ padding: '10px' }}>
                                    <span className={`status-badge status-${book.status.replace('_', '-')}`}>
                                        {book.status === 'available' ? 'متوفر' :
                                            book.status === 'borrowed' ? 'مستعار' :
                                                book.status === 'in_library' ? 'للاستخدام الداخلي' : 'مفقود'}
                                    </span>
                                </td>
                                <td style={{ padding: '10px' }}>
                                    <button onClick={() => handleDelete(book.id)} className="btn btn-sm" style={{ color: 'red' }}>حذف</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
