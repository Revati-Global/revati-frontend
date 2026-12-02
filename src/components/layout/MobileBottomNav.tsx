'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Package, Wrench, Phone, MessageSquareText } from 'lucide-react';

export function MobileBottomNav() {
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname?.startsWith(href);
  };

  return (
    <nav
      aria-label="Mobile Bottom Navigation"
      className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-lg border-t border-[#D9DDE3] shadow-[0_-4px_20px_rgba(53,49,59,0.08)]"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      <div className="grid grid-cols-5 h-16 max-w-lg mx-auto px-1">
        <Link
          href="/"
          className={`flex flex-col items-center justify-center gap-1 text-[10px] font-bold transition active:scale-95 ${
            isActive('/') ? 'text-[#645394]' : 'text-slate-500 hover:text-[#35313B]'
          }`}
        >
          <Home className={`w-5 h-5 ${isActive('/') ? 'stroke-[2.4]' : 'stroke-[1.9]'}`} />
          <span>Home</span>
        </Link>

        <Link
          href="/products"
          className={`flex flex-col items-center justify-center gap-1 text-[10px] font-bold transition active:scale-95 ${
            isActive('/products') ? 'text-[#645394]' : 'text-slate-500 hover:text-[#35313B]'
          }`}
        >
          <Package className={`w-5 h-5 ${isActive('/products') ? 'stroke-[2.4]' : 'stroke-[1.9]'}`} />
          <span>Products</span>
        </Link>

        <Link
          href="/solutions"
          className={`flex flex-col items-center justify-center gap-1 text-[10px] font-bold transition active:scale-95 ${
            isActive('/solutions') ? 'text-[#645394]' : 'text-slate-500 hover:text-[#35313B]'
          }`}
        >
          <Wrench className={`w-5 h-5 ${isActive('/solutions') ? 'stroke-[2.4]' : 'stroke-[1.9]'}`} />
          <span>Solutions</span>
        </Link>

        <a
          href="tel:+916207928912"
          className="flex flex-col items-center justify-center gap-1 text-[10px] font-bold text-slate-600 hover:text-[#645394] transition active:scale-95"
        >
          <Phone className="w-5 h-5 stroke-[1.9]" />
          <span>Call</span>
        </a>

        <Link
          href="/contact"
          className={`flex flex-col items-center justify-center gap-1 text-[10px] font-bold transition active:scale-95 ${
            isActive('/contact') ? 'text-[#645394]' : 'text-[#645394]'
          }`}
        >
          <div className="px-3 py-1 rounded-full bg-[#645394] text-white flex items-center justify-center shadow-sm">
            <MessageSquareText className="w-4 h-4" />
          </div>
          <span className="text-[10px] font-extrabold text-[#645394] leading-none">Quote</span>
        </Link>
      </div>
    </nav>
  );
}
