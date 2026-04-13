import { useState } from "react";
import { Send, Paperclip } from "lucide-react";
import { Button } from "@/components/ui/button";

const participants = [
  { name: "Sarah Chen", role: "Founder", avatar: "SC", online: true },
  { name: "James Park", role: "CTO", avatar: "JP", online: true },
  { name: "Maria Garcia", role: "ML Engineer", avatar: "MG", online: false },
  { name: "You", role: "Contributor", avatar: "YO", online: true },
];

const initialMessages = [
  { id: 1, sender: "Sarah Chen", avatar: "SC", text: "Hey team! Let's sync on the ML pipeline progress.", time: "10:30 AM", isMine: false },
  { id: 2, sender: "James Park", avatar: "JP", text: "I've set up the new API endpoints. Ready for testing!", time: "10:35 AM", isMine: false },
  { id: 3, sender: "You", avatar: "YO", text: "Great! I'll start integrating the frontend with the new endpoints today.", time: "10:38 AM", isMine: true },
  { id: 4, sender: "Maria Garcia", avatar: "MG", text: "The model accuracy improved to 94.2% with the new training data. Sending the report now.", time: "10:42 AM", isMine: false },
  { id: 5, sender: "Sarah Chen", avatar: "SC", text: "Amazing progress everyone! 🎉 Let's aim to have the demo ready by Friday.", time: "10:45 AM", isMine: false },
];

export default function ChatPage() {
  const [messages, setMessages] = useState(initialMessages);
  const [input, setInput] = useState("");
  const [selectedChat] = useState("EcoTrack AI");

  const sendMessage = () => {
    if (!input.trim()) return;
    setMessages([...messages, {
      id: messages.length + 1,
      sender: "You",
      avatar: "YO",
      text: input,
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      isMine: true,
    }]);
    setInput("");
  };

  return (
    <div className="max-w-6xl mx-auto h-[calc(100vh-12rem)]">
      <h1 className="text-2xl font-bold tracking-tight mb-4">Messages</h1>
      <div className="flex rounded-xl border border-border bg-card overflow-hidden h-[calc(100%-3rem)]">
        {/* Participants */}
        <div className="w-64 border-r border-border hidden md:block">
          <div className="p-4 border-b border-border">
            <h3 className="font-semibold text-sm">{selectedChat}</h3>
            <p className="text-xs text-muted-foreground">{participants.length} members</p>
          </div>
          <div className="p-2 space-y-1">
            {participants.map((p) => (
              <div key={p.name} className="flex items-center gap-2.5 p-2 rounded-lg hover:bg-secondary/50 transition-colors cursor-pointer">
                <div className="relative">
                  <div className="h-8 w-8 rounded-full gradient-primary flex items-center justify-center text-primary-foreground text-xs font-bold">{p.avatar}</div>
                  {p.online && <div className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full bg-emerald-500 border-2 border-card" />}
                </div>
                <div>
                  <p className="text-sm font-medium">{p.name}</p>
                  <p className="text-[10px] text-muted-foreground">{p.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Chat area */}
        <div className="flex-1 flex flex-col">
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((m) => (
              <div key={m.id} className={`flex gap-2.5 ${m.isMine ? "flex-row-reverse" : ""}`}>
                <div className="h-8 w-8 rounded-full gradient-primary flex items-center justify-center text-primary-foreground text-xs font-bold shrink-0">{m.avatar}</div>
                <div className={`max-w-[70%] ${m.isMine ? "text-right" : ""}`}>
                  <div className="flex items-center gap-2 mb-0.5">
                    {!m.isMine && <span className="text-xs font-medium">{m.sender}</span>}
                    <span className="text-[10px] text-muted-foreground">{m.time}</span>
                  </div>
                  <div className={`inline-block px-3 py-2 rounded-xl text-sm leading-relaxed ${
                    m.isMine ? "gradient-primary text-primary-foreground" : "bg-secondary text-secondary-foreground"
                  }`}>
                    {m.text}
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="p-4 border-t border-border">
            <div className="flex gap-2">
              <Button variant="ghost" size="icon" className="shrink-0">
                <Paperclip className="h-4 w-4" />
              </Button>
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && sendMessage()}
                placeholder="Type a message..."
                className="flex-1 h-10 px-3 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring"
              />
              <Button size="icon" onClick={sendMessage} className="shrink-0">
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
