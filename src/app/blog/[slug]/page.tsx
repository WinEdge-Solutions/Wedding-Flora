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
              className="inline-flex items-center gap-1.5 text-[#000000] hover:text-[#FF3333] font-engraved font-bold text-[10.5px] uppercase tracking-[0.14em] transition-colors"
            >
              <ArrowLeft size={14} className="text-[#FF3333]" />
              <span>All Editorial Guides</span>
            </Link>
            <span className="font-engraved font-bold text-[10.5px] uppercase tracking-[0.18em] text-[#736755]">
              {post.category}
            </span>
          </div>
        </Container>
      </div>

      {/* Article Header */}
      <section className="relative py-10 sm:py-14 bg-[#FAFAFA] border-b border-[#E0E0E0]">
        <Container size="narrow" className="space-y-4 text-center">
          <div className="flex items-center justify-center gap-3 font-engraved font-bold text-[10.5px] uppercase tracking-[0.2em] text-[#736755]">
            <span>{post.category}</span>
            <span>·</span>
            <span className="text-[#525252]">{post.readTime}</span>
          </div>

          <h1 className="font-editorial font-bold text-3xl sm:text-5xl text-[#000000] leading-tight">
            {post.title}
          </h1>

          <p className="font-body-lato font-normal text-sm sm:text-base text-[#262626] max-w-xl mx-auto leading-relaxed">
            {post.excerpt}
          </p>

          <Divider variant="gold" className="w-16 mx-auto my-2" />

          <div className="flex items-center justify-center gap-3 pt-1">
            <div className="relative w-10 h-10 rounded-full overflow-hidden border border-[#E0E0E0] bg-[#FFFFFF]">
              <Image src={post.author.avatar} alt={post.author.name} fill className="object-contain p-1" />
            </div>
            <div className="text-left">
              <span className="font-body-lato text-xs font-bold text-[#000000] block leading-tight">
                {post.author.name}
              </span>
              <span className="font-engraved font-bold text-[9.5px] text-[#6E6352] uppercase tracking-[0.16em] block">
                {post.author.role} · {post.publishedAt}
              </span>
            </div>
          </div>
        </Container>
      </section>

      {/* Body Content */}
      <Section variant="ivory" className="!py-8 sm:!py-12">
        <Container size="narrow" className="space-y-10">
          <div className="relative aspect-[16/9] rounded-[18px] overflow-hidden bg-[#F2F2F2]">
            <Image
              src={post.coverImage}
              alt={post.title}
              fill
              sizes="(max-width: 1024px) 100vw, 800px"
              className="object-cover"
              priority
            />
          </div>

          <div className="space-y-7 text-[#262626] font-body-lato font-normal leading-[1.8] text-sm sm:text-base">
            {post.content.map((block, idx) => (
              <div key={idx} className="space-y-3.5">
                {block.heading && (
                  <h2 className="font-editorial font-bold text-2xl sm:text-3xl text-[#000000] pt-5 border-t border-[#E0E0E0]">
                    {block.heading}
                  </h2>
                )}

                {block.paragraphs.map((p, pIdx) => (
                  <p key={pIdx} className="text-[#262626]">
                    {p}
                  </p>
                ))}

                {block.callout && (
                  <div className="p-5 rounded-[16px] border-l-4 border-[#FF3333] bg-[#F2F2F2] my-5">
                    <p className="font-editorial font-bold text-base sm:text-lg text-[#000000] italic leading-relaxed">
                      {block.callout}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Tags */}
          <div className="pt-5 border-t border-[#E0E0E0] flex flex-wrap items-center gap-2.5 text-xs">
            <span className="font-engraved font-bold uppercase tracking-[0.18em] text-[10px] text-[#736755]">
              Topics:
            </span>
            {post.tags.map((tag, idx) => (
              <span key={idx} className="px-3 py-1 rounded-full bg-[#EFEFEF] font-body-lato font-bold text-xs text-[#000000]">
                #{tag}
              </span>
            ))}
          </div>

          {/* Editorial Inquiry Callout */}
          <div className="twf-gold-rim p-6 sm:p-10 bg-[#000000] text-[#FFFFFF] rounded-[18px] space-y-3.5 text-center">
            <span className="font-engraved font-bold text-[10.5px] uppercase tracking-[0.22em] text-[#FF3333] block">
              Free Planning Help
            </span>
            <h3 className="font-editorial font-bold text-2xl sm:text-3xl text-[#F8E5C1]">
              Want Venue Options &amp; Clear Costs for Your Dates?
            </h3>
            <p className="font-body-lato font-normal text-xs sm:text-sm text-[#E5E5E5] max-w-lg mx-auto leading-relaxed">
              Chat with our Jaipur &amp; Udaipur wedding planners for real palace availability, room rates, and a simple budget estimate.
            </p>
            <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
              <Button
                href={`/contact?subject=${encodeURIComponent(post.title)}`}
                variant="primary"
                size="md"
                className="!bg-[#FF3333] !text-[#FFFFFF] !border-[#FF3333] hover:!bg-[#FFFFFF] hover:!text-[#000000]"
              >
                Get Free Proposal
              </Button>
              <a
                href={`${cms.site.contact.whatsapp}?text=${encodeURIComponent(
                  `Hello ${cms.site.name}! I read your guide "${post.title}" and would like help planning our wedding.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-2.5 rounded-full border border-[#FFFFFF]/30 text-[#FFFFFF] hover:bg-[#FFFFFF] hover:text-[#000000] font-engraved font-bold text-[10.5px] uppercase tracking-[0.15em] transition-colors"
              >
                WhatsApp Enquiry
              </a>
            </div>
          </div>

          {/* Continue Reading */}
          {relatedPosts.length > 0 && (
            <div className="pt-6 border-t border-[#E0E0E0] space-y-5">
              <h3 className="font-editorial font-bold text-2xl text-[#000000]">
                More Helpful Wedding Guides
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {relatedPosts.map((related) => (
                  <Link
                    key={related.slug}
                    href={`/blog/${related.slug}`}
                    className="group block rounded-[16px] bg-[#F2F2F2] hover:bg-[#EAEAEA] border border-[#E5E5E5] p-5 space-y-2 transition-colors"
                  >
                    <span className="font-engraved font-bold text-[10px] uppercase text-[#FF3333] tracking-[0.18em] block">
                      {related.category}
                    </span>
                    <h4 className="font-editorial font-bold text-lg text-[#000000] group-hover:text-[#FF3333] transition-colors line-clamp-2">
                      {related.title}
                    </h4>
                    <p className="font-body-lato font-normal text-xs text-[#262626] line-clamp-2">{related.excerpt}</p>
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
