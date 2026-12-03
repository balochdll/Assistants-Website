import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import { SITE_URL } from "@/content/site";
import { getPostsByTopic, serviceLabel, topicBySlug, TOPICS } from "@/lib/blog";
import JsonLd from "../../_components/JsonLd";
import PostList from "../../_components/PostList";
import TopicNav from "../../_components/TopicNav";

export const dynamicParams = false;

export function generateStaticParams() {
  return TOPICS.map((t) => ({ topic: t.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ topic: string }> }): Promise<Metadata> {
  const t = topicBySlug((await params).topic);
  if (!t) notFound();
  return {
    title: `${t.label} Virtual Assistant Guides`,
    description: t.intro,
    alternates: { canonical: `/blog/topic/${t.slug}/` },
  };
}

export default async function TopicPage({ params }: { params: Promise<{ topic: string }> }) {
  const t = topicBySlug((await params).topic);
  if (!t) notFound();
  const posts = getPostsByTopic(t.slug);
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "CollectionPage", name: `${t.label} guides`, url: `${SITE_URL}/blog/topic/${t.slug}/` }} />
      <div className="wrap"><Breadcrumbs items={[{ name: "Blog", href: "/blog/" }, { name: t.label, href: `/blog/topic/${t.slug}/` }]} /></div>
      <section className="page-hero">
        <div className="wrap">
          <h1>{t.label} guides</h1>
          <p className="lede">{t.intro} <Link href={t.service}>See {serviceLabel(t.service)}</Link>.</p>
          <TopicNav current={t.slug} />
        </div>
      </section>
      <section className="sec" style={{ paddingTop: 0 }} aria-label={`${t.label} posts`}>
        <div className="wrap"><PostList posts={posts} /></div>
      </section>
    </>
  );
}
