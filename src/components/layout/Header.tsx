'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Menu, X, ChevronRight, Phone, Mail, ArrowRight, MessageCircle } from 'lucide-react';

const NAV_LINKS = [
  { name: 'Solutions', href: '/solutions' },
  { name: 'Products', href: '/products' },
  { name: 'Applications', href: '/applications' },
  { name: 'Projects', href: '/projects' },
  { name: 'Downloads', href: '/downloads' },
  { name: 'Blog', href: '/blog' },
  { name: 'About Us', href: '/about' },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-[#D9DDE3] transition-all">
      {/* Top micro-bar */}
      <div className="bg-[#35313B] text-white text-[10px] sm:text-[11px] py-1.5 px-3 sm:px-8 flex items-center justify-between gap-2 font-mono">
        <div className="flex items-center gap-4 sm:gap-6 min-w-0">
          <span className="hidden sm:inline text-[#D9DDE3] truncate">
            Modern Engineering. Reliable Solutions.
          </span>
          <span className="flex items-center gap-1.5 text-slate-300 truncate">
            <Mail className="w-3 h-3 text-[#645394] shrink-0" />
            <a href="mailto:info@revatiglobal.com" className="hover:text-white transition truncate">
              info@revatiglobal.com
            </a>
          </span>
        </div>
        <div className="flex items-center gap-3 sm:gap-4 text-slate-300 shrink-0">
          <span className="flex items-center gap-1.5">
            <Phone className="w-3 h-3 text-[#645394] shrink-0" />
            <a href="tel:+916207928912" className="hover:text-white transition">+91 62079 28912</a>
          </span>
          <span className="hidden md:inline text-[#D9DDE3]/60">|</span>
          <span className="hidden md:inline text-slate-300">North Dumdum, West Bengal</span>
        </div>
      </div>

      {/* Main Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-3">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-3 shrink-0">
          <div className="relative h-10 w-36 sm:h-12 sm:w-56">
            <Image
              src="/brand/logo-full.png"
              alt="Revati Global Logo"
              fill
              priority
              sizes="(max-width: 640px) 144px, 224px"
              className="object-contain object-left"
            />
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-7">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-xs font-bold uppercase tracking-wider text-[#35313B] hover:text-[#645394] transition-colors py-2"
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Desktop CTA Button */}
        <div className="hidden sm:flex items-center gap-3">
          <Link
            href="/contact"
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#645394] hover:bg-[#524378] text-white text-xs font-bold uppercase tracking-wider transition-all shadow-sm active:scale-95"
          >
            <span>Get a Quote</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl text-slate-700 hover:text-[#645394] hover:bg-[#F2F1F5] border border-[#D9DDE3]/80 transition active:scale-95"
          aria-label="Toggle Navigation Menu"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* App-Like Mobile Full Sheet Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-x-0 top-[94px] sm:top-[110px] bottom-0 z-50 bg-white overflow-y-auto px-5 py-5 pb-28 flex flex-col justify-between gap-6 border-t border-[#D9DDE3]">
          <div className="space-y-1.5">
            {NAV_LINKS.map((link) => {
              const active = pathname === link.href || pathname?.startsWith(`${link.href}/`);
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center justify-between px-4 min-h-[48px] rounded-2xl text-sm font-bold transition active:scale-[0.99] ${
                    active
                      ? 'bg-[#645394]/10 text-[#645394]'
                      : 'text-[#35313B] hover:bg-[#F2F1F5]'
                  }`}
                >
                  <span>{link.name}</span>
                  <ChevronRight className={`w-4 h-4 ${active ? 'text-[#645394]' : 'text-slate-400'}`} />
                </Link>
              );
            })}
          </div>

          <div className="space-y-3 pt-4 border-t border-[#D9DDE3]">
            <Link
              href="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full min-h-[48px] flex items-center justify-center gap-2 py-3 rounded-2xl bg-[#645394] hover:bg-[#524378] text-white text-xs font-bold uppercase tracking-wider shadow-sm active:scale-95 transition"
            >
              <span>Get an Engineering Quote</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <div className="grid grid-cols-2 gap-3">
              <a
                href="tel:+916207928912"
                className="min-h-[44px] flex items-center justify-center gap-2 rounded-2xl bg-[#F2F1F5] border border-[#D9DDE3] text-xs font-bold text-[#35313B]"
              >
                <Phone className="w-3.5 h-3.5 text-[#645394]" />
                <span>Call Office</span>
              </a>
              <a
                href="https://wa.me/916207928912"
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] flex items-center justify-center gap-2 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-700"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
