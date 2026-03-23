"use client";

import { useState, useRef, useEffect } from "react";
import { MessageSquare, X, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type Message = {
    role: "user" | "bot";
    content: string;
};

const initialMessages: Message[] = [
    { role: "bot", content: "Hi there! I'm the PrintPackJobs AI Assistant. How can I help you today?" }
];

export default function Chatbot() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<Message[]>(initialMessages);
    const [input, setInput] = useState("");
    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages, isOpen]);

    const handleSend = () => {
        if (!input.trim()) return;

        const userMessage: Message = { role: "user", content: input };
        setMessages((prev) => [...prev, userMessage]);
        setInput("");

        // Simulate AI thinking and generic response
        setTimeout(() => {
            const lowerInput = userMessage.content.toLowerCase();
            let botResponse = "I am a demo AI. For the MVP, I don't have a live backend connected.";

            if (lowerInput.includes("job") || lowerInput.includes("apply")) {
                botResponse = "To apply for jobs, navigate to the Jobs tab and click on any posting to read the description and submit your profile!";
            } else if (lowerInput.includes("company") || lowerInput.includes("employer") || lowerInput.includes("post")) {
                botResponse = "If you are an Employer, you can post a new role by logging into your Company Dashboard and clicking 'Post a New Job'.";
            } else if (lowerInput.includes("hello") || lowerInput.includes("hi")) {
                botResponse = "Hello! Looking for talent or a new role in the printing industry?";
            }

            setMessages((prev) => [...prev, { role: "bot", content: botResponse }]);
        }, 1000);
    };

    return (
        <>
            {/* Floating Button */}
            <Button
                className="fixed bottom-6 right-6 h-14 w-14 rounded-full shadow-lg z-50 p-0 hover:scale-105 transition-transform"
                onClick={() => setIsOpen(true)}
                style={{ display: isOpen ? "none" : "flex" }}
            >
                <MessageSquare className="h-6 w-6" />
            </Button>

            {/* Chat Window */}
            {isOpen && (
                <div className="fixed bottom-6 right-6 w-80 sm:w-96 h-[500px] bg-background border rounded-2xl shadow-2xl flex flex-col z-50 overflow-hidden animate-in fade-in slide-in-from-bottom-8">
                    {/* Header */}
                    <div className="bg-primary text-primary-foreground p-4 flex justify-between items-center">
                        <div>
                            <h3 className="font-bold">PrintPack AI</h3>
                            <p className="text-xs opacity-80">Online</p>
                        </div>
                        <Button variant="ghost" size="icon" className="hover:bg-primary/90 rounded-full h-8 w-8" onClick={() => setIsOpen(false)}>
                            <X className="h-5 w-5" />
                        </Button>
                    </div>

                    {/* Message Area */}
                    <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-muted/20" ref={scrollRef}>
                        {messages.map((msg, i) => (
                            <div key={i} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                                <div
                                    className={`max-w-[80%] p-3 rounded-2xl text-sm ${msg.role === "user"
                                            ? "bg-primary text-primary-foreground rounded-br-none"
                                            : "bg-muted text-foreground rounded-bl-none border"
                                        }`}
                                >
                                    {msg.content}
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Input Area */}
                    <div className="p-3 border-t bg-background flex flex-col gap-2">
                        <div className="flex gap-2">
                            <Input
                                placeholder="Type your message..."
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                onKeyDown={(e) => e.key === "Enter" && handleSend()}
                                className="flex-1 rounded-full focus-visible:ring-1"
                            />
                            <Button size="icon" className="rounded-full shrink-0" onClick={handleSend}>
                                <Send className="h-4 w-4" />
                            </Button>
                        </div>
                        <p className="text-[10px] text-center text-muted-foreground mr-12">
                            AI can make mistakes. Mock MVP behavior.
                        </p>
                    </div>
                </div>
            )}
        </>
    );
}
