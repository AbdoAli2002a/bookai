import React, { useState, useEffect } from 'react';
import { searchBooks } from '../dataStore';
import { Book } from '../types';
import { Link } from 'react-router-dom';

export function AdvancedSearchPage() {
    const [query, setQuery] = useState('');
    const [subject, setSubject] = useState('');
    const [results, setResults] = useState<Book[]>([]);

    const handleSearch = (e?: React.FormEvent) => {
        if (e) e.preventDefault();
        const books = searchBooks({ query, subject });
        setResults(books);
    };

    useEffect(() => {
        handleSearch();
    }, []);

    return (
        <div className="search-page">
            <h2 className="section-title">البحث المتقدم</h2>

            <div className="card search-container">
                <form onSubmit={handleSearch}>
                    <div className="search-input-group">
                        <input
                            type="text"
                            className="search-input"
                            placeholder="ابحث بالعنوان، المؤلف، أو الكلمات المفتاحية..."
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                        />
                        <select
                            className="search-input"
                            style={{ maxWidth: '200px' }}
                            value={subject}
                            onChange={(e) => setSubject(e.target.value)}
                        >
                            <option value="">جميع المواضيع</option>
                            <option value="الذكاء الاصطناعي">الذكاء الاصطناعي</option>
                            <option value="بيوفيزياء">بيوفيزياء</option>
                        </select>
                        <button type="submit" className="btn btn-secondary">بحث</button>
                    </div>
                </form>
            </div>

            <div className="results-info">
                <p>تم العثور على {results.length} كتاب</p>
            </div>

            <div className="book-grid">
                {results.map((book) => (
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
                                <Link to={`/books/${book.id}`} className="btn btn-primary">عرض</Link>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
