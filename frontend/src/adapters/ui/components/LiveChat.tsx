import React, { useState, useRef, useEffect } from "react";
import { FaComments, FaTimes, FaPaperPlane, FaMicrophone, FaVolumeUp } from "react-icons/fa";

interface Message {
  id: number;
  text: string;
  sender: "user" | "bot";
  timestamp: Date;
}

const LiveChat: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "👋 Welcome! How can we help you optimize your maritime operations today?",
      sender: "bot",
      timestamp: new Date(),
    },
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<any>(null);
  const synthRef = useRef<SpeechSynthesis | null>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  useEffect(() => {
    // Initialize speech synthesis
    if ('speechSynthesis' in window) {
      synthRef.current = window.speechSynthesis;
    }

    // Initialize speech recognition
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = (window as any).webkitSpeechRecognition || (window as any).SpeechRecognition;
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = false;
      recognitionRef.current.lang = 'en-US';

      recognitionRef.current.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setMessage(transcript);
        setIsListening(false);
      };

      recognitionRef.current.onerror = () => {
        setIsListening(false);
      };

      recognitionRef.current.onend = () => {
        setIsListening(false);
      };
    }

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
      if (synthRef.current) {
        synthRef.current.cancel();
      }
    };
  }, []);

  const getBotResponse = (userMessage: string): string => {
    const msg = userMessage.toLowerCase();
    
    if (msg.includes("hello") || msg.includes("hi") || msg.includes("hey")) {
      return "Hello! 👋 How can I assist you today? You can ask about routes, compliance, banking, or pooling.";
    } else if (msg.includes("route") || msg.includes("navigation")) {
      return "For route management, visit our Routes page where you can track GHG emissions and compliance. Need help setting up a route? 🚢";
    } else if (msg.includes("banking") || msg.includes("surplus") || msg.includes("credit")) {
      return "Our Banking & Surplus Manager helps you track compliance balance and manage credits. Check the Banking page for more details! 💰";
    } else if (msg.includes("pool") || msg.includes("alliance")) {
      return "Pool Management allows ships to form alliances. Visit the Pooling page to create or join a pool! 🤝";
    } else if (msg.includes("compare") || msg.includes("comparison")) {
      return "Use our Comparison tool to analyze route emissions against baselines and compliance targets! 📊";
    } else if (msg.includes("help") || msg.includes("support")) {
      return "I'm here to help! You can ask about:\n• Routes Management\n• Banking & Surplus\n• Pool Management\n• Compliance Tracking\n\nOr contact our team directly! 📧";
    } else if (msg.includes("contact") || msg.includes("email") || msg.includes("phone")) {
      return "You can reach us at:\n📧 info@marinetech.com\n📞 +31 20 123 4567\n\nOr visit our Contact page to send a message!";
    } else if (msg.includes("price") || msg.includes("cost") || msg.includes("quote")) {
      return "For pricing information, please click 'Get a Quote' or visit our Contact page. Our team will provide a customized quote based on your needs! 💼";
    } else if (msg.includes("thank") || msg.includes("thanks")) {
      return "You're welcome! Feel free to ask if you need anything else. Happy sailing! ⚓";
    } else if (msg.includes("bye") || msg.includes("goodbye")) {
      return "Goodbye! Have a great day and safe travels! 🌊 Feel free to return anytime.";
    } else {
      return "I'm here to help! Could you please provide more details? You can ask about routes, banking, pooling, or contact our support team. 🤔";
    }
  };

  const speakText = (text: string) => {
    if (synthRef.current && 'speechSynthesis' in window) {
      // Cancel any ongoing speech
      synthRef.current.cancel();
      
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 1.0;
      utterance.pitch = 1.0;
      utterance.volume = 1.0;
      utterance.lang = 'en-US';
      
      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);
      
      synthRef.current.speak(utterance);
    }
  };

  const toggleVoiceInput = () => {
    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
    } else {
      if (recognitionRef.current) {
        recognitionRef.current.start();
        setIsListening(true);
      }
    }
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (message.trim()) {
      // Add user message
      const userMsg: Message = {
        id: messages.length + 1,
        text: message,
        sender: "user",
        timestamp: new Date(),
      };
      setMessages([...messages, userMsg]);
      const userMessage = message;
      setMessage("");
      
      // Show typing indicator
      setIsTyping(true);
      
      // Simulate bot typing delay
      setTimeout(() => {
        setIsTyping(false);
        const botResponse = getBotResponse(userMessage);
        const botMsg: Message = {
          id: messages.length + 2,
          text: botResponse,
          sender: "bot",
          timestamp: new Date(),
        };
        setMessages((prev) => [...prev, botMsg]);
        
        // Speak bot response
        speakText(botResponse);
      }, 1000 + Math.random() * 1000); // Random delay between 1-2 seconds
    }
  };

  return (
    <>
      {/* Chat Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-30 bg-gradient-to-r from-teal-500 to-blue-500 text-white p-3 rounded-full shadow-lg"
        aria-label="Open chat"
      >
        {isOpen ? <FaTimes className="text-xl" /> : <FaComments className="text-xl" />}
        
        {/* Notification badge */}
        {!isOpen && (
          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
            1
          </span>
        )}
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-20 right-6 z-30 w-80 md:w-96 h-96 bg-white dark:bg-slate-800 rounded-2xl shadow-2xl flex flex-col overflow-hidden border border-gray-200 dark:border-slate-700">
          {/* Header */}
          <div className="bg-gradient-to-r from-teal-500 to-blue-500 text-white p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                💬
              </div>
              <div>
                <h3 className="font-bold">Live Support</h3>
                <p className="text-xs opacity-80">We typically reply in minutes</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="hover:bg-white/20 rounded-full p-2 transition"
            >
              <FaTimes />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 p-4 overflow-y-auto bg-gray-50 dark:bg-slate-900">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`mb-3 flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[80%] rounded-lg p-3 ${
                    msg.sender === "user"
                      ? "bg-gradient-to-r from-teal-500 to-blue-500 text-white"
                      : "bg-white dark:bg-slate-700 shadow-sm"
                  }`}
                >
                  {msg.sender === "bot" && (
                    <div className="flex items-center gap-2 mb-1">
                      <div className="w-6 h-6 bg-gradient-to-br from-teal-400 to-blue-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
                        MT
                      </div>
                      <p className="text-xs font-semibold text-gray-800 dark:text-white">
                        MarineTech Support
                      </p>
                    </div>
                  )}
                  <p className={`text-sm whitespace-pre-line ${msg.sender === "user" ? "text-white" : "text-gray-600 dark:text-gray-300"}`}>
                    {msg.text}
                  </p>
                  <p className={`text-xs mt-1 ${msg.sender === "user" ? "text-white/70" : "text-gray-400 dark:text-gray-500"}`}>
                    {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
              </div>
            ))}
            
            {isTyping && (
              <div className="mb-3 flex justify-start">
                <div className="bg-white dark:bg-slate-700 rounded-lg p-3 shadow-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 bg-gradient-to-br from-teal-400 to-blue-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
                      MT
                    </div>
                    <div className="flex gap-1">
                      <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                      <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
                      <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
                    </div>
                  </div>
                </div>
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <form onSubmit={handleSendMessage} className="p-4 bg-white dark:bg-slate-800 border-t border-gray-200 dark:border-slate-700">
            <div className="flex gap-2">
              <button
                type="button"
                onClick={toggleVoiceInput}
                className={`px-3 py-2 rounded-lg transition-all ${
                  isListening
                    ? 'bg-red-500 text-white animate-pulse'
                    : 'bg-gray-100 dark:bg-slate-700 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-slate-600'
                }`}
                title="Voice input"
              >
                <FaMicrophone className={isListening ? 'animate-pulse' : ''} />
              </button>
              <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={isListening ? "Listening..." : "Type or speak your message..."}
                className="flex-1 px-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:outline-none focus:border-teal-500 text-gray-800 dark:text-white dark:bg-slate-700"
              />
              {isSpeaking && (
                <div className="flex items-center px-3 text-teal-500">
                  <FaVolumeUp className="animate-pulse" />
                </div>
              )}
              <button
                type="submit"
                disabled={!message.trim()}
                className="bg-gradient-to-r from-teal-500 to-blue-500 text-white px-4 py-2 rounded-lg hover:shadow-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <FaPaperPlane />
              </button>
            </div>
          </form>
        </div>
      )}
    </>
  );
};

export default LiveChat;
