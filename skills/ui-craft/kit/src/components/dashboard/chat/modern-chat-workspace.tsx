// Ported from MyUILibrary (ModernChatWorkspace) onto kit tokens.
import * as React from "react";
import { useState, useRef, useEffect } from "react";
import {
  MessageSquare,
  Search,
  Plus,
  Filter,
  Phone,
  Video,
  Info,
  Paperclip,
  Smile,
  Mic,
  Send,
  CheckCheck,
  FileText } from "@/lib/icons";
import { Badge } from "@/components/ui/badge";

export interface ChatContact {
  id: string;
  name: string;
  avatar: string;
  lastMessage: string;
  time: string;
  unreadCount?: number;
  isOnline: boolean;
  role?: string;
  category: 'direct' | 'group' | 'ai';
}

export interface ChatMessage {
  id: string;
  senderId: string;
  senderName: string;
  text: string;
  time: string;
  isMe: boolean;
  status: 'sent' | 'delivered' | 'read';
  attachmentType?: 'image' | 'voice' | 'file';
  attachmentUrl?: string;
  voiceDuration?: string;
}

export const INITIAL_CONTACTS: ChatContact[] = [
  {
    id: '1',
    name: 'Rahul Verma',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop',
    lastMessage: 'Toplantı yarına ertelendi, detayları paylaştım.',
    time: '14:25',
    unreadCount: 2,
    isOnline: true,
    role: 'Lead Architect',
    category: 'direct',
  },
  {
    id: '2',
    name: 'Deepika Nair',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=200&auto=format&fit=crop',
    lastMessage: 'Harika bir iş çıkardın! Yeni tasarımı çok beğendim ✨',
    time: '12:10',
    isOnline: true,
    role: 'Product Designer',
    category: 'direct',
  },
  {
    id: '3',
    name: 'Amit Yadav',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop',
    lastMessage: "Projenin Q3 sürümünü bu akşam tamamlayalım.",
    time: '10:45',
    isOnline: true,
    role: 'Engineering Manager',
    category: 'direct',
  },
  {
    id: '4',
    name: 'Neha Gupta',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop',
    lastMessage: 'API dökümantasyonunu GitHub reposuna ekledim.',
    time: 'Dün',
    isOnline: false,
    role: 'Backend Developer',
    category: 'direct',
  },
  {
    id: '5',
    name: 'Siber Ajan (AI Assistant)',
    avatar: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=200&auto=format&fit=crop',
    lastMessage: 'Kod analizi tamamlandı: 0 güvenlik açığı tespit edildi.',
    time: 'Dün',
    isOnline: true,
    role: 'Autonomous Agent',
    category: 'ai',
  },
  {
    id: '6',
    name: 'Varun Chopra',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop',
    lastMessage: 'İlgili dokümanları birazdan e-postayla ileteceğim.',
    time: 'Pzt',
    isOnline: false,
    role: 'DevOps Engineer',
    category: 'direct',
  },
];

export const INITIAL_MESSAGES: Record<string, ChatMessage[]> = {
  '3': [
    {
      id: 'm1',
      senderId: '3',
      senderName: 'Amit Yadav',
      text: 'Selam! Yeni UI tasarım sisteminin son halini inceledim, bileşenler harika görünüyor.',
      time: '10:30',
      isMe: false,
      status: 'read',
    },
    {
      id: 'm2',
      senderId: 'me',
      senderName: 'Ben',
      text: 'Teşekkürler Amit! Özellikle karanlık mod ve dökülen menülerin taşma kontrollerini optimize ettik.',
      time: '10:35',
      isMe: true,
      status: 'read',
    },
    {
      id: 'm3',
      senderId: '3',
      senderName: 'Amit Yadav',
      text: "Projenin Q3 sürümünü bu akşam tamamlayalım.",
      time: '10:45',
      isMe: false,
      status: 'read',
    },
  ],
  '1': [
    {
      id: 'm10',
      senderId: '1',
      senderName: 'Rahul Verma',
      text: 'Selam, sprint değerlendirmesi saat 16:00 yerine yarına alındı.',
      time: '14:20',
      isMe: false,
      status: 'read',
    },
    {
      id: 'm11',
      senderId: '1',
      senderName: 'Rahul Verma',
      text: 'Toplantı yarına ertelendi, detayları paylaştım.',
      time: '14:25',
      isMe: false,
      status: 'delivered',
    },
  ],
};

export interface ModernChatWorkspaceProps {
  className?: string;
}

export const ModernChatWorkspace: React.FC<ModernChatWorkspaceProps> = ({
  className = '',
}) => {
  const [contacts, setContacts] = useState<ChatContact[]>(INITIAL_CONTACTS);
  const [activeContactId, setActiveContactId] = useState<string>('3');
  const [searchFilter, setSearchFilter] = useState('');
  const [activeCategory, setActiveCategory] = useState<'all' | 'unread' | 'direct' | 'ai'>('all');
  const [inputText, setInputText] = useState('');
  const [messages, setMessages] = useState<Record<string, ChatMessage[]>>(INITIAL_MESSAGES);
  const [showRightDrawer, setShowRightDrawer] = useState(false);

  const activeContact = contacts.find((c) => c.id === activeContactId) || contacts[0];
  const activeConversation = messages[activeContactId] || [];

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [activeConversation]);

  const handleSendMessage = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!inputText.trim()) return;

    const newMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      senderId: 'me',
      senderName: 'Ben',
      text: inputText,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isMe: true,
      status: 'sent',
    };

    setMessages((prev) => ({
      ...prev,
      [activeContactId]: [...(prev[activeContactId] || []), newMsg],
    }));

    // Update last message in contacts list
    setContacts((prev) =>
      prev.map((c) =>
        c.id === activeContactId ? { ...c, lastMessage: inputText, time: newMsg.time } : c
      )
    );

    setInputText('');

    // Simulate auto-reply from AI or Contact
    if (activeContact.category === 'ai') {
      setTimeout(() => {
        const aiReply: ChatMessage = {
          id: `msg-${Date.now() + 1}`,
          senderId: activeContact.id,
          senderName: activeContact.name,
          text: `🤖 Komut alındı: "${newMsg.text}" işlemi başarıyla işleme koyuldu.`,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          isMe: false,
          status: 'read',
        };
        setMessages((prev) => ({
          ...prev,
          [activeContactId]: [...(prev[activeContactId] || []), aiReply],
        }));
      }, 1000);
    }
  };

  const filteredContacts = contacts.filter((c) => {
    const matchesSearch =
      c.name.toLowerCase().includes(searchFilter.toLowerCase()) ||
      c.lastMessage.toLowerCase().includes(searchFilter.toLowerCase());
    if (!matchesSearch) return false;
    if (activeCategory === 'unread') return (c.unreadCount || 0) > 0;
    if (activeCategory === 'ai') return c.category === 'ai';
    if (activeCategory === 'direct') return c.category === 'direct';
    return true;
  });

  return (
    <div
      className={`w-full max-w-7xl mx-auto h-[680px] sm:h-[740px] rounded-3xl overflow-hidden bg-[#0A0D14] text-slate-100 border border-slate-800/80 shadow-2xl flex flex-col md:flex-row select-none ${className}`}
    >
      {/* ========================================================================= */}
      {/* 1. LEFT SIDEBAR: CONTACT LIST & SEARCH */}
      {/* ========================================================================= */}
      <div className="w-full md:w-80 lg:w-96 border-r border-slate-800/80 bg-[#07090F] flex flex-col shrink-0">
        {/* Top Header */}
        <div className="p-4 border-b border-slate-800/80 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white font-bold shadow-md shadow-blue-500/20">
              <MessageSquare className="w-4 h-4" />
            </div>
            <h3 className="font-bold text-sm tracking-tight text-white">Sohbetler</h3>
          </div>

          <div className="flex items-center gap-1.5 text-fg-subtle">
            <button
              type="button"
              className="p-1.5 rounded-lg hover:bg-inverse hover:text-white transition-colors cursor-pointer"
              title="Yeni Sohbet"
            >
              <Plus className="w-4 h-4" />
            </button>
            <button
              type="button"
              className="p-1.5 rounded-lg hover:bg-inverse hover:text-white transition-colors cursor-pointer"
              title="Filtrele"
            >
              <Filter className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Search Input Box */}
        <div className="p-3 border-b border-slate-800/60">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-fg-muted absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchFilter}
              onChange={(e) => setSearchFilter(e.target.value)}
              placeholder="Sohbet veya kişi ara..."
              className="w-full pl-9 pr-3 py-2 text-xs rounded-xl bg-inverse/90 border border-slate-800 text-slate-200 placeholder:text-fg-muted focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>

          {/* Quick Filter Pills */}
          <div className="flex items-center gap-1 pt-2.5 overflow-x-auto text-[11px]">
            {[
              { id: 'all', label: 'Tümü' },
              { id: 'unread', label: 'Okunmamış' },
              { id: 'direct', label: 'Birebir' },
              { id: 'ai', label: '🤖 AI Asistan' },
            ].map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id as any)}
                className={`px-2.5 py-1 rounded-lg font-medium transition-all whitespace-nowrap cursor-pointer ${
                  activeCategory === cat.id
                    ? 'bg-blue-600 text-white font-bold'
                    : 'bg-inverse text-fg-subtle hover:text-slate-200'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Contacts Scroll List */}
        <div className="flex-1 overflow-y-auto divide-y divide-slate-800/40 p-2 space-y-1">
          {filteredContacts.map((contact) => {
            const isActive = contact.id === activeContactId;

            return (
              <div
                key={contact.id}
                onClick={() => {
                  setActiveContactId(contact.id);
                  // Clear unread count on click
                  setContacts((prev) =>
                    prev.map((c) => (c.id === contact.id ? { ...c, unreadCount: 0 } : c))
                  );
                }}
                className={`relative flex items-center gap-3 p-3 rounded-2xl cursor-pointer transition-all ${
                  isActive
                    ? 'bg-inverse/90 text-white shadow-sm border border-slate-700/60'
                    : 'hover:bg-inverse/60 text-fg-subtle'
                }`}
              >
                {/* Active Indicator Bar on left */}
                {isActive && (
                  <div className="absolute left-0 top-3 bottom-3 w-1 bg-blue-500 rounded-r-full" />
                )}

                {/* Avatar with Online Pulse Badge */}
                <div className="relative shrink-0">
                  <img
                    src={contact.avatar}
                    alt={contact.name}
                    className="w-10 h-10 rounded-full object-cover border border-slate-700/80"
                  />
                  {contact.isOnline && (
                    <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-emerald-500 border-2 border-[#07090F]" />
                  )}
                </div>

                {/* Name & Last Message */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-bold text-white truncate">{contact.name}</h4>
                    <span className="text-[10px] text-fg-muted font-mono">{contact.time}</span>
                  </div>

                  <div className="flex items-center justify-between mt-1">
                    <p className="text-[11px] text-fg-subtle truncate pr-2">
                      {contact.lastMessage}
                    </p>
                    {contact.unreadCount && contact.unreadCount > 0 ? (
                      <span className="px-1.5 py-0.5 rounded-full text-[10px] font-bold bg-blue-600 text-white shrink-0">
                        {contact.unreadCount}
                      </span>
                    ) : null}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 2. MAIN ACTIVE CONVERSATION PANE */}
      {/* ========================================================================= */}
      <div className="flex-1 flex flex-col bg-[#0A0E17] relative">
        {/* Chat Top Action Bar (Görseldeki Üst Profil Barı) */}
        <div className="p-4 border-b border-slate-800/80 bg-[#07090F]/90 backdrop-blur-md flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative">
              <img
                src={activeContact.avatar}
                alt={activeContact.name}
                className="w-10 h-10 rounded-full object-cover border border-slate-700/80"
              />
              {activeContact.isOnline && (
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-500 border-2 border-[#07090F]" />
              )}
            </div>

            <div>
              <div className="flex items-center gap-2">
                <h4 className="text-sm font-bold text-white">{activeContact.name}</h4>
                {activeContact.category === 'ai' && (
                  <Badge tone="violet" size="sm" casing="normal">Otonom Ajan</Badge>
                )}
              </div>
              <p className="text-[11px] text-fg-subtle">
                {activeContact.isOnline ? 'Çevrimiçi • Contact Info' : 'Son görülme: Dün'}
              </p>
            </div>
          </div>

          {/* Call & Tool Actions */}
          <div className="flex items-center gap-1.5 text-fg-subtle">
            <button
              type="button"
              onClick={() => alert('Sesli arama başlatılıyor...')}
              className="p-2 rounded-xl hover:bg-inverse hover:text-white transition-colors cursor-pointer"
              title="Sesli Arama"
            >
              <Phone className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => alert('Görüntülü arama başlatılıyor...')}
              className="p-2 rounded-xl hover:bg-inverse hover:text-white transition-colors cursor-pointer"
              title="Görüntülü Arama"
            >
              <Video className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setShowRightDrawer(!showRightDrawer)}
              className="p-2 rounded-xl hover:bg-inverse hover:text-white transition-colors cursor-pointer"
              title="Kişi Bilgisi"
            >
              <Info className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Conversation Message Feed */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
          {/* Centered Date Pill */}
          <div className="flex justify-center">
            <span className="px-3 py-1 rounded-full text-[10px] font-mono font-semibold bg-inverse/80 border border-slate-800 text-fg-subtle">
              Bugün, 10:30
            </span>
          </div>

          {activeConversation.map((msg) => (
            <div
              key={msg.id}
              className={`flex items-end gap-2 ${msg.isMe ? 'justify-end' : 'justify-start'}`}
            >
              {!msg.isMe && (
                <img
                  src={activeContact.avatar}
                  alt={msg.senderName}
                  className="w-7 h-7 rounded-full object-cover mb-1 border border-slate-700"
                />
              )}

              <div
                className={`max-w-md p-3.5 rounded-2xl text-xs leading-relaxed space-y-1 ${
                  msg.isMe
                    ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-br-xs shadow-lg shadow-blue-600/20'
                    : 'bg-inverse border border-slate-800 text-slate-200 rounded-bl-xs'
                }`}
              >
                <p>{msg.text}</p>
                <div className="flex items-center justify-end gap-1 pt-0.5 text-[10px] opacity-75">
                  <span>{msg.time}</span>
                  {msg.isMe && <CheckCheck className="w-3.5 h-3.5 text-cyan-300" />}
                </div>
              </div>
            </div>
          ))}

          <div ref={messagesEndRef} />
        </div>

        {/* Bottom Message Input Bar (Görseldeki Alt Mesaj Yazma Alanı) */}
        <form
          onSubmit={handleSendMessage}
          className="p-3 sm:p-4 border-t border-slate-800/80 bg-[#07090F] flex items-center gap-2"
        >
          <button
            type="button"
            className="p-2 rounded-xl text-fg-subtle hover:text-white hover:bg-inverse transition-colors cursor-pointer"
            title="Emoji Ekle"
          >
            <Smile className="w-5 h-5" />
          </button>

          <button
            type="button"
            className="p-2 rounded-xl text-fg-subtle hover:text-white hover:bg-inverse transition-colors cursor-pointer"
            title="Dosya veya Resim Ekle"
          >
            <Paperclip className="w-5 h-5" />
          </button>

          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Type a message..."
            className="flex-1 px-4 py-2.5 text-xs rounded-2xl bg-inverse border border-slate-800 text-white placeholder:text-fg-muted focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          {inputText.trim() ? (
            <button
              type="submit"
              className="w-10 h-10 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white flex items-center justify-center transition-all shadow-md active:scale-95 cursor-pointer shrink-0"
            >
              <Send className="w-4 h-4 ml-0.5" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => alert('Sesli mesaj kaydediliyor...')}
              className="w-10 h-10 rounded-2xl bg-inverse hover:bg-inverse-hover text-fg-subtle flex items-center justify-center transition-all cursor-pointer shrink-0"
              title="Ses Kaydı"
            >
              <Mic className="w-4 h-4" />
            </button>
          )}
        </form>
      </div>

      {/* ========================================================================= */}
      {/* 3. OPTIONAL RIGHT CONTACT INFO DRAWER */}
      {/* ========================================================================= */}
      {showRightDrawer && (
        <div className="w-72 border-l border-slate-800/80 bg-[#07090F] p-5 space-y-6 animate-slide-left hidden lg:block">
          <div className="text-center space-y-2">
            <img
              src={activeContact.avatar}
              alt={activeContact.name}
              className="w-20 h-20 rounded-3xl object-cover mx-auto border-2 border-slate-700 shadow-xl"
            />
            <h4 className="font-bold text-sm text-white">{activeContact.name}</h4>
            <span className="text-xs text-blue-400 font-medium block">{activeContact.role || 'Takım Üyesi'}</span>
          </div>

          <div className="space-y-3 pt-2 border-t border-slate-800 text-xs">
            <div className="flex items-center justify-between text-fg-subtle">
              <span>Durum:</span>
              <Badge tone={activeContact.isOnline ? 'success' : 'neutral'} size="sm" casing="normal">
                {activeContact.isOnline ? 'Çevrimiçi' : 'Çevrimdışı'}
              </Badge>
            </div>
            <div className="flex items-center justify-between text-fg-subtle">
              <span>Bildirimler:</span>
              <span className="text-white font-bold">Açık</span>
            </div>
          </div>

          <div className="p-3 rounded-2xl bg-inverse/80 border border-slate-800 text-xs space-y-2">
            <span className="font-bold text-fg-subtle block">Paylaşılan Dosyalar (3)</span>
            <div className="flex items-center gap-2 text-fg-subtle text-[11px]">
              <FileText className="w-3.5 h-3.5 text-blue-400" />
              <span className="truncate">Design_System_v2.fig</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

