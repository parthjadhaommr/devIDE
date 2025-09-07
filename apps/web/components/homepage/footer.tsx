import { Github, Twitter, Linkedin } from "lucide-react";

const Footer = () => {
    return (
        <footer className="border-t border-border bg-card/50 backdrop-blur-sm">
            <div className="container mx-auto px-4 py-8">
                <div className="flex flex-col md:flex-row justify-between items-center gap-6">

                    {/* Left Side - Legal Links */}
                    <div className="flex flex-wrap gap-6 text-sm">
                        <a
                            href="#"
                            className="text-muted-foreground hover:text-primary transition-colors duration-300"
                        >
                            Terms of Service
                        </a>
                        <a
                            href="#"
                            className="text-muted-foreground hover:text-primary transition-colors duration-300"
                        >
                            Privacy Policy
                        </a>
                        <a
                            href="#"
                            className="text-muted-foreground hover:text-primary transition-colors duration-300"
                        >
                            Cookies Policy
                        </a>
                    </div>

                    {/* Center - Creator Info */}
                    <div className="text-center">
                        <p className="text-muted-foreground text-sm">
                            Created by{" "}
                            <span className="text-primary font-medium">Parth Jadhao and Ritanshu Patel </span>
                        </p>
                    </div>

                    {/* Right Side - Social Links */}
                    <div className="flex items-center gap-4">
                        <a
                            href="https://github.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-muted-foreground hover:text-primary transition-colors duration-300 hover-glow p-2 rounded-md hover:bg-secondary/50"
                            aria-label="GitHub"
                        >
                            <Github size={20} />
                        </a>
                        <a
                            href="https://twitter.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-muted-foreground hover:text-primary transition-colors duration-300 hover-glow p-2 rounded-md hover:bg-secondary/50"
                            aria-label="Twitter"
                        >
                            <Twitter size={20} />
                        </a>
                        <a
                            href="https://linkedin.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-muted-foreground hover:text-primary transition-colors duration-300 hover-glow p-2 rounded-md hover:bg-secondary/50"
                            aria-label="LinkedIn"
                        >
                            <Linkedin size={20} />
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;