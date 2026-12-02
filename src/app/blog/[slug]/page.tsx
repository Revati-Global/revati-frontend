import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { ArrowLeft, Calendar, User, ArrowRight } from 'lucide-react';
import { getBlogs, getBlogBySlug } from '@/lib/api';
import { stripHtml } from '@/lib/html';
import { RichTextContent } from '@/components/common/RichTextContent';
import { Metadata } from 'next';

export const revalidate = 300;

export async function generateStaticParams() {
  const blogs = await getBlogs();
  return blogs.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const post = await getBlogBySlug(params.slug);
  if (!post) return { title: 'Article Not Found' };
  return {
    title: `${post.title} | Technical Blog`,
    description: stripHtml(post.summary || post.description).slice(0, 160),
  };
}

export default async function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = await getBlogBySlug(params.slug);
  if (!post) notFound();

  return (
    <div className="space-y-16 pb-20">
      {/* Header */}
      <section className="bg-[#F2F1F5] py-14 border-b border-[#D9DDE3]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-xs font-bold text-[#645394] hover:text-[#524378] mb-2 font-mono"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Technical Blog</span>
          </Link>
          <div className="flex items-center gap-4 text-xs text-slate-500 font-mono">
            {post.published_at && (
              <span className="flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-[#645394]" />
                {post.published_at}
              </span>
            )}
            <span className="flex items-center gap-1.5">
              <User className="w-3.5 h-3.5 text-[#645394]" />
              {post.author || 'Revati Global Engineering Team'}
            </span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-[#35313B] font-heading leading-tight">
            {post.title}
          </h1>
          {(post.summary || post.description) && (
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed line-clamp-3">
              {stripHtml(post.summary || post.description)}
            </p>
          )}
        </div>
      </section>

      {/* Content */}
      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="relative h-96 w-full rounded-3xl overflow-hidden border border-[#D9DDE3] shadow-md bg-slate-100">
          <Image
            src={post.image || 'https://images.unsplash.com/photo-1581092335397-9583fe92d232?q=80&w=1200&auto=format&fit=crop'}
            alt={post.title}
            fill
            priority
            sizes="(max-width: 896px) 100vw, 896px"
            className="object-cover"
          />
        </div>

        <div className="bg-white p-8 sm:p-12 rounded-3xl border border-[#D9DDE3] shadow-sm text-slate-800 leading-relaxed text-sm sm:text-base space-y-6">
          <RichTextContent html={post.content || post.description || post.summary} className="text-sm sm:text-base" />
        </div>

        <div className="pt-6 flex justify-between items-center border-t border-[#D9DDE3]">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-xs font-bold text-[#645394]"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>All Articles</span>
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#645394] hover:bg-[#524378] text-white text-xs font-bold uppercase tracking-wider"
          >
            <span>Discuss with Engineers</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </article>
    </div>
  );
}
