import { Github, Linkedin, Mail } from "lucide-react";

export default function Footer() {
    return (
        <footer className="border-t bg-muted/30 py-12">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row justify-between items-center gap-8">
                    <div>
                        <h3 className="text-lg font-bold tracking-tighter">jayanth<span className="text-primary">.ai</span></h3>
                        <p className="text-sm text-muted-foreground mt-2 max-w-xs">
                            Building the future of data engineering and agentic AI.
                            Based in Boulder, CO.
                        </p>
                    </div>

                    <div className="flex flex-col items-center md:items-end gap-4">
                        <div className="flex gap-4">
                            <a href="https://github.com/sibbala123" target="_blank" className="text-muted-foreground hover:text-primary transition-colors">
                                <Github className="h-5 w-5" />
                            </a>
                            <a href="https://linkedin.com/in/jayanth-sibbala-9640301aa/" target="_blank" className="text-muted-foreground hover:text-primary transition-colors">
                                <Linkedin className="h-5 w-5" />
                            </a>
                            <a href="mailto:jayanthsibbala123@gmail.com" className="text-muted-foreground hover:text-primary transition-colors">
                                <Mail className="h-5 w-5" />
                            </a>
                        </div>
                        <p className="text-xs text-muted-foreground">
                            © {new Date().getFullYear()} Jayanth Sibbala. Built with Next.js & FastAPI.
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
}
