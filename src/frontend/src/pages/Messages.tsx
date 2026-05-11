import { ChevronLeft, Send } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { ImageWithFallback } from "../components/ImageWithFallback";
import { VerifiedBadge } from "../components/VerifiedBadge";

interface Message {
  id: number;
  from: "me" | "them";
  text: string;
  time: string;
}

interface Thread {
  id: number;
  name: string;
  avatar: string;
  verified: boolean;
  lastMessage: string;
  timestamp: string;
  unread: number;
  messages: Message[];
}

const threads: Thread[] = [
  {
    id: 1,
    name: "Danny Ranth",
    avatar: "https://i.pravatar.cc/150?img=32",
    verified: true,
    lastMessage: "Still interested in the Dell XPS?",
    timestamp: "2:14 PM",
    unread: 2,
    messages: [
      {
        id: 1,
        from: "them",
        text: "Hey! Is the Dell XPS still available?",
        time: "2:08 PM",
      },
      {
        id: 2,
        from: "me",
        text: "Yes it is! Want to meet on campus?",
        time: "2:10 PM",
      },
      {
        id: 3,
        from: "them",
        text: "Sure! How about the library at 4pm today?",
        time: "2:12 PM",
      },
      {
        id: 4,
        from: "them",
        text: "Still interested in the Dell XPS?",
        time: "2:14 PM",
      },
    ],
  },
  {
    id: 2,
    name: "Tariq Al-Hassan",
    avatar: "https://i.pravatar.cc/150?img=60",
    verified: true,
    lastMessage: "Can you do $160 for the headphones?",
    timestamp: "Yesterday",
    unread: 0,
    messages: [
      {
        id: 1,
        from: "me",
        text: "Hi Tariq, I saw your Sony headphones listing.",
        time: "Mon",
      },
      {
        id: 2,
        from: "them",
        text: "Hey! Yes they're available. Want to check them out?",
        time: "Mon",
      },
      {
        id: 3,
        from: "me",
        text: "Can you do $160 for them?",
        time: "Yesterday",
      },
      {
        id: 4,
        from: "them",
        text: "Can you do $160 for the headphones?",
        time: "Yesterday",
      },
    ],
  },
  {
    id: 3,
    name: "Marcus Bell",
    avatar: "https://i.pravatar.cc/150?img=59",
    verified: false,
    lastMessage: "I passed the exam! Thanks for the guide.",
    timestamp: "May 9",
    unread: 0,
    messages: [
      {
        id: 1,
        from: "me",
        text: "Hi! Is the Network+ guide still available?",
        time: "May 8",
      },
      {
        id: 2,
        from: "them",
        text: "Yes! Just PM'd you the meetup spot.",
        time: "May 8",
      },
      { id: 3, from: "me", text: "Got it, see you there!", time: "May 8" },
      {
        id: 4,
        from: "them",
        text: "I passed the exam! Thanks for the guide.",
        time: "May 9",
      },
    ],
  },
];

export function Messages() {
  const [activeThread, setActiveThread] = useState<Thread | null>(null);
  const [draft, setDraft] = useState("");

  function handleSend(e: React.FormEvent) {
    e.preventDefault();
    setDraft("");
  }

  return (
    <div
      className="flex h-[calc(100vh-4rem)] md:h-full"
      data-ocid="messages.page"
    >
      {/* Thread List */}
      <div
        className={`w-full md:w-80 shrink-0 border-r border-border bg-card flex flex-col ${
          activeThread ? "hidden md:flex" : "flex"
        }`}
      >
        <div className="px-5 py-4 border-b border-border">
          <h1 className="text-lg font-bold text-foreground">Messages</h1>
          <p className="text-xs text-muted-foreground mt-0.5">
            {threads.length} conversations
          </p>
        </div>
        <div className="flex-1 overflow-y-auto">
          {threads.map((thread, ti) => (
            <motion.button
              key={thread.id}
              type="button"
              data-ocid={`messages.thread.item.${ti + 1}`}
              onClick={() => setActiveThread(thread)}
              whileHover={{ backgroundColor: "var(--muted)" }}
              className={`w-full flex items-center gap-3 px-4 py-3.5 border-b border-border/50 transition-smooth text-left ${
                activeThread?.id === thread.id ? "bg-accent/10" : "bg-card"
              }`}
            >
              <div className="relative shrink-0">
                <ImageWithFallback
                  src={thread.avatar}
                  alt={thread.name}
                  className="w-11 h-11 rounded-full object-cover ring-2 ring-border"
                />
                {thread.unread > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-accent text-accent-foreground text-[10px] font-bold flex items-center justify-center">
                    {thread.unread}
                  </span>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-semibold text-foreground truncate">
                    {thread.name}
                  </span>
                  <span className="text-[11px] text-muted-foreground shrink-0">
                    {thread.timestamp}
                  </span>
                </div>
                <div className="flex items-center gap-1.5 mt-0.5">
                  {thread.verified && (
                    <VerifiedBadge size="sm" showLabel={false} />
                  )}
                  <p className="text-xs text-muted-foreground truncate">
                    {thread.lastMessage}
                  </p>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Conversation Panel */}
      <AnimatePresence mode="wait">
        {activeThread ? (
          <motion.div
            key={activeThread.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            transition={{ duration: 0.2 }}
            className="flex-1 flex flex-col bg-background"
            data-ocid="messages.conversation.panel"
          >
            {/* Conversation header */}
            <div className="flex items-center gap-3 px-4 py-3 bg-card border-b border-border">
              <button
                type="button"
                data-ocid="messages.back_button"
                onClick={() => setActiveThread(null)}
                className="md:hidden p-1.5 -ml-1 rounded-lg hover:bg-muted transition-smooth"
                aria-label="Back to threads"
              >
                <ChevronLeft size={18} className="text-muted-foreground" />
              </button>
              <ImageWithFallback
                src={activeThread.avatar}
                alt={activeThread.name}
                className="w-9 h-9 rounded-full object-cover ring-2 ring-border"
              />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold text-foreground">
                  {activeThread.name}
                </p>
                {activeThread.verified && <VerifiedBadge size="sm" />}
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto px-4 py-4 flex flex-col gap-3">
              {activeThread.messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${
                    msg.from === "me" ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className={`max-w-[70%] px-4 py-2.5 rounded-2xl text-sm ${
                      msg.from === "me"
                        ? "bg-accent text-accent-foreground rounded-tr-sm"
                        : "bg-card border border-border text-foreground rounded-tl-sm"
                    }`}
                  >
                    <p>{msg.text}</p>
                    <p
                      className={`text-[10px] mt-1 ${
                        msg.from === "me"
                          ? "text-accent-foreground/70"
                          : "text-muted-foreground"
                      }`}
                    >
                      {msg.time}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Reply input */}
            <form
              onSubmit={handleSend}
              className="flex items-center gap-2 px-4 py-3 border-t border-border bg-card"
            >
              <input
                type="text"
                data-ocid="messages.reply.input"
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder="Type a message..."
                className="flex-1 px-4 py-2.5 rounded-2xl bg-background border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/50 transition-smooth"
              />
              <button
                type="submit"
                data-ocid="messages.send_button"
                disabled={!draft.trim()}
                className="w-10 h-10 rounded-xl bg-accent text-accent-foreground flex items-center justify-center shrink-0 hover:opacity-90 disabled:opacity-40 disabled:cursor-not-allowed transition-smooth"
                aria-label="Send message"
              >
                <Send size={16} />
              </button>
            </form>
          </motion.div>
        ) : (
          <div className="hidden md:flex flex-1 items-center justify-center bg-background">
            <div className="text-center">
              <div className="w-14 h-14 rounded-2xl bg-muted flex items-center justify-center mx-auto mb-3">
                <Send size={22} className="text-muted-foreground opacity-50" />
              </div>
              <p className="text-sm font-semibold text-foreground">
                Select a conversation
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                Choose a thread on the left to start messaging.
              </p>
            </div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
