import { getProjectData, getAllProjectSlugs } from "@/lib/mdx";
import { MDXRemote } from "next-mdx-remote/rsc";
import { ArrowLeft, ArrowUpRight, CheckCircle2, Cpu } from "lucide-react";
import Link from "next/link";
import type { Metadata } from "next";
import { SITE_NAME, SITE_URL, OG_IMAGE } from "@/lib/seo";

interface PageProps {
  params: { slug: string };
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = params;
  const { frontmatter } = await getProjectData(slug);

  const title = `${frontmatter.title} — ${frontmatter.tags?.[0] || "Project"} System`;
  const description = frontmatter.description;
  const url = `${SITE_URL}/projects/${slug}`;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: `${title} | ${SITE_NAME}`,
      description,
      url,
      type: "article",
      images: [
        {
          url: frontmatter.image || OG_IMAGE,
          width: 1200,
          height: 630,
          alt: frontmatter.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${SITE_NAME}`,
      description,
      images: [frontmatter.image || OG_IMAGE],
      creator: "@GurarpitS66760",
    },
  };
}

export async function generateStaticParams() {
  const slugs = getAllProjectSlugs();
  return slugs.map((s) => ({ slug: s.params.slug }));
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = params;
  const { frontmatter, content } = await getProjectData(slug);

  return (
    <div className="min-h-screen bg-canvas text-ink pt-32 pb-24">
      <div className="editorial-wrap max-w-5xl">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 text-[13px] font-semibold text-ink-soft hover:text-ink transition-colors mb-12"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Featured Projects
        </Link>

        <header className="space-y-6 pb-10 border-b border-line mb-12">
          <div className="flex flex-wrap gap-2">
            {frontmatter.tags?.slice(0, 4).map((tag: string) => (
              <span
                key={tag}
                className="px-3 py-1 rounded-full bg-surface border border-line text-[12px] font-medium text-ink"
              >
                {tag}
              </span>
            ))}
          </div>

          <h1 className="text-[clamp(40px,6vw,72px)] font-semibold tracking-[-0.048em] leading-[0.96] text-ink">
            {frontmatter.title}
          </h1>

          <p className="text-[18px] sm:text-[20px] leading-[1.55] text-ink-soft max-w-[60ch]">
            {frontmatter.description}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            {frontmatter.github && (
              <a
                href={frontmatter.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-ink text-canvas text-[13px] font-semibold hover:opacity-90 transition-opacity"
              >
                View Code <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            )}
            {frontmatter.publication && (
              <a
                href={frontmatter.publication}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full border border-ink text-ink text-[13px] font-semibold hover:bg-surface transition-colors"
              >
                Read Preprint <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </header>

        {frontmatter.image && (
          <div className="mb-14 rounded-2xl overflow-hidden border border-line bg-surface aspect-[16/9]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={frontmatter.image}
              alt={frontmatter.title}
              className="w-full h-full object-cover"
            />
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-8 space-y-12">
            <div className="prose prose-neutral dark:prose-invert max-w-none prose-headings:tracking-[-0.03em] prose-headings:text-ink prose-p:text-ink/85 prose-strong:text-ink">
              <MDXRemote source={content} />
            </div>

            {frontmatter.features && (
              <section className="space-y-5 pt-6 border-t border-line">
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-maroon" />
                  <h2 className="text-[20px] font-semibold tracking-[-0.02em] text-ink">
                    Core Capabilities
                  </h2>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {frontmatter.features.map((feature: string) => (
                    <div
                      key={feature}
                      className="rounded-xl bg-surface border border-line p-4 text-[14px] font-medium text-ink"
                    >
                      {feature}
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>

          <aside className="lg:col-span-4">
            <div className="rounded-2xl bg-surface border border-line p-6 sticky top-28 space-y-6">
              <div className="flex items-center gap-2.5">
                <Cpu className="w-4 h-4 text-ink" />
                <h3 className="text-[13px] font-semibold text-ink">
                  Technical Stack
                </h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {frontmatter.techStack?.map((tech: string) => (
                  <span
                    key={tech}
                    className="px-3 py-1.5 rounded-[6px] bg-canvas border border-line text-[12px] font-medium text-ink"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
