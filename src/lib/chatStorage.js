// Local demo chat store.
//
// NOTE: Jobox has no backend yet, so conversations live only in the
// browser's localStorage: messages are saved per chat and survive a
// refresh, but they are never sent anywhere and the other side never
// replies. Real messaging requires a backend (and a websocket/polling
// channel) — swap the storage functions below for API calls then.
//
// Every function takes a Web Storage-like object (`localStorage` in the
// app, a fake in tests), mirroring src/lib/authStorage.js.

export const CHATS_KEY = 'jobox_chats';

// Seed conversations shown on first visit, before anything is stored.
// Each chat carries its own message history.
const DEFAULT_CHATS = [
  {
    id: 1,
    name: 'מעסיק א׳ - חברת טכנולוגיה',
    lastMessage: 'מעוניינים לקבוע ראיון טלפוני',
    timestamp: '10:30',
    unread: 2,
    isOnline: true,
    avatar: null,
    type: 'employer',
    messages: [
      {
        id: 1,
        sender: 'other',
        content: 'שלום! ראיתי את הפרופיל שלך ואני מעוניין לדבר איתך על תפקיד בחברה שלנו',
        timestamp: '09:30',
        type: 'text',
      },
      {
        id: 2,
        sender: 'me',
        content: 'שלום! אשמח לשמוע פרטים נוספים על התפקיד',
        timestamp: '09:35',
        type: 'text',
      },
      {
        id: 3,
        sender: 'other',
        content: 'מדובר על תפקיד Senior Full Stack Developer בצוות של 8 מפתחים. העבודה היברידית - 3 ימים במשרד ו-2 מהבית',
        timestamp: '09:40',
        type: 'text',
      },
      {
        id: 4,
        sender: 'me',
        content: 'נשמע מעניין! מה הטכנולוגיות שאתם עובדים איתן?',
        timestamp: '09:42',
        type: 'text',
      },
      {
        id: 5,
        sender: 'other',
        content: 'אנחנו עובדים עם React, Node.js, TypeScript, AWS ו-MongoDB. בדיוק הטכנולוגיות שראיתי שיש לך ניסיון איתן',
        timestamp: '09:45',
        type: 'text',
      },
      {
        id: 6,
        sender: 'me',
        content: 'מושלם! אני אשמח לקבוע ראיון',
        timestamp: '09:47',
        type: 'text',
      },
      {
        id: 7,
        sender: 'other',
        content: 'מעולה! מעוניינים לקבוע ראיון טלפוני השבוע?',
        timestamp: '10:30',
        type: 'text',
      },
    ],
  },
  {
    id: 2,
    name: 'מעסיק ב׳ - סטארט-אפ',
    lastMessage: 'תודה על השליחה של הקורות חיים',
    timestamp: 'אתמול',
    unread: 0,
    isOnline: false,
    avatar: null,
    type: 'employer',
    messages: [
      {
        id: 1,
        sender: 'me',
        content: 'שלום, שלחתי את הקורות חיים שלי לתפקיד המפתח/ת. אשמח לשמוע אם יש התאמה',
        timestamp: 'אתמול',
        type: 'text',
      },
      {
        id: 2,
        sender: 'other',
        content: 'תודה על השליחה של הקורות חיים',
        timestamp: 'אתמול',
        type: 'text',
      },
    ],
  },
  {
    id: 3,
    name: 'מועמד ג׳',
    lastMessage: 'מתי נוכל לדבר?',
    timestamp: '15:45',
    unread: 1,
    isOnline: true,
    avatar: null,
    type: 'candidate',
    messages: [
      {
        id: 1,
        sender: 'other',
        content: 'שלום, ראיתי את המשרה שפרסמתם ואני מעוניין בפרטים נוספים',
        timestamp: '15:40',
        type: 'text',
      },
      {
        id: 2,
        sender: 'other',
        content: 'מתי נוכל לדבר?',
        timestamp: '15:45',
        type: 'text',
      },
    ],
  },
];

// Fresh deep copy so callers can never mutate the seed data.
export function createDefaultChats() {
  return JSON.parse(JSON.stringify(DEFAULT_CHATS));
}

const isValidChat = (chat) =>
  chat !== null &&
  typeof chat === 'object' &&
  'id' in chat &&
  Array.isArray(chat.messages);

export function loadChats(storage) {
  try {
    const parsed = JSON.parse(storage.getItem(CHATS_KEY) || 'null');
    if (Array.isArray(parsed) && parsed.length > 0 && parsed.every(isValidChat)) {
      return parsed;
    }
  } catch {
    // Corrupt stored value — fall through to the seed conversations.
  }
  return createDefaultChats();
}

export function saveChats(storage, chats) {
  storage.setItem(CHATS_KEY, JSON.stringify(chats));
}

const formatTime = (date) =>
  `${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;

// Pure transform: returns a new chats array with `content` appended to
// the given chat (and its preview/timestamp updated). Empty content or
// an unknown chat id returns the input unchanged.
export function appendMessage(chats, chatId, content, now = new Date()) {
  const text = (content || '').trim();
  if (!text || !chats.some((chat) => chat.id === chatId)) {
    return chats;
  }

  const timestamp = formatTime(now);
  return chats.map((chat) => {
    if (chat.id !== chatId) return chat;
    const message = {
      id: `${chatId}-${now.getTime()}-${chat.messages.length}`,
      sender: 'me',
      content: text,
      timestamp,
      type: 'text',
    };
    return {
      ...chat,
      messages: [...chat.messages, message],
      lastMessage: text,
      timestamp,
    };
  });
}

// Pure transform: returns a new chats array with the given chat's
// unread counter reset. Unknown chat id returns the input unchanged.
export function withChatRead(chats, chatId) {
  if (!chats.some((chat) => chat.id === chatId)) {
    return chats;
  }
  return chats.map((chat) =>
    chat.id === chatId ? { ...chat, unread: 0 } : chat
  );
}

// Append a message to a chat and persist the result. Returns the
// updated chats array (unchanged when the message is empty or the
// chat does not exist).
export function addMessage(storage, chatId, content, now = new Date()) {
  const chats = loadChats(storage);
  const updated = appendMessage(chats, chatId, content, now);
  if (updated !== chats) {
    saveChats(storage, updated);
  }
  return updated;
}

// Mark a chat as read (unread counter back to 0) and persist the
// result. Returns the updated chats array.
export function markChatAsRead(storage, chatId) {
  const chats = loadChats(storage);
  const updated = withChatRead(chats, chatId);
  if (updated !== chats) {
    saveChats(storage, updated);
  }
  return updated;
}

// Blocked conversations, persisted separately from the chats themselves
// so blocking never rewrites message history. Local-only, like the
// rest of this demo store: blocking disables the composer for that
// chat on this device; a backend would enforce it server-side.
export const BLOCKED_CHATS_KEY = 'jobox_blocked_chats';

export function loadBlockedChatIds(storage) {
  try {
    const parsed = JSON.parse(storage.getItem(BLOCKED_CHATS_KEY) || 'null');
    if (Array.isArray(parsed)) {
      return parsed.filter(
        (id) => typeof id === 'number' || typeof id === 'string'
      );
    }
  } catch {
    // Corrupt stored value — treat as "nothing blocked".
  }
  return [];
}

// Block or unblock a chat and persist the result. Returns the updated
// list of blocked chat ids (no duplicates).
export function setChatBlocked(storage, chatId, blocked) {
  const current = loadBlockedChatIds(storage);
  const updated = blocked
    ? current.includes(chatId)
      ? current
      : [...current, chatId]
    : current.filter((id) => id !== chatId);
  storage.setItem(BLOCKED_CHATS_KEY, JSON.stringify(updated));
  return updated;
}
