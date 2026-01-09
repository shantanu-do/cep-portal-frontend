import { useState } from 'react';
import { MessageSquare, X, Send, Bot } from 'lucide-react';
import clsx from 'clsx';

export default function Chatbot() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        { id: 1, text: "Hello! I'm your Energy AI assistant. Ask me about your portfolio performance, contract details, or savings opportunities.", sender: 'bot' }
    ]);
    const [input, setInput] = useState('');

    const handleSend = () => {
        if (!input.trim()) return;

        setMessages(prev => [...prev, { id: Date.now(), text: input, sender: 'user' }]);
        setInput('');

        // Auto-reply simulation
        setTimeout(() => {
            setMessages(prev => [...prev, { id: Date.now() + 1, text: "I've analyzed your request. Based on current trends, shifting load to off-peak hours at the Texas site could save approx. $1,200 this month.", sender: 'bot' }]);
        }, 1000);
    };

    return (
        <>
            <button
                onClick={() => setIsOpen(true)}
                className={clsx(
                    "fixed bottom-6 right-6 p-4 bg-primary-600 text-white rounded-full shadow-lg hover:bg-primary-700 transition-all z-50",
                    isOpen ? "scale-0 opacity-0" : "scale-100 opacity-100"
                )}
            >
                <MessageSquare className="w-6 h-6" />
            </button>

            <div className={clsx(
                "fixed bottom-6 right-6 w-96 h-[500px] bg-white rounded-2xl shadow-xl border border-gray-200 flex flex-col transition-all z-50",
                isOpen ? "translate-y-0 opacity-100 pointer-events-auto" : "translate-y-10 opacity-0 pointer-events-none"
            )}>
                {/* Header */}
                <div className="p-4 bg-primary-600 text-white rounded-t-2xl flex justify-between items-center shadow-sm">
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                            <Bot className="w-5 h-5" />
                        </div>
                        <div>
                            <h3 className="font-bold text-sm">Energy AI</h3>
                            <p className="text-xs text-primary-200">Online</p>
                        </div>
                    </div>
                    <button onClick={() => setIsOpen(false)} className="p-1 hover:bg-white/10 rounded-lg">
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {/* Messages */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
                    {messages.map(msg => (
                        <div key={msg.id} className={clsx("flex", msg.sender === 'user' ? "justify-end" : "justify-start")}>
                            <div className={clsx(
                                "max-w-[80%] p-3 rounded-2xl text-sm shadow-sm",
                                msg.sender === 'user'
                                    ? "bg-primary-600 text-white rounded-br-none"
                                    : "bg-white text-gray-800 border border-gray-100 rounded-bl-none"
                            )}>
                                {msg.text}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Input */}
                <div className="p-4 border-t border-gray-100 bg-white rounded-b-2xl">
                    <form
                        onSubmit={(e) => { e.preventDefault(); handleSend(); }}
                        className="flex gap-2"
                    >
                        <input
                            type="text"
                            placeholder="Type your question..."
                            className="flex-1 px-4 py-2 bg-gray-100 border-transparent rounded-full text-sm focus:bg-white focus:ring-2 focus:ring-primary-500 focus:outline-none transition-all"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                        />
                        <button
                            type="submit"
                            className="p-2 bg-primary-600 text-white rounded-full hover:bg-primary-700 transition-colors"
                        >
                            <Send className="w-4 h-4" />
                        </button>
                    </form>
                </div>
            </div>
        </>
    );
}
