const K_BOOKINGS = 'cowork_bookings_v1';
const K_THREADS = 'cowork_threads_v1';
const K_MESSAGES = 'cowork_messages_v1';

function read(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}
function write(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

// ---------- BOOKINGS ----------
export function listBookings(role = 'client') {
  const all = read(K_BOOKINGS, []);
  return role === 'worker' ? all : all.filter(b => b.clientName === 'Client');
}

export function createBooking({ space, from, to }) {
  const all = read(K_BOOKINGS, []);
  const booking = {
    id: String(Date.now()),
    spaceId: space.id,
    spaceName: space.name,
    city: space.city,
    type: space.type,
    price: space.price,
    from,
    to,
    status: 'pending',
    clientName: 'Client',
    createdAt: new Date().toISOString(),
  };
  write(K_BOOKINGS, [booking, ...all]);
  return booking;
}

export function setBookingStatus(bookingId, status) {
  const all = read(K_BOOKINGS, []);
  write(K_BOOKINGS, all.map(b => (b.id === bookingId ? { ...b, status } : b)));
}

// ---------- CHAT ----------
export function ensureSeedChat() {
  const threads = read(K_THREADS, []);
  if (threads.length > 0) return;

  const seed = [{ id: 't1', title: 'Support Cowork (Worker)', last: 'Bienvenue 👋', updatedAt: Date.now() }];
  write(K_THREADS, seed);

  const msgMap = {
    t1: [{ id: 'm1', from: 'worker', text: 'Bienvenue 👋', time: '09:00' }],
  };
  write(K_MESSAGES, msgMap);
}

export function listThreads() {
  ensureSeedChat();
  return read(K_THREADS, []);
}

export function listMessages(threadId) {
  const map = read(K_MESSAGES, {});
  return map[threadId] || [];
}

export function sendMessage(threadId, from, text) {
  const map = read(K_MESSAGES, {});
  const list = map[threadId] || [];

  const msg = {
    id: String(Date.now()),
    from,
    text,
    time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
  };

  const updated = [...list, msg];
  map[threadId] = updated;
  write(K_MESSAGES, map);

  const threads = read(K_THREADS, []);
  write(
    K_THREADS,
    threads.map(t => (t.id === threadId ? { ...t, last: text, updatedAt: Date.now() } : t))
  );

  return msg;
}