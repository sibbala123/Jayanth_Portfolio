"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Zap, ArrowRight, CheckCircle2, Activity } from "lucide-react";

export default function ExplainPanel({ traces }: { traces: any[] }) {
    return (
        <Card className="h-full border rounded-[2rem] shadow-sm bg-background border-border/50 overflow-hidden">
            <CardHeader className="px-6 py-5 border-b bg-muted/20">
                <div className="flex items-center gap-2">
                    <Activity className="h-4 w-4 text-primary" />
                    <CardTitle className="text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground">
                        Agent Reasoning
                    </CardTitle>
                </div>
            </CardHeader>
            <CardContent className="p-0 relative">
                <div className="absolute inset-0 bg-dot-grid opacity-20 pointer-events-none" />
                <ScrollArea className="h-full">
                    {!traces.length ? (
                        <div className="p-12 text-center space-y-4">
                            <div className="mx-auto w-10 h-10 rounded-full bg-muted flex items-center justify-center text-muted-foreground/30">
                                <Zap className="h-5 w-5" />
                            </div>
                            <p className="text-xs text-muted-foreground font-medium italic">
                                Waiting for agent activity...
                            </p>
                        </div>
                    ) : (
                        <div className="p-6 space-y-8 relative">
                            {/* Vertical Timeline Line */}
                            <div className="absolute left-9 top-10 bottom-10 w-px bg-border/50" />

                            {traces.map((trace, i) => (
                                <div key={i} className="relative pl-10 animate-in fade-in slide-in-from-right-4 duration-500 delay-[100ms] group">
                                    {/* Timeline Dot */}
                                    <div className="absolute left-[10.5px] top-1.5 w-4 h-4 rounded-full border-2 border-background bg-muted flex items-center justify-center z-10 group-last:bg-primary group-last:border-primary/20">
                                        {i === traces.length - 1 ? (
                                            <CheckCircle2 className="h-2.5 w-2.5 text-white" />
                                        ) : (
                                            <div className="w-1.5 h-1.5 rounded-full bg-border" />
                                        )}
                                    </div>

                                    <div className="space-y-3">
                                        <div className="flex items-center gap-2">
                                            <Badge variant="outline" className="text-[9px] font-mono px-1.5 py-0 bg-background">
                                                STEP {i + 1}
                                            </Badge>
                                            <span className="text-[11px] font-bold uppercase tracking-tight">{trace.step}</span>
                                        </div>

                                        <div className="bg-muted/30 rounded-xl p-3 border border-border/30 space-y-2.5 shadow-sm">
                                            {trace.decision && (
                                                <div className="flex flex-col gap-1">
                                                    <span className="text-[9px] font-bold uppercase text-muted-foreground tracking-wider">Decision</span>
                                                    <div className="flex items-center gap-2">
                                                        <ArrowRight className="h-3 w-3 text-primary/50" />
                                                        <code className="text-xs font-mono font-bold text-primary">{trace.decision}</code>
                                                    </div>
                                                </div>
                                            )}
                                            {trace.action && (
                                                <div className="flex flex-col gap-1 pt-1 border-t border-border/20">
                                                    <span className="text-[9px] font-bold uppercase text-muted-foreground tracking-wider">Action</span>
                                                    <span className="text-xs font-medium">{trace.action}</span>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </ScrollArea>
            </CardContent>
        </Card>
    );
}
