import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import { SITE_URL } from "@/content/site";
import { getPage, getTotalPages } from "@/lib/blog";
import JsonLd from "./_components/JsonLd";
import Pager from "./_components/Pager";
import PostList from "./_components/PostList";
import TopicNav from "./_components/TopicNav";

export const metadata: Metadata = {
  title: "Virtual Assistant Blog: Guides and How-Tos",
  description: "Guides on hiring and working with a virtual assistant, from Keach Assistants: Amazon, ecommerce, resellers, real estate, bookkeeping, marketing and more.",
  alternates: { canonical: "/blog/" },
};

export default function BlogIndex() {
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "CollectionPage", name: "Keach Assistants blog", url: `${SITE_URL}/blog/` }} />
      <div className="wrap"><Breadcrumbs items={[{ name: "Blog", href: "/blog/" }]} /></div>
      <section className="page-hero">
        <div className="wrap">
          <h1>Blog</h1>
          <p className="lede">Guides on hiring and working with a virtual assistant.</p>
          <TopicNav />
        </div>
      </section>
      <section className="sec" style={{ paddingTop: 0 }} aria-label="Latest posts">
        <div className="wrap">
          <PostList posts={getPage(1)} />
          <Pager page={1} total={getTotalPages()} />
        </div>
      </section>
    </>
  );
}
