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
    <main className="min-h-screen bg-[#FAFAFA] text-[#000000] relative z-10">
      {/* Breadcrumb Bar */}
      <div className="bg-[#FAFAFA] border-b border-[#E0E0E0] py-3">
        <Container>
          <div className="flex items-center justify-between text-xs">
            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 text-[#000000] hover:text-[#FF3333] font-medium transition-colors"
            >
              <ArrowLeft size={14} className="text-[#FF3333]" />
              <span>All Editorial Guides</span>
            </Link>
            <span className="text-[11px] uppercase tracking-[0.2em] text-[#8B8171] font-medium">
              {post.category}
            </span>
          </div>
        </Container>
      </div>

      {/* Article Header */}
      <section className="relative py-16 sm:py-20 bg-[#FAFAFA] border-b border-[#E0E0E0]">
        <Container size="narrow" className="space-y-5 text-center">
          <div className="flex items-center justify-center gap-3 text-[11px] uppercase tracking-[0.22em] text-[#8B8171] font-medium">
            <span>{post.category}</span>
            <span>·</span>
            <span className="text-[#838383]">{post.readTime}</span>
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl font-light uppercase tracking-[2px] text-[#000000] leading-[1.15]">
            {post.title}
          </h1>

          <p className="font-sans text-sm sm:text-base text-[#838383] max-w-xl mx-auto leading-relaxed">
            {post.excerpt}
          </p>

          <Divider variant="gold" className="w-16 mx-auto my-3" />

          <div className="flex items-center justify-center gap-3 pt-1">
            <div className="relative w-10 h-10 rounded-full overflow-hidden border border-[#E0E0E0] bg-[#FFFFFF]">
              <Image src={post.author.avatar} alt={post.author.name} fill className="object-contain p-1" />
            </div>
            <div className="text-left">
              <span className="text-xs font-medium text-[#000000] block leading-tight">
                {post.author.name}
              </span>
              <span className="text-[10px] text-[#838383] uppercase tracking-[0.18em] block">
                {post.author.role} · {post.publishedAt}
              </span>
            </div>
          </div>
        </Container>
      </section>

      {/* Body Content */}
      <Section variant="ivory">
        <Container size="narrow" className="space-y-12">
          <div className="relative aspect-[16/9] rounded-[20px] overflow-hidden bg-[#F2F2F2]">
            <Image
              src={post.coverImage}
              alt={post.title}
              fill
              sizes="(max-width: 1024px) 100vw, 800px"
              className="object-cover"
              priority
            />
          </div>

          <div className="space-y-8 text-[#000000]/85 font-sans leading-[1.85] text-sm sm:text-base">
            {post.content.map((block, idx) => (
              <div key={idx} className="space-y-4">
                {block.heading && (
                  <h2 className="font-serif text-2xl sm:text-3xl font-light uppercase tracking-[1.5px] text-[#000000] pt-6 border-t border-[#E0E0E0]">
                    {block.heading}
                  </h2>
                )}

                {block.paragraphs.map((p, pIdx) => (
                  <p key={pIdx} className="text-[#838383]">
                    {p}
                  </p>
                ))}

                {block.callout && (
                  <div className="p-6 rounded-[20px] border-l-4 border-[#FF3333] bg-[#F2F2F2] my-6">
                    <p className="font-serif text-base sm:text-lg text-[#000000] italic leading-relaxed">
                      {block.callout}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Tags */}
          <div className="pt-6 border-t border-[#E0E0E0] flex flex-wrap items-center gap-3 text-xs text-[#838383]">
            <span className="uppercase tracking-[0.2em] text-[10px] font-medium text-[#8B8171]">
              Topics:
            </span>
            {post.tags.map((tag, idx) => (
              <span key={idx} className="px-3 py-1 rounded-full bg-[#F2F2F2] text-xs text-[#000000]">
                #{tag}
              </span>
            ))}
          </div>

          {/* Editorial Inquiry Callout */}
          <div className="p-8 sm:p-12 bg-[#000000] text-[#FFFFFF] rounded-[20px] space-y-4 text-center">
            <span className="text-[11px] uppercase tracking-[0.24em] text-[#FF3333] block">
              Private Advisory
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl font-light uppercase tracking-[2px] text-[#F8E5C1]">
              Planning Around These Requirements?
            </h3>
            <p className="text-xs sm:text-sm text-[#FFFFFF]/75 max-w-lg mx-auto leading-relaxed">
              Speak with our principal directors for estate availability, guest flow planning, and tailored budgeting.
            </p>
            <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
              <Button
                href={`/contact?subject=${encodeURIComponent(post.title)}`}
                variant="primary"
                size="md"
                className="!bg-[#FF3333] !text-[#FFFFFF] !border-[#FF3333] hover:!bg-[#FFFFFF] hover:!text-[#000000]"
              >
                Request Proposal
              </Button>
              <a
                href={`${cms.site.contact.whatsapp}?text=${encodeURIComponent(
                  `Hello ${cms.site.name}! I read your guide "${post.title}" and would like to consult on planning our celebration.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-2.5 rounded-full border border-[#FFFFFF]/30 text-[#FFFFFF] hover:bg-[#FFFFFF] hover:text-[#000000] font-sans text-xs uppercase tracking-[0.16em] font-medium transition-colors"
              >
                WhatsApp Enquiry
              </a>
            </div>
          </div>

          {/* Continue Reading */}
          {relatedPosts.length > 0 && (
            <div className="pt-8 border-t border-[#E0E0E0] space-y-6">
              <h3 className="font-serif text-2xl font-light uppercase tracking-[2px] text-[#000000]">
                Further Reading
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {relatedPosts.map((related) => (
                  <Link
                    key={related.slug}
                    href={`/blog/${related.slug}`}
                    className="group block rounded-[20px] bg-[#F2F2F2] hover:bg-[#EAEAEA] p-6 space-y-2 transition-colors"
                  >
                    <span className="text-[10px] uppercase text-[#FF3333] tracking-[0.2em] block">
                      {related.category}
                    </span>
                    <h4 className="font-serif text-lg text-[#000000] group-hover:text-[#FF3333] transition-colors line-clamp-2">
                      {related.title}
                    </h4>
                    <p className="text-xs text-[#838383] line-clamp-2">{related.excerpt}</p>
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
