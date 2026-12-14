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
    <main className="min-h-screen bg-[#12302A] text-[#DDE6DA] relative z-10">
      {/* Breadcrumb Bar */}
      <div className="bg-[#12302A] border-b border-[#DDE6DA]/15 py-3">
        <Container>
          <div className="flex items-center justify-between text-xs">
            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 text-[#DDE6DA] hover:text-[#FF2E8A] font-engraved font-bold text-[10.5px] uppercase tracking-[0.14em] transition-colors"
            >
              <ArrowLeft size={14} className="text-[#FF2E8A]" />
              <span>All Editorial Guides</span>
            </Link>
            <span className="font-engraved font-bold text-[10.5px] uppercase tracking-[0.18em] text-[#B8C9B3]">
              {post.category}
            </span>
          </div>
        </Container>
      </div>

      {/* Article Header */}
      <section className="relative py-10 sm:py-14 bg-[#12302A] border-b border-[#DDE6DA]/15">
        <Container size="narrow" className="space-y-4 text-center">
          <div className="flex items-center justify-center gap-3 font-engraved font-bold text-[10.5px] uppercase tracking-[0.2em] text-[#B8C9B3]">
            <span>{post.category}</span>
            <span>·</span>
            <span className="text-[#DDE6DA]/80">{post.readTime}</span>
          </div>

          <h1 className="font-editorial font-bold text-3xl sm:text-5xl text-[#FFFFFF] leading-tight">
            {post.title}
          </h1>

          <p className="font-body-lato font-normal text-sm sm:text-base text-[#DDE6DA] max-w-xl mx-auto leading-relaxed">
            {post.excerpt}
          </p>

          <Divider variant="gold" className="w-16 mx-auto my-2" />

          <div className="flex items-center justify-center gap-3 pt-1">
            <div className="relative w-10 h-10 rounded-full overflow-hidden border border-[#DDE6DA]/25 bg-[#FFFFFF]">
              <Image src={post.author.avatar} alt={post.author.name} fill className="object-contain p-1" />
            </div>
            <div className="text-left">
              <span className="font-body-lato text-xs font-bold text-[#FFFFFF] block leading-tight">
                {post.author.name}
              </span>
              <span className="font-engraved font-bold text-[9.5px] text-[#B8C9B3] uppercase tracking-[0.16em] block">
                {post.author.role} · {post.publishedAt}
              </span>
            </div>
          </div>
        </Container>
      </section>

      {/* Body Content */}
      <Section variant="ivory" className="!py-8 sm:!py-12">
        <Container size="narrow" className="space-y-10">
          <div className="relative aspect-[16/9] rounded-[18px] overflow-hidden bg-[#0E2621]">
            <Image
              src={post.coverImage}
              alt={post.title}
              fill
              sizes="(max-width: 1024px) 100vw, 800px"
              className="object-cover"
              priority
            />
          </div>

          <div className="space-y-7 text-[#DDE6DA] font-body-lato font-normal leading-[1.8] text-sm sm:text-base">
            {post.content.map((block, idx) => (
              <div key={idx} className="space-y-3.5">
                {block.heading && (
                  <h2 className="font-editorial font-bold text-2xl sm:text-3xl text-[#FFFFFF] pt-5 border-t border-[#DDE6DA]/15">
                    {block.heading}
                  </h2>
                )}

                {block.paragraphs.map((p, pIdx) => (
                  <p key={pIdx} className="text-[#DDE6DA]">
                    {p}
                  </p>
                ))}

                {block.callout && (
                  <div className="p-5 rounded-[16px] border-l-4 border-[#FF2E8A] bg-[#DDE6DA] my-5">
                    <p className="font-editorial font-bold text-base sm:text-lg text-[#12302A] italic leading-relaxed">
                      {block.callout}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Tags */}
          <div className="pt-5 border-t border-[#DDE6DA]/15 flex flex-wrap items-center gap-2.5 text-xs">
            <span className="font-engraved font-bold uppercase tracking-[0.18em] text-[10px] text-[#B8C9B3]">
              Topics:
            </span>
            {post.tags.map((tag, idx) => (
              <span key={idx} className="px-3 py-1 rounded-full bg-[#0E2621] border border-[#DDE6DA]/20 font-body-lato font-bold text-xs text-[#DDE6DA]">
                #{tag}
              </span>
            ))}
          </div>

          {/* Editorial Inquiry Callout */}
          <div className="twf-gold-rim p-6 sm:p-10 bg-[#0B1E1A] text-[#DDE6DA] border border-[#DDE6DA]/15 rounded-[18px] space-y-3.5 text-center">
            <span className="font-engraved font-bold text-[10.5px] uppercase tracking-[0.22em] text-[#FF2E8A] block">
              Free Planning Help
            </span>
            <h3 className="font-editorial font-bold text-2xl sm:text-3xl text-[#FFFFFF]">
              Want Venue Options &amp; Clear Costs for Your Dates?
            </h3>
            <p className="font-body-lato font-normal text-xs sm:text-sm text-[#DDE6DA] max-w-lg mx-auto leading-relaxed">
              Chat with our Jaipur &amp; Udaipur wedding planners for real palace availability, room rates, and a simple budget estimate.
            </p>
            <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
              <Button
                href={`/contact?subject=${encodeURIComponent(post.title)}`}
                variant="primary"
                size="md"
                className="!bg-[#FF2E8A] !text-[#FFFFFF] !border-[#FF2E8A] hover:!bg-[#DDE6DA] hover:!text-[#12302A] hover:!border-[#DDE6DA]"
              >
                Get Free Proposal
              </Button>
              <a
                href={`${cms.site.contact.whatsapp}?text=${encodeURIComponent(
                  `Hello ${cms.site.name}! I read your guide "${post.title}" and would like help planning our wedding.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-2.5 rounded-full border border-[#DDE6DA]/30 text-[#DDE6DA] hover:bg-[#DDE6DA] hover:text-[#12302A] font-engraved font-bold text-[10.5px] uppercase tracking-[0.15em] transition-colors"
              >
                WhatsApp Enquiry
              </a>
            </div>
          </div>

          {/* Continue Reading */}
          {relatedPosts.length > 0 && (
            <div className="pt-6 border-t border-[#DDE6DA]/15 space-y-5">
              <h3 className="font-editorial font-bold text-2xl text-[#FFFFFF]">
                More Helpful Wedding Guides
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {relatedPosts.map((related) => (
                  <Link
                    key={related.slug}
                    href={`/blog/${related.slug}`}
                    className="group block rounded-[16px] bg-[#DDE6DA] hover:bg-[#CEDBCA] border border-[#BACAB6] p-5 space-y-2 transition-colors"
                  >
                    <span className="font-engraved font-bold text-[10px] uppercase text-[#FF2E8A] tracking-[0.18em] block">
                      {related.category}
                    </span>
                    <h4 className="font-editorial font-bold text-lg text-[#12302A] group-hover:text-[#FF2E8A] transition-colors line-clamp-2">
                      {related.title}
                    </h4>
                    <p className="font-body-lato font-normal text-xs text-[#183932] line-clamp-2">{related.excerpt}</p>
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
