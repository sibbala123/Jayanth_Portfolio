"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { Send, Bot, User, Sparkles, Terminal } from "lucide-react";

interface Message {
    role: "user" | "assistant";
    content: string;
    agent?: string;
    sources?: any[];
    traces?: any[];
}

export default function Chat({ onMessageSent }: { onMessageSent: (message: Message) => void }) {
    const [messages, setMessages] = useState<Message[]>([]);
    const [input, setInput] = useState("");
    const [loading, setLoading] = useState(false);

    const sendMessage = async () => {
        if (!input.trim()) return;

        const userMsg: Message = { role: "user", content: input };
        setMessages((prev) => [...prev, userMsg]);
        setInput("");
        setLoading(true);

        try {
            const res = await fetch("http://localhost:8000/chat", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ message: input, history: [] }),
            });
            const data = await res.json();
            const assistantMsg: Message = {
                role: "assistant",
                content: data.response,
                agent: data.agent,
                sources: data.sources,
                traces: data.traces,
            };
            setMessages((prev) => [...prev, assistantMsg]);
            onMessageSent(assistantMsg);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <Card className="flex flex-col h-full border rounded-[2rem] shadow-sm bg-background overflow-hidden border-border/50">
            <CardHeader className="flex flex-row items-center justify-between border-b px-8 py-5 bg-muted/20">
                <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-primary/10 text-primary">
                        <Bot className="h-5 w-5" />
                    </div>
                    <div>
                        <CardTitle className="text-lg font-bold tracking-tight">
                            Jayanth AI <span className="text-primary/50 text-sm font-medium">Assistant</span>
                        </CardTitle>
                        <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-widest">Protocol v1.0.4</p>
                    </div>
                </div>
                {loading && (
                    <Badge variant="secondary" className="animate-pulse bg-primary/5 text-primary border-primary/20 gap-1.5 py-1">
                        <Sparkles className="h-3 w-3" /> Thinking
                    </Badge>
                )}
            </CardHeader>

            <CardContent className="flex-1 overflow-hidden p-0 relative">
                <div className="absolute inset-0 bg-dot-grid opacity-30 pointer-events-none" />
                <ScrollArea className="h-full px-8 py-6">
                    <div className="space-y-6">
                        {messages.length === 0 && (
                            <div className="py-20 text-center space-y-4">
                                <div className="mx-auto w-12 h-12 rounded-2xl bg-muted flex items-center justify-center text-muted-foreground mb-4">
                                    <Sparkles className="h-6 w-6" />
                                </div>
                                <h3 className="font-bold text-lg tracking-tight">How can I help you?</h3>
                                <p className="text-sm text-muted-foreground max-w-[240px] mx-auto">
                                    Ask about my cloud experience, ML research, or data engineering projects.
                                </p>
                            </div>
                        )}
                        {messages.map((m, i) => (
                            <div
                                key={i}
                                className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
                            >
                                <div className={`flex flex-col gap-1.5 ${m.role === "user" ? "items-end" : "items-start"} max-w-[85%]`}>
                                    <div
                                        className={`px-5 py-3.5 rounded-2xl text-sm leading-relaxed ${m.role === "user"
                                            ? "bg-primary text-primary-foreground shadow-lg shadow-primary/10 rounded-tr-none"
                                            : "bg-muted/50 border border-border/50 rounded-tl-none"
                                            }`}
                                    >
                                        {m.content}
                                    </div>
                                    {m.agent && (
                                        <Badge variant="outline" className="text-[9px] font-bold uppercase tracking-wider py-0 px-1.5 opacity-60">
                                            {m.agent} agent
                                        </Badge>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </ScrollArea>
            </CardContent>

            <div className="p-6 border-t bg-muted/10">
                <div className="flex gap-3 items-center max-w-4xl mx-auto">
                    <div className="flex-1 relative group">
                        <Input
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
                            placeholder="AI Assistant currently offline..."
                            disabled
                            className="w-full h-12 bg-background border-border/50 rounded-xl pr-12 focus-visible:ring-primary/20 focus-visible:border-primary transition-all pr-12 opacity-50 cursor-not-allowed"
                        />
                        <div className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground/30 group-focus-within:text-primary/50 transition-colors">
                            <Terminal className="h-4 w-4" />
                        </div>
                    </div>
                    <Button
                        onClick={sendMessage}
                        disabled
                        size="icon"
                        className="h-12 w-12 rounded-xl shadow-lg shadow-primary/20 shrink-0 opacity-50 cursor-not-allowed"
                    >
                        <Send className="h-5 w-5" />
                    </Button>
                </div>
            </div>
        </Card>
    );
}
