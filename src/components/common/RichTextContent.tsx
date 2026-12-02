import React from 'react';
import { sanitizeRichHtml } from '@/lib/html';

interface RichTextContentProps {
  html?: string | null;
  className?: string;
}

export function RichTextContent({ html, className = '' }: RichTextContentProps) {
  const safeHtml = sanitizeRichHtml(html);
  if (!safeHtml) return null;

  return (
    <div
      className={`text-xs sm:text-sm text-slate-700 leading-relaxed space-y-3 [&_p]:mb-3 [&_p:last-child]:mb-0 [&_strong]:font-bold [&_strong]:text-[#35313B] [&_b]:font-bold [&_b]:text-[#35313B] [&_h1]:text-xl [&_h1]:font-bold [&_h1]:text-[#35313B] [&_h2]:text-lg [&_h2]:font-bold [&_h2]:text-[#35313B] [&_h3]:text-base [&_h3]:font-bold [&_h3]:text-[#35313B] [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-1 [&_ol]:list-decimal [&_ol]:pl-5 [&_ol]:space-y-1 [&_a]:text-[#645394] [&_a]:underline [&_table]:w-full [&_table]:border-collapse [&_td]:border [&_td]:border-[#D9DDE3] [&_td]:p-2 [&_th]:border [&_th]:border-[#D9DDE3] [&_th]:bg-[#F2F1F5] [&_th]:p-2 [&_th]:text-left ${className}`}
      dangerouslySetInnerHTML={{ __html: safeHtml }}
    />
  );
}
