import React, { useState, useRef, useEffect } from 'react';
import { 
  Send, 
  Sparkles, 
  ShieldAlert, 
  BookOpen, 
  ExternalLink, 
  RotateCcw, 
  HelpCircle,
  AlertTriangle,
  CheckCircle2,
  Leaf
} from 'lucide-react';
import { ChatMessage } from '../types';
import { askAssistant, SUGGESTED_QUESTIONS } from '../services/assistantService';
import { db } from '../services/db';

interface AssistantPageProps {
  onNavigate: (tab: string, entryId?: string) => void;
}

export const AssistantPage: React.FC<AssistantPageProps> = ({ onNavigate }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'msg-welcome',
      sender: 'assistant',
      timestamp: new Date().toISOString(),
      text: `Namaste! I am the **AyurVedaSetu Learning Assistant**, designed to assist your academic study of Indian Knowledge Systems (IKS) and classical Ayurvedic literature.\n\nI answer questions by retrieving verifiable records from our curated repository (including Charaka Samhita, Sushruta Samhita, Ashtanga Hridaya, and the Ayurvedic Pharmacopoeia of India).\n\n* **I do not provide medical advice, diagnosis, or dosage prescriptions.**\n* Every answer lists the exact classical or botanical sources that informed it.`,
      citedSources: [
        {
          title: 'AyurVedaSetu Grounded Knowledge Index',
          sourceType: 'Government / AYUSH',
          citation: 'Curated IKS Academic Corpus',
          url: 'https://ayushportal.nic.in'
        }
      ],
      informedEntries: []
    }
  ]);
  const [inputQuery, setInputQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const chatBottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatBottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handleSend = async (queryText?: string) => {
    const textToSend = (queryText || inputQuery).trim();
    if (!textToSend || isLoading) return;

    setInputQuery('');

    // Add user message
    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: textToSend,
      timestamp: new Date().toISOString()
    };

    setMessages(prev => [...prev, userMsg]);
    setIsLoading(true);

    try {
      db.recordActivity('chat_query', `Inquiry: ${textToSend.slice(0, 45)}...`);
      const assistantResponse = await askAssistant(textToSend);
      setMessages(prev => [...prev, assistantResponse]);
    } catch {
      setMessages(prev => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          sender: 'assistant',
          timestamp: new Date().toISOString(),
          text: `An error occurred while querying the knowledge database. Please try rephrasing your question.`
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleClearChat = () => {
    setMessages([
      {
        id: `msg-reset-${Date.now()}`,
        sender: 'assistant',
        timestamp: new Date().toISOString(),
        text: `Conversation history has been cleared for this session. How may I assist your Ayurvedic and IKS studies?`,
        citedSources: [],
        informedEntries: []
      }
    ]);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-in fade-in duration-150 pb-8">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#E6DCBA] pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#996515]">
              Retrieval-Based Educational AI
            </span>
            <span className="text-[10px] bg-[#E8F2EA] text-[#1E5C36] px-2 py-0.5 rounded font-semibold">
              Grounding: Active
            </span>
          </div>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#163826] mt-1">
            AyurVedaSetu Learning Assistant
          </h1>
          <p className="text-xs text-[#6B5F4A]">
            Contextual question answering strictly cited from classical treatises and official pharmacopoeias
          </p>
        </div>

        <button
          onClick={handleClearChat}
          className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border border-[#D9CDAE] text-[#5C503D] hover:bg-[#F2E8D5] transition-colors self-start sm:self-auto cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset Session</span>
        </button>
      </div>

      {/* Safety Banner */}
      <div className="bg-[#FAF4E6] border border-[#E0D2A7] rounded-xl p-3.5 text-xs text-[#544629] flex items-start gap-2.5">
        <ShieldAlert className="w-4 h-4 text-[#B8860B] shrink-0 mt-0.5" />
        <div>
          <strong>Educational AI Boundary:</strong> This assistant is constrained to provide academic information on classical Indian Knowledge Systems. It refuses medical diagnosis, prescription changes, and dosage recommendations.
        </div>
      </div>

      {/* Chat Messages Container */}
      <div className="bg-white rounded-2xl border border-[#E6DCBA] shadow-2xs h-[520px] flex flex-col overflow-hidden">
        
        {/* Scrollable message feed */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5">
          {messages.map(msg => {
            const isUser = msg.sender === 'user';

            return (
              <div
                key={msg.id}
                className={`flex gap-3 ${isUser ? 'justify-end' : 'justify-start'}`}
              >
                {!isUser && (
                  <div className="w-8 h-8 rounded-lg bg-[#163826] text-[#D4AF37] flex items-center justify-center shrink-0 mt-0.5 shadow-2xs">
                    <Sparkles className="w-4 h-4" />
                  </div>
                )}

                <div className={`max-w-[85%] sm:max-w-[78%] space-y-2.5 ${isUser ? 'items-end' : 'items-start'}`}>
                  
                  {/* Message Bubble */}
                  <div
                    className={`p-4 rounded-2xl text-xs sm:text-sm leading-relaxed ${
                      isUser
                        ? 'bg-[#163826] text-[#FAF7F0] rounded-tr-xs'
                        : msg.isMedicalWarning
                        ? 'bg-[#FFF8F0] border border-[#E8CEB2] text-[#3D2D1E] rounded-tl-xs shadow-2xs'
                        : 'bg-[#FAF7F0] border border-[#EBE1C7] text-[#2D2619] rounded-tl-xs shadow-2xs'
                    }`}
                  >
                    <div className="whitespace-pre-line space-y-2">
                      {msg.text}
                    </div>
                  </div>

                  {/* Informed Entries Drawer (if provided) */}
                  {!isUser && msg.informedEntries && msg.informedEntries.length > 0 && (
                    <div className="p-3 bg-[#F5EEDB] rounded-xl border border-[#E0D4B8] text-xs space-y-1.5">
                      <div className="font-semibold text-[#163826] flex items-center gap-1.5 text-[11px] uppercase tracking-wider">
                        <BookOpen className="w-3.5 h-3.5 text-[#8C6D1F]" />
                        <span>Informed by Curated Knowledge Records:</span>
                      </div>
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {msg.informedEntries.map((rec, i) => (
                          <button
                            key={i}
                            onClick={() => onNavigate('detail', rec.id)}
                            className="px-2.5 py-1 bg-white hover:bg-[#FAF7F0] rounded-md border border-[#D9CDAE] text-[11px] font-semibold text-[#163826] transition-colors flex items-center gap-1 cursor-pointer"
                          >
                            <span>{rec.title}</span>
                            <span className="text-[#8C6D1F]">→</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Cited Sources Drawer (if provided) */}
                  {!isUser && msg.citedSources && msg.citedSources.length > 0 && (
                    <div className="p-3 bg-[#FAF7F0] rounded-xl border border-[#E6DCBA] text-xs space-y-1.5">
                      <div className="font-semibold text-[#4A3E2C] flex items-center gap-1.5 text-[11px] uppercase tracking-wider">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#25613D]" />
                        <span>Exact Cited Sources:</span>
                      </div>
                      <div className="space-y-1 text-[11px] text-[#635540]">
                        {msg.citedSources.map((src, i) => (
                          <div key={i} className="flex items-start justify-between gap-2">
                            <div>
                              <span className="font-semibold text-[#282115]">{src.title}</span>
                              <span className="text-[#8C461F]"> ({src.citation})</span>
                            </div>
                            {src.url && (
                              <a
                                href={src.url}
                                target="_blank"
                                rel="noreferrer"
                                className="text-[#163826] hover:text-[#25613D] shrink-0 font-medium inline-flex items-center gap-0.5"
                              >
                                <span>Verify</span>
                                <ExternalLink className="w-3 h-3" />
                              </a>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                </div>

                {isUser && (
                  <div className="w-8 h-8 rounded-lg bg-[#EFE5CC] text-[#78633B] flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs">
                    You
                  </div>
                )}
              </div>
            );
          })}

          {isLoading && (
            <div className="flex gap-3 justify-start">
              <div className="w-8 h-8 rounded-lg bg-[#163826] text-[#D4AF37] flex items-center justify-center shrink-0">
                <Sparkles className="w-4 h-4 animate-spin" />
              </div>
              <div className="p-3.5 bg-[#FAF7F0] border border-[#EBE1C7] rounded-2xl rounded-tl-xs text-xs text-[#6B5F4A] flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#163826] animate-pulse" />
                <span>Retrieving verified classical records & assembling citations...</span>
              </div>
            </div>
          )}

          <div ref={chatBottomRef} />
        </div>

        {/* Input Bar */}
        <div className="p-3 sm:p-4 border-t border-[#E6DCBA] bg-[#FAF7F0]">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="flex items-center gap-2"
          >
            <input
              type="text"
              value={inputQuery}
              onChange={(e) => setInputQuery(e.target.value)}
              placeholder="Ask about classical texts, Dinacharya, Dravyaguna energetics, or concepts..."
              disabled={isLoading}
              className="flex-1 text-xs sm:text-sm px-4 py-2.5 rounded-xl border border-[#D9CDAE] bg-white text-[#26221D] placeholder-[#8F816A] focus:outline-hidden focus:ring-1 focus:ring-[#163826]"
            />
            <button
              type="submit"
              disabled={isLoading || !inputQuery.trim()}
              className="px-4 py-2.5 rounded-xl bg-[#163826] text-[#FAF7F0] font-semibold text-xs sm:text-sm hover:bg-[#204F36] transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1.5 cursor-pointer shadow-2xs"
            >
              <span>Ask</span>
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>

      </div>

      {/* Suggested Questions Grid */}
      <div className="space-y-2.5">
        <div className="text-xs font-semibold text-[#665B47] flex items-center gap-1.5">
          <HelpCircle className="w-3.5 h-3.5 text-[#8C6D1F]" />
          <span>Suggested Inquiries (Click to Ask):</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {SUGGESTED_QUESTIONS.map((q, idx) => (
            <button
              key={idx}
              onClick={() => handleSend(q)}
              className="p-2.5 text-left rounded-xl bg-white border border-[#E6DCBA] hover:border-[#163826] hover:bg-[#FAF7F0] text-xs text-[#3D3425] transition-colors flex items-center justify-between gap-2 cursor-pointer"
            >
              <span className="line-clamp-1">{q}</span>
              <span className="text-[#8C6D1F] shrink-0 font-bold">→</span>
            </button>
          ))}
        </div>
      </div>

    </div>
  );
};
