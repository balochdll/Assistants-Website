import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import { getPage, getTotalPages, pagePath } from "@/lib/blog";
import Pager from "../../_components/Pager";
import PostList from "../../_components/PostList";
import TopicNav from "../../_components/TopicNav";

export const dynamicParams = false;

// /blog/ is page 1, so numbered pages start at 2.
export function generateStaticParams() {
  return Array.from({ length: Math.max(0, getTotalPages() - 1) }, (_, i) => ({ page: String(i + 2) }));
}

function parsePage(raw: string): number {
  const n = Number(raw);
  if (!Number.isInteger(n) || n < 2 || n > getTotalPages()) notFound();
  return n;
}

export async function generateMetadata({ params }: { params: Promise<{ page: string }> }): Promise<Metadata> {
  const n = parsePage((await params).page);
  return {
    title: `Virtual Assistant Blog, page ${n}`,
    description: `Guides on hiring and working with a virtual assistant from Keach Assistants, page ${n}.`,
    alternates: { canonical: pagePath(n) },
  };
}

export default async function BlogPage({ params }: { params: Promise<{ page: string }> }) {
  const n = parsePage((await params).page);
  return (
    <>
      <div className="wrap"><Breadcrumbs items={[{ name: "Blog", href: "/blog/" }, { name: `Page ${n}`, href: pagePath(n) }]} /></div>
      <section className="page-hero">
        <div className="wrap">
          <h1>Blog, page {n}</h1>
          <TopicNav />
        </div>
      </section>
      <section className="sec" style={{ paddingTop: 0 }} aria-label="Posts">
        <div className="wrap">
          <PostList posts={getPage(n)} />
          <Pager page={n} total={getTotalPages()} />
        </div>
      </section>
    </>
  );
}
