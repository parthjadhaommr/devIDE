import { Button } from "@/components/ui/button";
import { Play, ArrowRight, Code, Terminal, Braces } from "lucide-react";

const HeroSection = () => {
    return (
        <section className="min-h-screen flex items-center justify-center pt-20 pb-16 px-4">
            <div className="container mx-auto max-w-4xl">
                <div className="text-center space-y-12">
                    {/* Hero Title with Terminal Aesthetic */}
                    <div className="space-y-6">
                        <div className="flex items-center justify-center gap-2 text-lg text-muted-foreground font-mono">
                            <Braces className="h-5 w-5 text-primary" />
                            <span>Welcome to the future of coding</span>
                            <Braces className="h-5 w-5 text-primary" />
                        </div>

                        <h1 className="font-mono text-4xl md:text-5xl lg:text-7xl font-bold leading-tight">
                            <span className="text-primary">{">"}</span>{" "}
                            <span className="text-foreground">Turn your idea into an app</span>
                            <span className="typing-cursor"></span>
                        </h1>

                        {/* Subtitle */}
                        <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-3xl mx-auto">
                            An online IDE crafted for speed and simplicity. Build, test, and launch your ideas &mdash; right from your browser.
                        </p>
                    </div>

                    {/* CTA Buttons */}
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Button
                            size="lg"
                            className="bg-primary text-primary-foreground hover:bg-primary/90 glow-primary hover-glow text-lg px-8 py-4 font-medium"
                        >
                            <Play className="mr-2 h-5 w-5" />
                            Start Coding
                        </Button>

                        <Button
                            variant="outline"
                            size="lg"
                            className="border-border text-foreground hover:bg-secondary/50 hover:text-primary transition-all duration-300 text-lg px-8 py-4"
                        >
                            View Demo
                            <ArrowRight className="ml-2 h-5 w-5" />
                        </Button>
                    </div>

                    {/* Enhanced Code Snippets */}
                    <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
                        {/* Terminal Window 1 */}
                        <div className="terminal-window p-4">
                            <div className="flex items-center gap-2 mb-3 pb-2 border-b border-border">
                                <div className="w-3 h-3 rounded-full bg-destructive"></div>
                                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                                <div className="w-3 h-3 rounded-full bg-green-500"></div>
                                <Terminal className="h-3 w-3 text-muted-foreground ml-2" />
                                <span className="text-xs text-muted-foreground font-mono">main.js</span>
                            </div>
                            <div className="font-mono text-sm space-y-1">
                                <div>
                                    <span className="syntax-keyword">const</span>{" "}
                                    <span className="text-foreground">app</span>{" "}
                                    <span className="text-muted-foreground">=</span>{" "}
                                    <span className="syntax-string">&quot;amazing&quot;</span>
                                </div>
                                <div>
                                    <span className="syntax-keyword">console</span>
                                    <span className="text-muted-foreground">.</span>
                                    <span className="syntax-keyword">log</span>
                                    <span className="text-muted-foreground">(</span>
                                    <span className="text-terminal-cyan">app</span>
                                    <span className="text-muted-foreground">)</span>
                                </div>
                            </div>
                        </div>

                        {/* Terminal Window 2 */}
                        <div className="terminal-window p-4">
                            <div className="flex items-center gap-2 mb-3 pb-2 border-b border-border">
                                <div className="w-3 h-3 rounded-full bg-destructive"></div>
                                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                                <div className="w-3 h-3 rounded-full bg-green-500"></div>
                                <Code className="h-3 w-3 text-muted-foreground ml-2" />
                                <span className="text-xs text-muted-foreground font-mono">api.js</span>
                            </div>
                            <div className="font-mono text-sm space-y-1">
                                <div>
                                    <span className="syntax-keyword">export</span>{" "}
                                    <span className="syntax-keyword">default</span>{" "}
                                    <span className="text-muted-foreground">&#123;</span>
                                </div>
                                <div className="ml-4">
                                    <span className="text-terminal-cyan">build</span>
                                    <span className="text-muted-foreground">:</span>{" "}
                                    <span className="syntax-string">&quot;instant&quot;</span>
                                    <span className="text-muted-foreground">,</span>
                                </div>
                                <div className="ml-4">
                                    <span className="text-terminal-cyan">deploy</span>
                                    <span className="text-muted-foreground">:</span>{" "}
                                    <span className="syntax-string">&quot;seamless&quot;</span>
                                </div>
                                <div>
                                    <span className="text-muted-foreground">&#125;</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Code Features */}
                    <div className="flex flex-wrap justify-center gap-6 text-sm text-muted-foreground font-mono">
                        <div className="flex items-center gap-2">
                            <span className="text-terminal-cyan">●</span>
                            <span>Cloud-native IDE</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="text-terminal-cyan">●</span>
                            <span>Zero setup required</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HeroSection;