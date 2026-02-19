export default function Footer() {
    return (
        <footer className="border-t border-border bg-surface/50">
            <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12 lg:py-14">
                <div className="grid md:grid-cols-3 gap-10">
                    {/* Brand */}
                    <div className="md:col-span-1">
                        <div className="flex items-center gap-2 mb-3">
                            <div className="w-7 h-7 rounded-lg bg-primary flex items-center justify-center">
                                <svg width="14" height="14" viewBox="0 0 18 18" fill="none">
                                    <path
                                        d="M3 9L7.5 13.5L15 4.5"
                                        stroke="white"
                                        strokeWidth="2.5"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                </svg>
                            </div>
                            <span className="text-lg font-semibold text-foreground tracking-tight">
                                TaskFlow
                            </span>
                        </div>
                        <p className="text-sm text-muted leading-relaxed max-w-xs">
                            Simple, focused task management for small teams and growing
                            startups. Get organized, ship faster.
                        </p>
                    </div>

                    {/* Links */}
                    <div>
                        <h4 className="text-xs font-semibold text-foreground uppercase tracking-wider mb-4">
                            Product
                        </h4>
                        <ul className="space-y-2.5">
                            {["Features", "How It Works", "Login", "Start Free"].map(
                                (link) => (
                                    <li key={link}>
                                        <a
                                            href="#"
                                            className="text-sm text-muted hover:text-foreground transition-colors"
                                        >
                                            {link}
                                        </a>
                                    </li>
                                )
                            )}
                        </ul>
                    </div>

                    {/* Social & Legal */}
                    <div>
                        <h4 className="text-xs font-semibold text-foreground uppercase tracking-wider mb-4">
                            Connect
                        </h4>
                        <div className="flex items-center gap-3 mb-6">
                            {/* Twitter/X */}
                            <a
                                href="#"
                                className="w-9 h-9 rounded-lg bg-surface border border-border flex items-center justify-center hover:bg-surface-hover transition-colors"
                                aria-label="Twitter"
                            >
                                <svg className="w-4 h-4 text-muted" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                                </svg>
                            </a>
                            {/* LinkedIn */}
                            <a
                                href="#"
                                className="w-9 h-9 rounded-lg bg-surface border border-border flex items-center justify-center hover:bg-surface-hover transition-colors"
                                aria-label="LinkedIn"
                            >
                                <svg className="w-4 h-4 text-muted" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                                </svg>
                            </a>
                            {/* GitHub */}
                            <a
                                href="#"
                                className="w-9 h-9 rounded-lg bg-surface border border-border flex items-center justify-center hover:bg-surface-hover transition-colors"
                                aria-label="GitHub"
                            >
                                <svg className="w-4 h-4 text-muted" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
                                </svg>
                            </a>
                        </div>
                        <p className="text-xs text-muted-light">
                            © {new Date().getFullYear()} TaskFlow. All rights reserved.
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
}
