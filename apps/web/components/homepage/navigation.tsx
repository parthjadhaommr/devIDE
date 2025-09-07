import { Button } from "@/components/ui/button";
import { Github } from "lucide-react";

const Navigation = () => {
    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-sm border-b border-border">
            <div className="container mx-auto px-4 py-4 flex items-center justify-between">
                {/* Company Name - Left Side */}
                <div className="font-mono text-xl font-bold text-primary terminal-prompt">
                    DevIDE
                </div>

                {/* Right Side - Buttons */}
                <div className="flex items-center gap-4">
                    {/* GitHub Button */}
                    <Button
                        variant="ghost"
                        size="sm"
                        className="text-foreground hover:text-primary hover:bg-secondary/50 transition-all duration-300"
                        asChild
                    >
                        <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                            <Github size={18} />
                            <span className="hidden sm:inline">GitHub</span>
                        </a>
                    </Button>

                    {/* Login Button */}
                    <Button
                        variant="ghost"
                        size="sm"
                        className="text-foreground hover:text-primary hover:bg-secondary/50 transition-all duration-300"
                    >
                        Login
                    </Button>

                    {/* Sign Up Button */}
                    <Button
                        size="sm"
                        className="bg-primary text-primary-foreground hover:bg-primary/90 glow-primary hover-glow font-medium"
                    >
                        Sign Up
                    </Button>
                </div>
            </div>
        </nav>
    );
};

export default Navigation;