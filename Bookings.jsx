import React, { useMemo, useState } from 'react';
import { createBooking, listBookings, setBookingStatus } from './storage';

export default function Bookings({ role, spaces }) {
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [spaceId, setSpaceId] = useState(spaces?.[0]?.id || '');
  const [refresh, setRefresh] = useState(0);

  const selectedSpace = useMemo(() => spaces.find(s => s.id === spaceId), [spaces, spaceId]);
  const bookings = useMemo(() => listBookings(role), [role, refresh]);

  const submit = () => {
    if (!selectedSpace) return alert('Choose a space');
    if (!from || !to) return alert('Choose dates');
    createBooking({ space: selectedSpace, from, to });
    setFrom('');
    setTo('');
    setRefresh(x => x + 1);
  };

  return (
    <div style={{ display: 'grid', gap: 16 }}>
      {role === 'client' && (
        <div style={{ padding: 16, border: '1px solid var(--border)', borderRadius: 12, background: 'var(--bg-card)' }}>
          <h3 style={{ marginTop: 0, color: 'var(--cream)' }}>Créer une réservation</h3>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 140px', gap: 10 }}>
            <select value={spaceId} onChange={(e) => setSpaceId(e.target.value)} style={{ padding: 10, borderRadius: 10 }}>
              {spaces.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name} — {s.city}
                </option>
              ))}
            </select>

            <input type="date" value={from} onChange={(e) => setFrom(e.target.value)} style={{ padding: 10, borderRadius: 10 }} />
            <input type="date" value={to} onChange={(e) => setTo(e.target.value)} style={{ padding: 10, borderRadius: 10 }} />

            <button
              onClick={submit}
              style={{ background: '#d97706', color: '#fff', border: 'none', borderRadius: 10, cursor: 'pointer', fontWeight: 700 }}
            >
              Réserver
            </button>
          </div>
        </div>
      )}

      <div style={{ padding: 16, border: '1px solid var(--border)', borderRadius: 12, background: 'var(--bg-card)' }}>
        <h3 style={{ marginTop: 0, color: 'var(--cream)' }}>{role === 'worker' ? 'Réservations (Pro)' : 'Mes réservations'}</h3>

        {bookings.length === 0 ? (
          <p style={{ color: 'var(--muted)' }}>Aucune réservation.</p>
        ) : (
          <div style={{ display: 'grid', gap: 10 }}>
            {bookings.map((b) => (
              <div key={b.id} style={{ border: '1px solid var(--border)', borderRadius: 12, padding: 12 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12 }}>
                  <div>
                    <div style={{ color: 'var(--cream)', fontWeight: 800 }}>{b.spaceName}</div>
                    <div style={{ color: 'var(--muted)', fontSize: 13 }}>{b.city} · {b.type}</div>
                    <div style={{ color: 'var(--muted)', fontSize: 13 }}>{b.from} → {b.to}</div>
                  </div>

                  <div style={{ textAlign: 'right' }}>
                    <div style={{ color: '#d97706', fontWeight: 800 }}>{b.price}DT/jour</div>
                    <div style={{ color: 'var(--muted)' }}>Status: {b.status}</div>

                    {role === 'worker' && (
                      <div style={{ marginTop: 8, display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
                        <button onClick={() => { setBookingStatus(b.id, 'confirmed'); setRefresh(x => x + 1); }} style={{ padding: '6px 10px' }}>
                          Confirm
                        </button>
                        <button onClick={() => { setBookingStatus(b.id, 'cancelled'); setRefresh(x => x + 1); }} style={{ padding: '6px 10px' }}>
                          Cancel
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}