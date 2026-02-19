"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "navbar-solid" : "navbar-glass"
        }`}
    >
      <nav className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-18">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center transition-transform duration-200 group-hover:scale-105">
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                <path d="M3 9L7.5 13.5L15 4.5" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <span className="text-xl font-semibold text-foreground tracking-tight">
              TaskFlow
            </span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="#features"
              className="text-sm text-muted hover:text-foreground transition-colors px-3 py-2 rounded-lg hover:bg-surface-hover"
            >
              Features
            </a>
            <a
              href="#how-it-works"
              className="text-sm text-muted hover:text-foreground transition-colors px-3 py-2 rounded-lg hover:bg-surface-hover"
            >
              How It Works
            </a>
            <div className="w-px h-5 bg-border mx-1"></div>
            <Link
              href="/login"
              className="text-sm font-medium text-foreground px-4 py-2 rounded-lg border border-border hover:bg-surface-hover transition-all duration-200"
            >
              Login
            </Link>
            <Link
              href="/register"
              className="text-sm font-medium text-white bg-primary hover:bg-primary-hover px-5 py-2.5 rounded-lg transition-all duration-200 shadow-sm hover:shadow-md"
            >
              Start Free
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 rounded-lg hover:bg-surface-hover transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? (
              <X className="w-5 h-5 text-foreground" />
            ) : (
              <Menu className="w-5 h-5 text-foreground" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileOpen && (
          <div className="md:hidden pb-4 animate-fade-in">
            <div className="flex flex-col gap-1 pt-2 border-t border-border">
              <a
                href="#features"
                onClick={() => setMobileOpen(false)}
                className="text-sm text-muted hover:text-foreground px-3 py-2.5 rounded-lg hover:bg-surface-hover transition-colors"
              >
                Features
              </a>
              <a
                href="#how-it-works"
                onClick={() => setMobileOpen(false)}
                className="text-sm text-muted hover:text-foreground px-3 py-2.5 rounded-lg hover:bg-surface-hover transition-colors"
              >
                How It Works
              </a>
              <div className="h-px bg-border my-1"></div>
              <Link
                href="/login"
                className="text-sm font-medium text-foreground px-3 py-2.5 rounded-lg border border-border hover:bg-surface-hover transition-colors text-center"
              >
                Login
              </Link>
              <Link
                href="/register"
                className="text-sm font-medium text-white bg-primary hover:bg-primary-hover px-3 py-2.5 rounded-lg transition-colors text-center"
              >
                Start Free
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
