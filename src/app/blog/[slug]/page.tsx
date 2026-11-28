import React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Divider } from "@/components/ui/Divider";
import { Button } from "@/components/ui/Button";
import { blogPosts as defaultBlogPosts } from "@/lib/content/blog";
import { getPublishedCmsData } from "@/lib/cms/server";
import { ArrowLeft } from "lucide-react";

export function generateStaticParams() {
  return defaultBlogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const cms = await getPublishedCmsData();
  const post = cms.collections.blogPosts.find((p) => p.slug === slug);
  if (!post) return { title: "Article Not Found | Wedding Flora" };

  return {
    title: `${post.title} | Wedding Flora Journal`,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const cms = await getPublishedCmsData();
  const blogPosts = cms.collections.blogPosts;
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = blogPosts.filter((p) => p.slug !== slug).slice(0, 2);

  return (
    <main className="min-h-screen text-[#1C1C1E] relative z-10">
      {/* Breadcrumb Bar */}
      <div className="bg-[#FAF7F2] border-b border-[#9B8B6E]/20 py-3">
        <Container>
          <div className="flex items-center justify-between text-xs">
            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 text-[#1C1C1E] hover:text-[#6E5F46] font-medium transition-colors"
            >
              <ArrowLeft size={14} className="text-[#9B8B6E]" />
              <span>All Editorial Guides</span>
            </Link>
            <span className="text-[10px] uppercase tracking-[0.22em] text-[#6E5F46] font-medium">
              {post.category}
            </span>
          </div>
        </Container>
      </div>

      {/* Article Header */}
      <section className="relative py-16 sm:py-20 atelier-gradient-stationery border-b border-[#9B8B6E]/20">
        <Container size="narrow" className="space-y-5 text-center">
          <div className="flex items-center justify-center gap-3 text-[10.5px] uppercase tracking-[0.24em] text-[#6E5F46] font-medium">
            <span>{post.category}</span>
            <span>·</span>
            <span className="text-[#686157]">{post.readTime}</span>
          </div>

          <h1 className="font-display text-3xl sm:text-5xl font-light text-[#1C1C1E] tracking-[0.015em] leading-[1.15]">
            {post.title}
          </h1>

          <p className="font-sans text-sm sm:text-base text-[#686157] max-w-xl mx-auto leading-relaxed">
            {post.excerpt}
          </p>

          <Divider variant="gold" className="w-16 mx-auto my-3" />

          <div className="flex items-center justify-center gap-3 pt-1">
            <div className="relative w-10 h-10 rounded-full overflow-hidden border border-[#9B8B6E]/30 bg-[#FAF7F2]">
              <Image src={post.author.avatar} alt={post.author.name} fill className="object-contain p-1" />
            </div>
            <div className="text-left">
              <span className="text-xs font-medium text-[#1C1C1E] block leading-tight">
                {post.author.name}
              </span>
              <span className="text-[10px] text-[#686157] uppercase tracking-[0.18em] block">
                {post.author.role} · {post.publishedAt}
              </span>
            </div>
          </div>
        </Container>
      </section>

      {/* Body Content */}
      <Section variant="ivory">
        <Container size="narrow" className="space-y-12">
          <div className="relative aspect-[16/9] rounded-[2px] overflow-hidden bg-[#EDE8DF]">
            <Image
              src={post.coverImage}
              alt={post.title}
              fill
              sizes="(max-width: 1024px) 100vw, 800px"
              className="object-cover"
              priority
            />
          </div>

          <div className="space-y-8 text-[#2C2C2C] font-sans leading-[1.85] text-sm sm:text-base">
            {post.content.map((block, idx) => (
              <div key={idx} className="space-y-4">
                {block.heading && (
                  <h2 className="font-serif text-2xl sm:text-3xl font-normal text-[#1C1C1E] pt-6 border-t border-[#9B8B6E]/20">
                    {block.heading}
                  </h2>
                )}

                {block.paragraphs.map((p, pIdx) => (
                  <p key={pIdx} className="text-[#686157]">
                    {p}
                  </p>
                ))}

                {block.callout && (
                  <div className="p-6 border-l-2 border-[#9B8B6E] bg-[#FAF7F2] my-6">
                    <p className="font-serif text-base sm:text-lg text-[#1C1C1E] italic leading-relaxed">
                      {block.callout}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Tags */}
          <div className="pt-6 border-t border-[#9B8B6E]/20 flex flex-wrap items-center gap-3 text-xs text-[#686157]">
            <span className="uppercase tracking-[0.2em] text-[10px] font-medium text-[#6E5F46]">
              Topics:
            </span>
            {post.tags.map((tag, idx) => (
              <span key={idx} className="text-xs text-[#686157]">
                #{tag}
              </span>
            ))}
          </div>

          {/* Editorial Inquiry Callout */}
          <div className="p-8 sm:p-10 atelier-gradient-charcoal text-[#F5F0E8] rounded-[2px] space-y-4 text-center">
            <span className="text-[10px] uppercase tracking-[0.26em] text-[#B5A48B] block">
              Private Advisory
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl font-normal">
              Planning Around These Requirements?
            </h3>
            <p className="text-xs sm:text-sm text-[#F5F0E8]/75 max-w-lg mx-auto leading-relaxed">
              Speak with our principal directors for estate availability, guest flow planning, and tailored budgeting.
            </p>
            <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
              <Button
                href={`/contact?subject=${encodeURIComponent(post.title)}`}
                variant="primary"
                size="md"
                className="!bg-[#F5F0E8] !text-[#1C1C1E] !border-[#F5F0E8] hover:!bg-[#E8D5CC]"
              >
                Request Proposal
              </Button>
              <a
                href={`${cms.site.contact.whatsapp}?text=${encodeURIComponent(
                  `Hello ${cms.site.name}! I read your guide "${post.title}" and would like to consult on planning our celebration.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-[2px] border border-[#F5F0E8]/30 text-[#F5F0E8] hover:border-[#B5A48B] font-sans text-[11px] uppercase tracking-[0.18em] font-medium transition-colors"
              >
                WhatsApp Enquiry
              </a>
            </div>
          </div>

          {/* Continue Reading */}
          {relatedPosts.length > 0 && (
            <div className="pt-8 border-t border-[#9B8B6E]/20 space-y-6">
              <h3 className="font-serif text-2xl font-normal text-[#1C1C1E]">
                Further Reading
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                {relatedPosts.map((related) => (
                  <Link
                    key={related.slug}
                    href={`/blog/${related.slug}`}
                    className="group block border-t border-[#9B8B6E]/20 pt-4 space-y-1.5"
                  >
                    <span className="text-[10px] uppercase text-[#6E5F46] tracking-[0.2em] block">
                      {related.category}
                    </span>
                    <h4 className="font-serif text-lg text-[#1C1C1E] group-hover:text-[#6E5F46] transition-colors line-clamp-2">
                      {related.title}
                    </h4>
                    <p className="text-xs text-[#686157] line-clamp-2">{related.excerpt}</p>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </Container>
      </Section>
    </main>
  );
}
