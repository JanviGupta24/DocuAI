"use client";

import { useEffect, useState, useRef } from "react";
import { useParams, useRouter } from "next/navigation";
import { 
  Send, 
  Bot, 
  User, 
  Loader2, 
  ArrowLeft, 
  Paperclip, 
  FileText, 
  MoreHorizontal,
  ChevronRight,
  ExternalLink,
  BrainCircuit,
  Terminal,
  Shield,
  Mic,
  MicOff
} from "lucide-react";
import client from "@/lib/api/client";
import { Sidebar } from "@/components/Sidebar";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";

export default function ChatPage() {
  const { sessionId } = useParams();
  const router = useRouter();
  const [session, setSession] = useState<any>(null);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [voiceError, setVoiceError] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    fetchSession();
    // Initialize Speech Recognition
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition && !recognitionRef.current) {
      const recognition = new SpeechRecognition();
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.lang = "en-US";

      recognition.onresult = (event: any) => {
        const transcript = Array.from(event.results)
          .map((result: any) => result[0])
          .map((result) => result.transcript)
          .join("");
        setQuery(transcript);
      };

      recognition.onerror = (event: any) => {
        if (event.error === 'network') {
          setVoiceError("Speech service unavailable (Network Error)");
        } else if (event.error !== 'no-speech') {
          setVoiceError(`Speech error: ${event.error}`);
        }
        setIsListening(false);
      };

      recognition.onstart = () => {
        setVoiceError(null);
      };

      recognition.onend = () => {
        setIsListening(false);
      };
      recognitionRef.current = recognition;
    }
  }, [sessionId]);

  const toggleListening = () => {
    if (!recognitionRef.current) return;

    try {
      if (isListening) {
        recognitionRef.current.stop();
      } else {
        setQuery("");
        recognitionRef.current.start();
        setIsListening(true);
      }
    } catch (err) {
      console.error("Speech recognition toggle failed", err);
      setIsListening(false);
    }
  };

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [session?.messages]);

  const fetchSession = async () => {
    try {
      const { data } = await client.get(`/chat/${sessionId}`);
      setSession(data.data);
    } catch (err) {
      console.error("Failed to fetch session", err);
    }
  };

  const handleQuery = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query || loading) return;

    setLoading(true);
    // Optimistic update
    const userMsg = { role: 'user', content: query, timestamp: new Date() };
    setSession((prev: any) => ({
        ...prev,
        messages: [...prev.messages, userMsg]
    }));
    setQuery("");

    try {
      const { data } = await client.post("/chat/query", { sessionId, query });
      setSession(data.data.session);
    } catch (err) {
      console.error("Query failed", err);
    } finally {
      setLoading(false);
    }
  };

  if (!session) return (
    <div className="flex h-screen items-center justify-center bg-surface-900">
        <Loader2 className="h-10 w-10 animate-spin text-brand-primary" />
    </div>
  );

  return (
    <div className="flex h-screen bg-surface-900 text-white selection:bg-brand-primary/30">
      <Sidebar />
      
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Header */}
        <header className="flex h-16 items-center justify-between border-b border-white/5 bg-surface-950/50 px-6 backdrop-blur-xl">
          <div className="flex items-center space-x-4">
            <button onClick={() => router.back()} className="rounded-lg p-2 text-surface-400 hover:bg-white/5 hover:text-white transition-colors">
              <ArrowLeft className="h-5 w-5" />
            </button>
            <div className="h-6 w-px bg-surface-800" />
            <div>
              <h1 className="text-sm font-bold tracking-tight">{session.title || "New Chat Session"}</h1>
              <p className="text-[10px] uppercase tracking-widest text-brand-primary font-bold">Local Analysis Active</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <Button variant="ghost" size="sm" className="h-9 w-9 p-0 rounded-lg">
                <MoreHorizontal className="h-5 w-5" />
            </Button>
          </div>
        </header>

        {/* Chat Messages */}
        <main className="flex-1 overflow-y-auto bg-gradient-brand px-4 py-8">
          <div className="mx-auto max-w-4xl space-y-8">
            {session.messages.map((msg: any, i: number) => (
              <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-in fade-in slide-in-from-bottom-4 duration-500`}>
                <div className={`flex max-w-[85%] items-start space-x-4 ${msg.role === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}>
                  <div className={cn(
                    "flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl shadow-lg",
                    msg.role === 'user' 
                      ? "bg-brand-primary text-white" 
                      : "bg-surface-800 border border-white/10 text-brand-primary"
                  )}>
                    {msg.role === 'user' ? <User className="h-5 w-5" /> : <Bot className="h-5 w-5" />}
                  </div>
                  
                  <div className="space-y-2">
                    <div className={cn(
                        "rounded-3xl p-5 text-[15px] leading-relaxed shadow-xl",
                        msg.role === 'user'
                            ? "bg-brand-primary text-white rounded-tr-none"
                            : "glass-dark text-surface-200 rounded-tl-none border border-white/5"
                    )}>
                      <p className="whitespace-pre-wrap">{msg.content}</p>
                    </div>

                    {msg.citations?.length > 0 && (
                      <div className="flex flex-wrap gap-2 pt-2">
                        {msg.citations.map((c: any, j: number) => (
                          <div key={j} className="flex items-center space-x-2 rounded-lg border border-white/5 bg-white/5 px-3 py-1.5 text-[11px] font-medium text-surface-400 hover:bg-white/10 transition-colors cursor-pointer group">
                            <FileText className="h-3 w-3 text-brand-primary" />
                            <span className="max-w-[120px] truncate">{c?.content?.substring(0, 30)}...</span>
                            <ChevronRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
            
            {loading && (
              <div className="flex justify-start animate-pulse">
                <div className="flex max-w-[85%] items-start space-x-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-surface-800 border border-white/10 text-brand-primary">
                    <BrainCircuit className="h-5 w-5 animate-spin" />
                  </div>
                  <div className="glass-dark rounded-3xl rounded-tl-none border border-white/5 p-5">
                    <div className="flex space-x-1">
                      <div className="h-2 w-2 animate-bounce rounded-full bg-surface-600" />
                      <div className="h-2 w-2 animate-bounce rounded-full bg-surface-600 [animation-delay:0.2s]" />
                      <div className="h-2 w-2 animate-bounce rounded-full bg-surface-600 [animation-delay:0.4s]" />
                    </div>
                  </div>
                </div>
              </div>
            )}
            <div ref={scrollRef} />
          </div>
        </main>

        {/* Input Area */}
        <footer className="border-t border-white/5 bg-surface-950/80 px-6 py-6 backdrop-blur-xl">
          <div className="mx-auto max-w-4xl">
            {voiceError && (
              <div className="mb-4 flex items-center justify-center space-x-2 rounded-full bg-red-500/10 py-2 text-[11px] font-bold text-red-400 animate-in fade-in slide-in-from-bottom-2 duration-300">
                <span>⚠️ {voiceError}</span>
                <button onClick={() => setVoiceError(null)} className="ml-2 hover:text-white">✕</button>
              </div>
            )}
            <form onSubmit={handleQuery}>
              <div className="relative flex items-end space-x-4 glass-dark rounded-[32px] border border-white/10 p-2 shadow-2xl focus-within:border-brand-primary/50 transition-all">
                <Button variant="ghost" type="button" className="h-12 w-12 rounded-full p-0 text-surface-400 hover:text-white">
                    <Paperclip className="h-5 w-5" />
                </Button>
                
                <Button 
                  variant="ghost" 
                  type="button" 
                  onClick={toggleListening}
                  className={cn(
                    "h-12 w-12 rounded-full p-0 transition-all",
                    isListening ? "bg-red-500/10 text-red-500 animate-pulse" : "text-surface-400 hover:text-white"
                  )}
                >
                    {isListening ? <MicOff className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
                </Button>
                
                <textarea
                    rows={1}
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    onKeyDown={(e) => {
                        if (e.key === 'Enter' && !e.shiftKey) {
                            e.preventDefault();
                            handleQuery(e as any);
                        }
                    }}
                    placeholder="Message DocuMind..."
                    className="flex-1 max-h-48 resize-none bg-transparent py-3 text-base text-white placeholder:text-surface-500 focus:outline-none"
                />

                <Button 
                    type="submit" 
                    disabled={!query || loading}
                    className="h-12 w-12 rounded-full p-0 shadow-lg shadow-brand-primary/20"
                >
                    <Send className="h-5 w-5" />
                </Button>
            </div>
            
            <div className="mt-4 flex items-center justify-center space-x-6 text-[10px] font-bold uppercase tracking-[0.2em] text-surface-600">
                <div className="flex items-center space-x-2">
                    <Shield className="h-3 w-3" />
                    <span>Private Context</span>
                </div>
                <div className="h-1 w-1 rounded-full bg-surface-800" />
                <div className="flex items-center space-x-2">
                    <Terminal className="h-3 w-3" />
                    <span>Llama 3 Local</span>
                </div>
            </div>
          </form>
          </div>
        </footer>
      </div>
    </div>
  );
}
