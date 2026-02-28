"use client";

import Link from "next/link";
import { Github, Linkedin, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Navbar() {
    return (
        <header className="fixed top-0 w-full z-50 border-b bg-background/80 backdrop-blur-md">
            <div className="container mx-auto px-6 h-16 flex items-center justify-between">
                <Link href="/" className="text-xl font-bold tracking-tighter hover:opacity-80 transition-opacity">
                    jayanth<span className="text-primary">.ai</span>
                </Link>

                <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
                    <Link href="#about" className="hover:text-primary transition-colors">About</Link>
                    <Link href="#skills" className="hover:text-primary transition-colors">Skills</Link>
                    <Link href="#projects" className="hover:text-primary transition-colors">Projects</Link>
                    <Link href="#chat" className="hover:text-primary transition-colors">Assistant</Link>
                </nav>

                <div className="flex items-center gap-3">
                    <Button variant="ghost" size="icon" asChild className="h-9 w-9">
                        <a href="https://github.com/sibbala123" target="_blank" rel="noopener noreferrer">
                            <Github className="h-4 w-4" />
                        </a>
                    </Button>
                    <Button variant="ghost" size="icon" asChild className="h-9 w-9">
                        <a href="https://linkedin.com/in/jayanth-sibbala-9640301aa/" target="_blank" rel="noopener noreferrer">
                            <Linkedin className="h-4 w-4" />
                        </a>
                    </Button>
                    <Button className="hidden sm:flex" asChild>
                        <a href="mailto:jayanthsibbala123@gmail.com?subject=Project Inquiry">Get in Touch</a>
                    </Button>
                </div>
            </div>
        </header >
    );
}
