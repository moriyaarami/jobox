import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import {
  Send,
  Paperclip,
  Search,
  Flag,
  Ban
} from 'lucide-react';
import chatIllustration from '@/assets/chat-illustration.png';
import { addMessage, loadChats, markChatAsRead } from '@/lib/chatStorage';

// Stable empty list so the scroll effect below doesn't re-run on
// every render while no chat is selected.
const NO_MESSAGES = [];

const ChatListItem = ({ chat, isSelected, onSelect }) => (
  <div
    className={`p-4 cursor-pointer hover:bg-accent transition-colors ${
      isSelected ? 'bg-accent' : ''
    }`}
    onClick={() => onSelect(chat)}
  >
    <div className="flex items-center gap-3">
      <div className="relative">
        <Avatar>
          <AvatarImage src={chat.avatar} />
          <AvatarFallback>
            {chat.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
          </AvatarFallback>
        </Avatar>
        {chat.isOnline && (
          <div className="absolute -bottom-1 -left-1 w-4 h-4 bg-green-500 border-2 border-background rounded-full"></div>
        )}
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between">
          <h4 className="font-medium truncate">{chat.name}</h4>
          <span className="text-xs text-muted-foreground">{chat.timestamp}</span>
        </div>
        <div className="flex items-center justify-between mt-1">
          <p className="text-sm text-muted-foreground truncate">{chat.lastMessage}</p>
          {chat.unread > 0 && (
            <Badge variant="default" className="text-xs">
              {chat.unread}
            </Badge>
          )}
        </div>
      </div>
    </div>
  </div>
);

const MessageBubble = ({ message }) => (
  <div className={`flex ${message.sender === 'me' ? 'justify-start' : 'justify-end'} mb-4`}>
    <div
      className={`max-w-[70%] p-3 rounded-lg ${
        message.sender === 'me'
          ? 'bg-primary text-primary-foreground'
          : 'bg-muted'
      }`}
    >
      <p className="text-sm">{message.content}</p>
      <p className={`text-xs mt-1 ${
        message.sender === 'me'
          ? 'text-primary-foreground/70'
          : 'text-muted-foreground'
      }`}>
        {message.timestamp}
      </p>
    </div>
  </div>
);

const ChatPage = () => {
  const [message, setMessage] = useState('');
  const [selectedChatId, setSelectedChatId] = useState(null);
  // Conversations (with per-chat message history) are persisted in
  // localStorage — see src/lib/chatStorage.js. This is a local demo:
  // there is no backend sending or receiving messages yet.
  const [chats, setChats] = useState(() => loadChats(localStorage));
  const messagesEndRef = useRef(null);

  const selectedChat = chats.find((chat) => chat.id === selectedChatId) || null;
  const messages = selectedChat ? selectedChat.messages : NO_MESSAGES;

  // Scroll to the latest message when switching chats or when a new
  // message arrives — not on every render (e.g. while typing).
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [selectedChatId, messages]);

  const handleSelectChat = (chat) => {
    setSelectedChatId(chat.id);
    if (chat.unread > 0) {
      setChats(markChatAsRead(localStorage, chat.id));
    }
  };

  const handleSendMessage = () => {
    if (message.trim() && selectedChat) {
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

  return (
    <div className="h-[calc(100vh-8rem)] flex gap-4">
      {/* Chat List */}
      <Card className="w-80 flex flex-col">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle>הודעות</CardTitle>
            <Button variant="ghost" size="icon">
              <Search className="h-4 w-4" />
            </Button>
          </div>
          <div className="relative">
            <Search className="absolute right-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input placeholder="חפש שיחות..." className="pr-10" />
          </div>
        </CardHeader>
        <CardContent className="flex-1 p-0 overflow-y-auto">
          <div className="divide-y">
            {chats.map((chat) => (
              <ChatListItem
                key={chat.id}
                chat={chat}
                isSelected={selectedChatId === chat.id}
                onSelect={handleSelectChat}
              />
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Chat Area */}
      <Card className="flex-1 flex flex-col">
        {selectedChat ? (
          <>
            {/* Chat Header */}
            <CardHeader className="border-b">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Avatar>
                    <AvatarImage src={selectedChat.avatar} />
                    <AvatarFallback>
                      {selectedChat.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="font-semibold">{selectedChat.name}</h3>
                    <p className="text-sm text-muted-foreground">
                      {selectedChat.isOnline ? 'מחובר עכשיו' : 'לא מחובר'}
                    </p>
                  </div>
                </div>
              </div>
            </CardHeader>

            {/* Messages */}
            <CardContent className="flex-1 p-4 overflow-y-auto">
              <div className="space-y-4">
                {messages.map((msg) => (
                  <MessageBubble key={msg.id} message={msg} />
                ))}
                <div ref={messagesEndRef} />
              </div>
            </CardContent>

            {/* Message Input */}
            <div className="border-t p-4">
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="icon">
                  <Paperclip className="h-4 w-4" />
                </Button>
                <Input
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="הקלד הודעה..."
                  className="flex-1"
                />
                <Button onClick={handleSendMessage} disabled={!message.trim()}>
                  <Send className="h-4 w-4" />
                </Button>
              </div>

              {/* Quick Actions */}
              <div className="flex gap-2 mt-2">
                <Button variant="ghost" size="sm">
                  <Flag className="ml-1 h-3 w-3" />
                  דווח
                </Button>
                <Button variant="ghost" size="sm">
                  <Ban className="ml-1 h-3 w-3" />
                  חסום
                </Button>
              </div>
            </div>
          </>
        ) : (
          /* Empty State */
          <div className="flex-1 flex items-center justify-center">
            <div className="text-center space-y-4">
              <img
                src={chatIllustration}
                alt="התחל שיחה"
                className="mx-auto w-48 h-48 object-contain opacity-50"
              />
              <h3 className="text-lg font-semibold">בחר שיחה להתחלה</h3>
              <p className="text-muted-foreground">
                בחר שיחה מהרשימה כדי להתחיל לשוחח
              </p>
            </div>
          </div>
        )}
      </Card>
    </div>
  );
};

export default ChatPage;
