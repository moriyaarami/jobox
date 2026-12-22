// Tests for the local demo chat store (src/lib/chatStorage.js).
// Run with: node --test tests/chatStorage.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';

import {
  BLOCKED_CHATS_KEY,
  CHATS_KEY,
  addMessage,
  appendMessage,
  createDefaultChats,
  loadBlockedChatIds,
  loadChats,
  markChatAsRead,
  saveChats,
  setChatBlocked,
  withChatRead,
} from '../src/lib/chatStorage.js';

// Minimal Web Storage fake, like the one authStorage tests would use.
const createFakeStorage = () => {
  const data = new Map();
  return {
    getItem: (key) => (data.has(key) ? data.get(key) : null),
    setItem: (key, value) => data.set(key, String(value)),
    removeItem: (key) => data.delete(key),
  };
};

const chatById = (chats, id) => chats.find((chat) => chat.id === id);

test('loadChats returns seed conversations with separate history per chat', () => {
  const chats = loadChats(createFakeStorage());

  assert.equal(chats.length, 3);
  const histories = chats.map((chat) =>
    chat.messages.map((message) => message.content).join('|')
  );
  assert.equal(new Set(histories).size, 3, 'each chat has its own messages');
  assert.equal(chatById(chats, 1).unread, 2);
  assert.equal(chatById(chats, 3).unread, 1);
});

test('seed data is not mutated through a loaded copy', () => {
  const first = loadChats(createFakeStorage());
  chatById(first, 1).unread = 99;
  chatById(first, 1).messages.push({ id: 'x', content: 'mutated' });

  const second = loadChats(createFakeStorage());
  assert.equal(chatById(second, 1).unread, 2);
  assert.ok(!chatById(second, 1).messages.some((m) => m.content === 'mutated'));
  assert.deepEqual(createDefaultChats(), second);
});

test('addMessage appends to the selected chat only and persists across reload', () => {
  const storage = createFakeStorage();
  const before = loadChats(storage);
  const otherCount = chatById(before, 1).messages.length;

  const updated = addMessage(storage, 2, '  שלום, מה שלומך?  ');
  const chat2 = chatById(updated, 2);
  const last = chat2.messages[chat2.messages.length - 1];

  assert.equal(last.content, 'שלום, מה שלומך?', 'content is trimmed');
  assert.equal(last.sender, 'me');
  assert.equal(chat2.lastMessage, 'שלום, מה שלומך?');
  assert.equal(
    chatById(updated, 1).messages.length,
    otherCount,
    'other chats are untouched'
  );

  // Survives a "refresh": a fresh load from the same storage sees it.
  const reloaded = loadChats(storage);
  assert.deepEqual(chatById(reloaded, 2).messages, chat2.messages);
});

test('addMessage stamps the message time and gives unique ids', () => {
  const storage = createFakeStorage();
  const now = new Date(2026, 11, 22, 9, 5);

  addMessage(storage, 1, 'הודעה ראשונה', now);
  const updated = addMessage(storage, 1, 'הודעה שנייה', now);
  const sent = chatById(updated, 1).messages.slice(-2);

  assert.equal(sent[0].timestamp, '09:05');
  assert.equal(chatById(updated, 1).timestamp, '09:05');
  assert.notEqual(sent[0].id, sent[1].id);
});

test('addMessage ignores empty content and unknown chats', () => {
  const storage = createFakeStorage();
  const before = loadChats(storage);

  assert.deepEqual(addMessage(storage, 1, '   '), before);
  assert.deepEqual(addMessage(storage, 999, 'שלום'), before);
  assert.equal(storage.getItem(CHATS_KEY), null, 'nothing was persisted');
});

test('appendMessage is pure: the input array is not modified', () => {
  const chats = createDefaultChats();
  const snapshot = JSON.parse(JSON.stringify(chats));

  const updated = appendMessage(chats, 3, 'תודה רבה!');

  assert.deepEqual(chats, snapshot);
  assert.equal(
    chatById(updated, 3).messages.length,
    chatById(snapshot, 3).messages.length + 1
  );
  assert.equal(appendMessage(chats, 3, ''), chats, 'no-op returns input');
});

test('markChatAsRead resets the unread counter and persists it', () => {
  const storage = createFakeStorage();

  const updated = markChatAsRead(storage, 1);

  assert.equal(chatById(updated, 1).unread, 0);
  assert.equal(chatById(updated, 3).unread, 1, 'other chats keep their unread');
  assert.equal(chatById(loadChats(storage), 1).unread, 0, 'survives reload');
});

test('withChatRead is pure and ignores unknown chats', () => {
  const chats = createDefaultChats();

  const updated = withChatRead(chats, 3);

  assert.equal(chatById(chats, 3).unread, 1, 'input untouched');
  assert.equal(chatById(updated, 3).unread, 0);
  assert.equal(withChatRead(chats, 999), chats, 'no-op returns input');
});

test('loadChats falls back to seed data on corrupt or invalid storage', () => {
  const storage = createFakeStorage();

  storage.setItem(CHATS_KEY, '{not json');
  assert.deepEqual(loadChats(storage), createDefaultChats());

  storage.setItem(CHATS_KEY, JSON.stringify({ nope: true }));
  assert.deepEqual(loadChats(storage), createDefaultChats());

  storage.setItem(CHATS_KEY, JSON.stringify([{ id: 1 }])); // no messages array
  assert.deepEqual(loadChats(storage), createDefaultChats());

  storage.setItem(CHATS_KEY, JSON.stringify([]));
  assert.deepEqual(loadChats(storage), createDefaultChats());
});

test('saveChats + loadChats round-trip custom conversations', () => {
  const storage = createFakeStorage();
  const custom = [
    {
      id: 'abc',
      name: 'שיחה מותאמת',
      lastMessage: 'היי',
      timestamp: '12:00',
      unread: 0,
      isOnline: false,
      avatar: null,
      type: 'candidate',
      messages: [
        { id: 1, sender: 'other', content: 'היי', timestamp: '12:00', type: 'text' },
      ],
    },
  ];

  saveChats(storage, custom);

  assert.deepEqual(loadChats(storage), custom);
});

test('blocking a chat persists and unblocking removes it', () => {
  const storage = createFakeStorage();

  assert.deepEqual(loadBlockedChatIds(storage), []);
  assert.deepEqual(setChatBlocked(storage, 1, true), [1]);
  assert.deepEqual(setChatBlocked(storage, 1, true), [1], 'no duplicates');
  assert.deepEqual(setChatBlocked(storage, 3, true), [1, 3]);
  assert.deepEqual(loadBlockedChatIds(storage), [1, 3], 'survives reload');

  assert.deepEqual(setChatBlocked(storage, 1, false), [3]);
  assert.deepEqual(loadBlockedChatIds(storage), [3]);
});

test('loadBlockedChatIds falls back to empty on corrupt storage', () => {
  const storage = createFakeStorage();

  storage.setItem(BLOCKED_CHATS_KEY, '{not json');
  assert.deepEqual(loadBlockedChatIds(storage), []);

  storage.setItem(BLOCKED_CHATS_KEY, JSON.stringify({ nope: true }));
  assert.deepEqual(loadBlockedChatIds(storage), []);

  storage.setItem(BLOCKED_CHATS_KEY, JSON.stringify([1, null, 'x', {}]));
  assert.deepEqual(loadBlockedChatIds(storage), [1, 'x']);
});
