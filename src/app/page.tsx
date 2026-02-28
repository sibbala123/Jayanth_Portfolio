"use client";

import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Chat from "../components/Chat";
import ExplainPanel from "../components/ExplainPanel";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Database,
  Cloud,
  BarChart3,
  Bot,
  GraduationCap,
  Code2,
  ChevronDown,
  ArrowRight,
  Terminal,
  Zap,
  Globe,
  Layout,
  Cpu,
  Microscope,
  Github
} from "lucide-react";

export default function Home() {
  const [traces, setTraces] = useState<any[]>([]);
  const [showExplain, setShowExplain] = useState(false);

  const handleNewMessage = (msg: any) => {
    if (msg.traces) setTraces(msg.traces);
  };

  return (
    <div className="flex flex-col min-h-screen font-sans">
      <Navbar />

      <main className="flex-1 bg-dot-grid">
        {/* HERO SECTION */}
        <section className="relative min-h-screen flex items-center justify-center pt-20 pb-32 overflow-hidden px-6">
          <div className="absolute top-1/4 -left-20 w-80 h-80 bg-primary/10 rounded-full blur-[100px] animate-pulse-soft" />
          <div className="absolute bottom-1/4 -right-20 w-80 h-80 bg-accent/20 rounded-full blur-[100px] animate-pulse-soft" />

          <div className="container mx-auto max-w-5xl z-10 text-center">
            <div className="mb-6 inline-flex items-center gap-2 border px-3 py-1 rounded-full bg-background/50 backdrop-blur-sm shadow-sm animate-in fade-in slide-in-from-bottom-4 duration-700">
              <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20">Now: MS @ CU Boulder</Badge>
              <div className="w-1 h-1 rounded-full bg-muted-foreground/30" />
              <span className="text-xs font-medium text-muted-foreground tracking-tight">GPA: 4.0/4.0</span>
            </div>

            <div className="terminal-box mx-auto max-w-2xl text-left scale-[0.95] md:scale-100 animate-in zoom-in-95 duration-700 mb-12">
              <div className="flex gap-1.5 mb-4">
                <div className="w-3 h-3 rounded-full bg-[#ff5f56]" />
                <div className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
                <div className="w-3 h-3 rounded-full bg-[#27c93f]" />
              </div>
              <div className="space-y-1 font-mono text-[13px] md:text-sm">
                <p className="opacity-50 tracking-tighter">$ train-model --optimize=true --deploy=auto</p>
                <div className="flex gap-2 text-primary font-bold">
                  <span>jayanth@ml:~$</span>
                  <span className="text-foreground animate-pulse">whoami</span>
                </div>
                <h1 className="text-3xl md:text-5xl font-bold tracking-tight mb-2 text-white">
                  Jayanth Sibbala
                </h1>
                <p className="text-[#06b6d4] text-lg font-bold md:text-xl mb-4">
                  Data Scientist & ML Engineer
                </p>
                <div className="flex flex-wrap gap-2 pt-2">
                  {["Data Engineering", "Cloud", "Analytics", "AI", "Research"].map((tag) => (
                    <span key={tag} className="text-[10px] md:text-xs bg-white/5 px-2 py-0.5 rounded border border-white/10 opacity-70">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed animate-in fade-in slide-in-from-bottom-6 duration-1000">
              Architecting cloud-native AI infrastructure, building scalable MLOps pipelines,
              and creating intelligent platforms that leverage cutting-edge AI.
            </p>

            <div className="flex flex-wrap gap-4 justify-center animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-200">
              <Button size="lg" className="rounded-full px-8 shadow-lg shadow-primary/20 gap-2" asChild>
                <a href="#chat">Ask my AI Assistant <ArrowRight className="h-4 w-4" /></a>
              </Button>
              <Button variant="outline" size="lg" className="rounded-full px-8 border-primary/20 hover:bg-primary/5 gap-2" asChild>
                <a href="https://github.com/sibbala123" target="_blank">View Projects <Github className="h-4 w-4" /></a>
              </Button>
            </div>

            <div className="mt-20 flex justify-center animate-bounce">
              <a href="#about" aria-label="Scroll to About">
                <ChevronDown className="h-6 w-6 text-muted-foreground/50 hover:text-primary transition-colors cursor-pointer" />
              </a>
            </div>
          </div>
        </section>

        {/* METRICS & IMPACT */}
        <section id="about" className="py-24 bg-muted/30">
          <div className="container mx-auto px-6 max-w-6xl">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              {[
                { val: "100K+", label: "Daily Invoices Processed", icon: Database, color: "text-blue-500" },
                { val: "99.9%", label: "Pipeline Uptime Achieved", icon: Zap, color: "text-amber-500" },
                { val: "40%", label: "Reduction in Latency", icon: Layout, color: "text-emerald-500" },
              ].map((stat, i) => (
                <div key={i} className="bg-background rounded-2xl p-8 border border-border/50 shadow-sm hover:shadow-md transition-shadow group flex flex-col items-center">
                  <div className={`p-3 rounded-xl bg-muted group-hover:bg-primary/5 transition-colors mb-4 ${stat.color}`}>
                    <stat.icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-4xl font-bold tracking-tighter mb-1">{stat.val}</h3>
                  <p className="text-sm text-muted-foreground font-medium uppercase tracking-widest">{stat.label}</p>
                </div>
              ))}
            </div>

            <div className="mt-20 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Architecting the Backbone of Modern AI</h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  With a solid foundation in Data Engineering and Cloud Infrastructure from
                  Amadeus Software Labs, I now focus on merging these robust systems with state-of-the-art
                  Agentic AI.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    "Distributed Spark Pipelines",
                    "Azure Cloud (AKS, Databricks)",
                    "Multi-Agent AI Systems",
                    "Acoustic & Linguistic Research"
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                      <span className="text-sm font-medium">{item}</span>
                    </div>
                  ))}
                </div>
                <Button variant="link" className="px-0 gap-2 font-bold group" asChild>
                  <a href="https://linkedin.com/in/jayanth-sibbala-9640301aa/" target="_blank">
                    Read more on LinkedIn <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </a>
                </Button>
              </div>
              <div className="rounded-3xl border bg-background/50 p-2 shadow-xl aspect-square relative group overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 opacity-50 transition-opacity group-hover:opacity-100" />
                <div className="relative h-full w-full bg-grid rounded-[1.25rem] flex items-center justify-center">
                  <Cpu className="h-20 w-20 text-muted-foreground/20 animate-pulse" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CAPABILITIES & SKILLS */}
        <section id="skills" className="py-24 px-6 overflow-hidden relative">
          <div className="container mx-auto max-w-6xl relative z-10">
            <div className="text-center mb-20 space-y-4">
              <h2 className="text-4xl md:text-5xl font-bold tracking-tighter">Core Capabilities</h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                Leveraging cutting-edge technology to build intelligent, scalable, and cost-effective data solutions.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  title: "Data Engineering",
                  desc: "Building high-throughput ETL pipelines with Spark, Kafka, and Snowflake.",
                  icon: Database,
                  points: ["1TB/month data processing", "Distributed Systems", "Schema Enforcement"]
                },
                {
                  title: "Cloud & MLOps",
                  desc: "Designing secure, production-grade cloud infra with Terraform and AKS.",
                  icon: Cloud,
                  points: ["Azure Kubernetes (AKS)", "CI/CD & GitOps", "Infrastructure as Code"]
                },
                {
                  title: "Agentic AI",
                  desc: "Developing autonomous, reasoning systems using multi-agent LLM frameworks.",
                  icon: Bot,
                  points: ["LangGraph & LangChain", "Retrieval-Only RAG", "Visual Studio AI Agents"]
                },
                {
                  title: "Analytics & BI",
                  desc: "Transforming raw data into actionable insights via predictive models.",
                  icon: BarChart3,
                  points: ["Predictive Analytics", "Tableau/Power BI Dashboards", "KPI Definition"]
                },
                {
                  title: "Research Focus",
                  desc: "Studying the intersection of human behavior and computational models.",
                  icon: Microscope,
                  points: ["Acoustic & Linguistic Features", "Cognitive Science", "LLM Benchmark Research"]
                },
                {
                  title: "Data Scientist",
                  desc: "Solving complex problems using statistics, machine learning and code.",
                  icon: GraduationCap,
                  points: ["Deep Learning Models", "Statistical Modeling", "Python / SQL / C++"]
                }
              ].map((card, i) => (
                <div key={i} className="bg-background border rounded-2xl p-8 hover:border-primary/50 transition-all hover:shadow-xl hover:-translate-y-1 relative group">
                  <div className="p-3 rounded-xl bg-muted w-fit mb-6 text-primary group-hover:bg-primary transition-colors group-hover:text-white">
                    <card.icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{card.title}</h3>
                  <p className="text-sm text-muted-foreground mb-6 leading-relaxed">{card.desc}</p>
                  <ul className="space-y-3">
                    {card.points.map((pt) => (
                      <li key={pt} className="flex items-center gap-2 text-xs font-medium text-foreground/80">
                        <Zap className="h-3 w-3 text-primary" /> {pt}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PROJECTS HIGHLIGHT */}
        <section id="projects" className="py-24 bg-muted/20">
          <div className="container mx-auto px-6 max-w-6xl">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
              <div className="space-y-4">
                <h2 className="text-4xl font-bold tracking-tighter">Featured Projects</h2>
                <p className="text-muted-foreground text-lg max-w-xl">
                  A selection of my recent work spanning cloud Native APIs, RAG frameworks, and research studies.
                </p>
              </div>
              <Button variant="outline" className="rounded-full gap-2 border-primary/20" asChild>
                <a href="https://github.com/sibbala123" target="_blank">Explore all on GitHub <ArrowRight className="h-4 w-4" /></a>
              </Button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {[
                {
                  title: "VS Code AI Assistant (AKS)",
                  desc: "Production-grade AI assistant deployed on Azure AKS with autoscaling. sustaining <200ms latency.",
                  tech: ["AKS", "Ollama", "Qwen 2.5", "TypeScript"],
                  link: "#"
                },
                {
                  title: "Retrieval-Only RAG",
                  desc: "Experimentation framework over resume corpus using FAISS, improving precision from 0.31 to 0.39.",
                  tech: ["FAISS", "Python", "MMR Retrieval", "NLP"],
                  link: "#"
                },
                {
                  title: "Kubernetes Music API",
                  desc: "REST API for audio source separation implementing orchestration and pod scaling for batch workloads.",
                  tech: ["Kubernetes", "PyTorch", "Docker", "Job Orchestration"],
                  link: "#"
                },
                {
                  title: "Gender & Team Performance",
                  desc: "Academic study using LSTM/Transformers to predict team performance via acoustic features.",
                  tech: ["PyTorch", "OpenSMILE", "LSTM", "Transformer"],
                  link: "#"
                }
              ].map((proj, i) => (
                <div key={i} className="group flex flex-col bg-background border rounded-[2rem] overflow-hidden hover:shadow-2xl transition-all duration-500 hover:border-primary/30">
                  <div className="p-8 md:p-10 flex flex-col flex-1">
                    <div className="flex flex-wrap gap-2 mb-6">
                      {proj.tech.map(t => <Badge key={t} variant="secondary" className="font-mono text-[10px] bg-muted/50">{t}</Badge>)}
                    </div>
                    <h3 className="text-2xl font-bold mb-4 group-hover:text-primary transition-colors">{proj.title}</h3>
                    <p className="text-muted-foreground leading-relaxed flex-1 mb-8">{proj.desc}</p>
                    <div className="pt-6 border-t">
                      <Button variant="ghost" className="px-0 group/btn gap-2 font-bold" asChild>
                        <a href={proj.link}>View Project <ArrowRight className="h-4 w-4 group-btn:translate-x-1 transition-transform" /></a>
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CHAT SECTION */}
        <section id="chat" className="py-24 px-6 bg-background relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-border to-transparent" />
          <div className="container mx-auto max-w-5xl relative z-10">
            <div className="text-center mb-16 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 text-amber-600 border border-amber-500/20 text-xs font-bold uppercase tracking-widest mb-4">
                <Zap className="h-3 w-3 fill-amber-500" /> Under Construction
              </div>
              <h2 className="text-4xl font-bold tracking-tighter">AI Assistant Project</h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                I'm currently training a custom LLM to provide deeper insights into my specific technical workflows.
                Stay tuned for the fully autonomous integration.
              </p>
            </div>

            <div className="flex flex-col lg:flex-row gap-6 h-[700px] max-h-[80vh]">
              <div className={`flex-1 flex flex-col transition-all duration-300 ${showExplain ? "lg:w-2/3" : "w-full"}`}>
                <Chat onMessageSent={handleNewMessage} />
                <div className="mt-4 flex justify-end">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setShowExplain(!showExplain)}
                    className="text-xs gap-2 text-muted-foreground"
                  >
                    {showExplain ? "Hide reasoning" : "Peek behind the scenes"}
                    <Zap className={`h-3 w-3 ${showExplain ? "fill-primary text-primary" : ""}`} />
                  </Button>
                </div>
              </div>

              {showExplain && (
                <div className="lg:w-1/3 animate-in slide-in-from-right duration-300">
                  <ExplainPanel traces={traces} />
                </div>
              )}
            </div>
          </div>
        </section>

        {/* CTA SECTION */}
        <section id="contact" className="py-32 px-6">
          <div className="container mx-auto max-w-4xl bg-primary text-primary-foreground rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32 blur-[80px]" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/10 rounded-full -ml-32 -mb-32 blur-[80px]" />

            <div className="relative z-10 space-y-8">
              <h2 className="text-4xl md:text-6xl font-bold tracking-tighter leading-tight">
                Let's build something <br /> amazing together.
              </h2>
              <p className="text-primary-foreground/80 text-lg md:text-xl max-w-xl mx-auto">
                Currently open to collaborative research, open-source projects, and full-time opportunities in 2027.
              </p>
              <div className="flex flex-wrap gap-4 justify-center">
                <Button size="lg" variant="secondary" className="rounded-full px-10 font-bold h-14" asChild>
                  <a href="mailto:jayanthsibbala123@gmail.com">Send an Email</a>
                </Button>
                <Button size="lg" className="rounded-full px-10 font-bold h-14 bg-white text-primary hover:bg-white/90" asChild>
                  <a href="https://linkedin.com/in/jayanth-sibbala-9640301aa/" target="_blank">Connect on LinkedIn</a>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
