import React from 'react';
import { getCurrentUser, getLoansForUser, getReservationsForUser, getBook } from '../dataStore';

export function UserDashboardPage() {
    const user = getCurrentUser();
    const loans = getLoansForUser(user.id);
    const reservations = getReservationsForUser(user.id);

    return (
        <div className="dashboard">
            <h2 className="section-title">حسابي الشخصي</h2>

            <div className="card user-info">
                <h3>{user.name}</h3>
                <p>الرقم الجامعي: {user.universityId}</p>
                <p>نوع الحساب: {user.role === 'student' ? 'طالب' : 'عضو هيئة تدريس'}</p>
                <p>الغرامات المترتبة: {user.fines} ريال</p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px', marginTop: '30px' }}>
                <section>
                    <h3 className="section-title">كتبي المستعارة حالياً</h3>
                    <div className="card">
                        {loans.length === 0 ? (
                            <p>لا توجد كتب مستعارة حالياً.</p>
                        ) : (
                            <ul style={{ listStyle: 'none' }}>
                                {loans.map(loan => (
                                    <li key={loan.id} style={{ padding: '10px 0', borderBottom: '1px solid #eee' }}>
                                        <strong>{getBook(loan.bookId)?.title}</strong>
                                        <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>تاريخ الإرجاع: {new Date(loan.dueAt).toLocaleDateString('ar-SA')}</div>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>
                </section>

                <section>
                    <h3 className="section-title">الحجوزات النشطة</h3>
                    <div className="card">
                        {reservations.length === 0 ? (
                            <p>لا توجد حجوزات نشطة.</p>
                        ) : (
                            <ul style={{ listStyle: 'none' }}>
                                {reservations.map(res => (
                                    <li key={res.id} style={{ padding: '10px 0', borderBottom: '1px solid #eee' }}>
                                        <strong>{getBook(res.bookId)?.title}</strong>
                                        <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>تنتهي الصلاحية: {new Date(res.expiresAt).toLocaleString('ar-SA')}</div>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>
                </section>
            </div>
        </div>
    );
}
