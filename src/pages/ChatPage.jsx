import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import {
  Send,
  Search,
  Flag,
  Ban,
  ArrowRight,
  MoreVertical,
  X,
} from 'lucide-react';
import chatIllustration from '@/assets/chat-illustration.svg';
import {
  addMessage,
  loadBlockedChatIds,
  loadChats,
  markChatAsRead,
  setChatBlocked,
} from '@/lib/chatStorage';

// Stable empty list so the scroll effect below doesn't re-run on
// every render while no chat is selected.
const NO_MESSAGES = [];

const initialsOf = (name) =>
  name.split(' ').map((n) => n[0]).join('').slice(0, 2);

const ChatListItem = ({ chat, isSelected, onSelect }) => (
  <button
    type="button"
    onClick={() => onSelect(chat)}
    aria-current={isSelected ? 'true' : undefined}
    aria-label={
      chat.unread > 0
        ? `${chat.name}, ${chat.unread} הודעות שלא נקראו`
        : chat.name
    }
    className={`block w-full min-h-[44px] p-4 text-right cursor-pointer transition-colors hover:bg-accent active:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring ${
      isSelected ? 'bg-accent' : ''
    }`}
  >
    <span className="flex items-center gap-3">
      <span className="relative shrink-0">
        <Avatar className="size-[44px]">
          <AvatarImage src={chat.avatar} alt="" />
          <AvatarFallback>{initialsOf(chat.name)}</AvatarFallback>
        </Avatar>
        {chat.isOnline && (
          <span className="absolute -bottom-0.5 -left-0.5 w-3.5 h-3.5 bg-green-500 border-2 border-background rounded-full" />
        )}
      </span>

      <span className="flex-1 min-w-0">
        <span className="flex items-center justify-between gap-2">
          <span className="font-medium truncate">{chat.name}</span>
          <span className="shrink-0 text-xs text-muted-foreground">
            {chat.timestamp}
          </span>
        </span>
        <span className="flex items-center justify-between gap-2 mt-1">
          <span className="flex-1 min-w-0 text-sm text-muted-foreground truncate">
            {chat.lastMessage}
          </span>
          {chat.unread > 0 && (
            <Badge variant="default" className="shrink-0 text-xs">
              {chat.unread}
            </Badge>
          )}
        </span>
      </span>
    </span>
  </button>
);

const MessageBubble = ({ message }) => {
  const isMine = message.sender === 'me';
  return (
    <div className={`flex ${isMine ? 'justify-start' : 'justify-end'} mb-3`}>
      <div
        className={`max-w-[85%] md:max-w-[70%] px-3.5 py-2.5 rounded-2xl ${
          isMine
            ? // Darker brand pink than --primary (#ff2e63): white text on
              // #d81b4e is 5.02:1 instead of 3.61:1.
              'bg-[#d81b4e] text-white rounded-br-md'
            : 'bg-muted rounded-bl-md'
        }`}
      >
        <p className="text-[15px] leading-relaxed whitespace-pre-wrap break-words [overflow-wrap:anywhere]">
          {message.content}
        </p>
        <p
          className={`text-[11px] mt-1 ${
            isMine ? 'text-white' : 'text-[#4b5563] dark:text-gray-300'
          }`}
        >
          {message.timestamp}
        </p>
      </div>
    </div>
  );
};

const ChatPage = () => {
  const [message, setMessage] = useState('');
  const [selectedChatId, setSelectedChatId] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const [confirmBlockOpen, setConfirmBlockOpen] = useState(false);
  const [statusNotice, setStatusNotice] = useState('');
  // Conversations (with per-chat message history) are persisted in
  // localStorage — see src/lib/chatStorage.js. This is a local demo:
  // there is no backend sending or receiving messages yet.
  const [chats, setChats] = useState(() => loadChats(localStorage));
  const [blockedChatIds, setBlockedChatIds] = useState(() =>
    loadBlockedChatIds(localStorage)
  );
  const messagesEndRef = useRef(null);
  const composerRef = useRef(null);

  const selectedChat = chats.find((chat) => chat.id === selectedChatId) || null;
  const messages = selectedChat ? selectedChat.messages : NO_MESSAGES;
  const isSelectedBlocked =
    selectedChat !== null && blockedChatIds.includes(selectedChat.id);

  const query = searchQuery.trim().toLowerCase();
  const visibleChats = query
    ? chats.filter(
        (chat) =>
          chat.name.toLowerCase().includes(query) ||
          (chat.lastMessage || '').toLowerCase().includes(query)
      )
    : chats;

  // Scroll to the latest message when switching chats or when a new
  // message arrives — not on every render (e.g. while typing).
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [selectedChatId, messages]);

  // Grow the composer with its content, up to a cap, then scroll inside.
  useEffect(() => {
    const el = composerRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${Math.min(el.scrollHeight, 120)}px`;
  }, [message, selectedChatId]);

  const handleSelectChat = (chat) => {
    setSelectedChatId(chat.id);
    setMenuOpen(false);
    setStatusNotice('');
    if (chat.unread > 0) {
      setChats(markChatAsRead(localStorage, chat.id));
    }
  };

  const handleBackToList = () => {
    setSelectedChatId(null);
    setMenuOpen(false);
    setStatusNotice('');
  };

  const handleSendMessage = () => {
    if (message.trim() && selectedChat && !isSelectedBlocked) {
      setChats(addMessage(localStorage, selectedChat.id, message));
      setMessage('');
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleReport = () => {
    setMenuOpen(false);
    // No backend yet, so the report can only be acknowledged locally.
    setStatusNotice('הדיווח נקלט. תודה שעדכנת אותנו.');
  };

  const handleBlockToggle = () => {
    setMenuOpen(false);
    if (!selectedChat) return;
    if (isSelectedBlocked) {
      setBlockedChatIds(setChatBlocked(localStorage, selectedChat.id, false));
      setStatusNotice('החסימה בוטלה. אפשר להמשיך לשוחח.');
    } else {
      setConfirmBlockOpen(true);
    }
  };

  const handleConfirmBlock = () => {
    if (!selectedChat) return;
    setBlockedChatIds(setChatBlocked(localStorage, selectedChat.id, true));
    setStatusNotice('השיחה נחסמה. לא תוכלו לשלוח הודעות בשיחה זו.');
  };

  return (
    // Mobile: edge-to-edge single screen (list OR conversation), height
    // tracks the dynamic viewport minus the bottom navigation (which
    // includes the safe-area inset — see Layout/App.css). Desktop keeps
    // the two-panel layout inside the normal page padding.
    <div className="-mx-[16px] -my-[16px] md:mx-0 md:my-0 h-[calc(100dvh-var(--mobile-header-height)-var(--mobile-nav-height))] md:h-[calc(100dvh-48px)] flex md:gap-4">
      {/* Chat List */}
      <Card
        className={`${
          selectedChat ? 'hidden md:flex' : 'flex'
        } w-full md:w-80 shrink-0 flex-col gap-0 py-0 border-0 rounded-none shadow-none md:border md:rounded-xl md:shadow-sm`}
      >
        <CardHeader className="px-4 py-3 md:px-6 gap-3">
          <CardTitle className="text-lg">הודעות</CardTitle>
          <div className="relative">
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
            <Input
              type="text"
              inputMode="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="חיפוש שיחות…"
              aria-label="חיפוש שיחות"
              enterKeyHint="search"
              className="h-[44px] pr-10 pl-10 text-[16px] bg-background border-foreground/20"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="ניקוי החיפוש"
                className="absolute left-1 top-1/2 -translate-y-1/2 flex size-[36px] items-center justify-center rounded-full text-muted-foreground hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </CardHeader>
        <CardContent className="flex-1 min-h-0 p-0 overflow-y-auto">
          {visibleChats.length > 0 ? (
            <div className="divide-y">
              {visibleChats.map((chat) => (
                <ChatListItem
                  key={chat.id}
                  chat={chat}
                  isSelected={selectedChatId === chat.id}
                  onSelect={handleSelectChat}
                />
              ))}
            </div>
          ) : (
            <div className="px-4 py-10 text-center space-y-3">
              <p className="font-medium">
                {query ? 'לא נמצאו שיחות' : 'אין שיחות עדיין'}
              </p>
              <p className="text-sm text-muted-foreground">
                {query
                  ? `אין תוצאות עבור "${searchQuery.trim()}"`
                  : 'כשיתחילו איתך שיחה, היא תופיע כאן'}
              </p>
              {query && (
                <Button
                  variant="outline"
                  className="min-h-[44px]"
                  onClick={() => setSearchQuery('')}
                >
                  ניקוי החיפוש
                </Button>
              )}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Chat Area */}
      <Card
        className={`${
          selectedChat ? 'flex' : 'hidden md:flex'
        } flex-1 min-w-0 flex-col gap-0 py-0 border-0 rounded-none shadow-none md:border md:rounded-xl md:shadow-sm`}
      >
        {selectedChat ? (
          <>
            {/* Chat Header */}
            <CardHeader className="border-b px-4 py-3 md:px-6 [.border-b]:pb-3">
              <div className="flex items-center gap-2">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={handleBackToList}
                  aria-label="חזרה לרשימת השיחות"
                  className="md:hidden size-[44px] shrink-0 -mr-2"
                >
                  {/* In RTL "back" points right, toward the list. */}
                  <ArrowRight className="h-5 w-5" />
                </Button>
                <Avatar className="size-[40px] shrink-0">
                  <AvatarImage src={selectedChat.avatar} alt="" />
                  <AvatarFallback>{initialsOf(selectedChat.name)}</AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold truncate">{selectedChat.name}</h3>
                  <p className="text-sm text-muted-foreground">
                    {isSelectedBlocked
                      ? 'שיחה חסומה'
                      : selectedChat.isOnline
                        ? 'מחובר עכשיו'
                        : 'לא מחובר'}
                  </p>
                </div>

                {/* Report / block live in the overflow menu, not in a
                    permanent row under the composer. */}
                <div className="relative shrink-0">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setMenuOpen((open) => !open)}
                    aria-label="אפשרויות שיחה"
                    aria-haspopup="menu"
                    aria-expanded={menuOpen}
                    className="size-[44px] -ml-2"
                  >
                    <MoreVertical className="h-5 w-5" />
                  </Button>
                  {menuOpen && (
                    <>
                      <button
                        type="button"
                        aria-hidden="true"
                        tabIndex={-1}
                        className="fixed inset-0 z-40 cursor-default"
                        onClick={() => setMenuOpen(false)}
                      />
                      <div
                        role="menu"
                        className="absolute left-0 top-full z-50 mt-1 w-48 rounded-xl border bg-popover p-1 text-popover-foreground shadow-md"
                      >
                        <button
                          type="button"
                          role="menuitem"
                          onClick={handleReport}
                          className="flex w-full min-h-[44px] items-center gap-2 rounded-lg px-3 text-right text-[15px] hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        >
                          <Flag className="h-4 w-4 shrink-0" />
                          דווח על השיחה
                        </button>
                        <button
                          type="button"
                          role="menuitem"
                          onClick={handleBlockToggle}
                          className="flex w-full min-h-[44px] items-center gap-2 rounded-lg px-3 text-right text-[15px] text-destructive hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        >
                          <Ban className="h-4 w-4 shrink-0" />
                          {isSelectedBlocked ? 'בטל חסימה' : 'חסום את השיחה'}
                        </button>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </CardHeader>

            {/* Messages */}
            <CardContent className="flex-1 min-h-0 px-4 py-4 overflow-y-auto">
              {messages.length > 0 ? (
                messages.map((msg) => <MessageBubble key={msg.id} message={msg} />)
              ) : (
                <p className="py-10 text-center text-sm text-muted-foreground">
                  אין הודעות בשיחה זו עדיין. כתבו את ההודעה הראשונה.
                </p>
              )}
              <div ref={messagesEndRef} />
            </CardContent>

            {statusNotice && (
              <p
                role="status"
                aria-live="polite"
                className="border-t bg-muted px-4 py-2 text-center text-sm"
              >
                {statusNotice}
              </p>
            )}

            {/* Message Input */}
            <div className="border-t px-3 py-2 md:px-4 md:py-3">
              <div className="flex items-end gap-2">
                <textarea
                  ref={composerRef}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  onKeyDown={handleKeyDown}
                  rows={1}
                  disabled={isSelectedBlocked}
                  placeholder={
                    isSelectedBlocked ? 'השיחה חסומה' : 'הקלד הודעה...'
                  }
                  aria-label="כתיבת הודעה"
                  enterKeyHint="send"
                  className="flex-1 min-w-0 min-h-[44px] max-h-[120px] resize-none overflow-y-auto rounded-2xl border border-foreground/25 bg-background px-3.5 py-[10px] text-[16px] leading-snug placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-60"
                />
                <Button
                  onClick={handleSendMessage}
                  disabled={!message.trim() || isSelectedBlocked}
                  aria-label="שליחת הודעה"
                  className="size-[44px] shrink-0 rounded-full bg-[#d81b4e] hover:bg-[#c21847]"
                >
                  {/* Mirror the send arrow so it points left, the RTL
                      "forward" direction. */}
                  <Send className="h-5 w-5 -scale-x-100" />
                </Button>
              </div>
            </div>
          </>
        ) : (
          /* Empty State (desktop only — on mobile the list fills the
             screen until a conversation is picked) */
          <div className="flex-1 flex items-center justify-center px-6 py-10">
            <div className="text-center space-y-4 max-w-sm">
              <img
                src={chatIllustration}
                alt=""
                className="mx-auto w-40 h-40 max-w-full object-contain rounded-3xl"
              />
              <h3 className="text-lg font-semibold">בחר שיחה להתחלה</h3>
              <p className="text-muted-foreground">
                בחר שיחה מהרשימה כדי להתחיל לשוחח
              </p>
            </div>
          </div>
        )}
      </Card>

      <AlertDialog open={confirmBlockOpen} onOpenChange={setConfirmBlockOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>לחסום את השיחה?</AlertDialogTitle>
            <AlertDialogDescription>
              {selectedChat
                ? `לא תוכלו לשלוח הודעות ל${selectedChat.name} בשיחה זו. אפשר לבטל את החסימה בכל זמן מתפריט השיחה.`
                : ''}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="min-h-[44px]">ביטול</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleConfirmBlock}
              className="min-h-[44px] bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              חסימה
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default ChatPage;
