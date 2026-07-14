import { useState } from 'react';
import { availableSlots } from '../../data/mockData';
import { Calendar, Clock, MapPin, Check, X } from 'lucide-react';

export default function AppointmentBooking() {
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [showConfirm, setShowConfirm] = useState(false);
  const [booked, setBooked] = useState(false);

  // Build calendar for July 2026
  const year = 2026, month = 6; // 0-indexed
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const cells = [];
  for (let i = 0; i < firstDay; i++) cells.push({ day: null });
  for (let d = 1; d <= daysInMonth; d++) {
    const dateStr = `2026-07-${String(d).padStart(2, '0')}`;
    const slotData = availableSlots.find(s => s.date === dateStr);
    cells.push({ day: d, date: dateStr, available: !!slotData, slots: slotData?.slots || [], isToday: d === 14 });
  }

  const selectedSlots = selectedDate ? (availableSlots.find(s => s.date === selectedDate)?.slots || []) : [];

  if (booked) {
    return (
      <div style={{ maxWidth: 600, margin: '0 auto', padding: 'var(--space-8)' }}>
        <div className="card">
          <div className="card-body">
            <div className="success-screen">
              <div className="success-icon"><Check size={36} /></div>
              <h2>Appointment Booked!</h2>
              <p>Your appointment has been confirmed.</p>
              <div className="info-grid" style={{ textAlign: 'left', marginTop: 'var(--space-5)', gridTemplateColumns: '1fr' }}>
                <div className="info-item"><label>Date</label><span>{selectedDate}</span></div>
                <div className="info-item"><label>Time</label><span>{selectedSlot}</span></div>
                <div className="info-item"><label>Office</label><span>Land Registry, Block A, Independence Way, Kaduna</span></div>
                <div className="info-item"><label>Reference</label><span>APT-003</span></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: 900, margin: '0 auto', padding: 'var(--space-8)' }}>
      <h1 style={{ fontSize: 'var(--font-size-2xl)', marginBottom: 'var(--space-2)' }}>Book an Appointment</h1>
      <p style={{ color: 'var(--color-text-secondary)', marginBottom: 'var(--space-6)' }}>Select an available date and time to visit the office</p>

      <div className="grid-2">
        {/* Calendar */}
        <div className="card">
          <div className="card-header">
            <h3><Calendar size={16} style={{ marginRight: 6, verticalAlign: -2 }} />July 2026</h3>
          </div>
          <div className="card-body">
            <div className="calendar-grid">
              {dayNames.map(d => <div key={d} className="calendar-header-cell">{d}</div>)}
              {cells.map((cell, i) => (
                <div
                  key={i}
                  className={`calendar-cell ${!cell.day ? 'empty' : cell.available ? 'available' : 'disabled'} ${cell.isToday ? 'today' : ''} ${selectedDate === cell.date ? 'available' : ''}`}
                  style={selectedDate === cell.date ? { background: 'var(--color-primary)', color: '#fff' } : {}}
                  onClick={() => cell.available && setSelectedDate(cell.date)}
                >
                  {cell.day}
                </div>
              ))}
            </div>
            <div style={{ marginTop: 'var(--space-3)', display: 'flex', gap: 'var(--space-4)', fontSize: 'var(--font-size-xs)', color: 'var(--color-text-muted)' }}>
              <span>🟢 Available</span><span>⚫ Unavailable</span><span>🔵 Today</span>
            </div>
          </div>
        </div>

        {/* Time Slots */}
        <div className="card">
          <div className="card-header">
            <h3><Clock size={16} style={{ marginRight: 6, verticalAlign: -2 }} />
              {selectedDate ? `Available Slots — ${selectedDate}` : 'Select a Date'}
            </h3>
          </div>
          <div className="card-body">
            {selectedDate ? (
              <>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 'var(--space-2)', marginBottom: 'var(--space-5)' }}>
                  {selectedSlots.map((slot, i) => (
                    <button
                      key={i}
                      className={`btn ${selectedSlot === slot ? 'btn-primary' : 'btn-secondary'}`}
                      onClick={() => setSelectedSlot(slot)}
                    >
                      <Clock size={14} /> {slot}
                    </button>
                  ))}
                </div>

                <div className="form-group">
                  <label className="form-label">Purpose of Visit</label>
                  <select className="form-select">
                    <option>Document Collection</option>
                    <option>Application Inquiry</option>
                    <option>Survey Plan Collection</option>
                    <option>Payment / Revenue Query</option>
                    <option>Other</option>
                  </select>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: 'var(--space-3)', background: 'var(--color-bg)', borderRadius: 'var(--radius-md)', marginBottom: 'var(--space-4)', fontSize: 'var(--font-size-sm)' }}>
                  <MapPin size={16} style={{ color: 'var(--color-text-muted)' }} />
                  <span>Land Registry, Block A, Independence Way, Kaduna</span>
                </div>

                <button
                  className="btn btn-primary"
                  style={{ width: '100%' }}
                  disabled={!selectedSlot}
                  onClick={() => setBooked(true)}
                >
                  Confirm Appointment
                </button>
              </>
            ) : (
              <div className="empty-state" style={{ padding: 'var(--space-8) 0' }}>
                <Calendar size={40} style={{ opacity: 0.3 }} />
                <p style={{ fontSize: 'var(--font-size-sm)', marginTop: 'var(--space-2)' }}>Select a date to see available time slots</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
