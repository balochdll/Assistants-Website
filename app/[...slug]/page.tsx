// Catch-all for carried-over URLs that keep their exact old WordPress paths: the 288 blog posts
// (/va/..., /real-estate/...) and the service pages (/walmart-virtual-assistant-services/...).
// Any path that is not one of these or another route 404s.
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import ServicePage from "@/components/ServicePage";
import { getAllServicePages, getServicePage } from "@/lib/servicePages";
import { SITE_URL, business } from "@/content/site";
import { formatDate, getAllPosts, getPostByPath, getRelatedPosts, serviceLabel, topicBySlug, type BlogPost } from "@/lib/blog";
import JsonLd from "../blog/_components/JsonLd";
import PostList from "../blog/_components/PostList";

export const dynamicParams = false;

export function generateStaticParams() {
  return [...getAllPosts(), ...getAllServicePages()].map((p) => ({ slug: p.path.split("/").filter(Boolean) }));
}

async function load(params: Promise<{ slug: string[] }>): Promise<BlogPost> {
  const { slug } = await params;
  const post = getPostByPath(`/${slug.join("/")}/`);
  if (!post) notFound();
  return post;
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string[] }> }): Promise<Metadata> {
  const svc = getServicePage(`/${(await params).slug.join("/")}/`);
  if (svc) return { title: svc.title, description: svc.description, alternates: { canonical: svc.path }, openGraph: { title: svc.title, description: svc.description, url: svc.path } };
  const post = await load(params);
  const image = post.featuredImage?.src;
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: post.path },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.description,
      url: post.path,
      publishedTime: `${post.published}Z`,
      modifiedTime: `${post.modified}Z`,
      ...(image ? { images: [{ url: image, width: post.featuredImage?.width, height: post.featuredImage?.height }] } : {}),
    },
  };
}

// Put the short "service" box after the opening paragraph.
function splitIntro(html: string): [string, string] {
  const i = html.indexOf("</p>");
  return i === -1 ? [html, ""] : [html.slice(0, i + 4), html.slice(i + 4)];
}

export default async function PostPage({ params }: { params: Promise<{ slug: string[] }> }) {
  const svc = getServicePage(`/${(await params).slug.join("/")}/`);
  if (svc) return <ServicePage s={svc} />;
  const post = await load(params);
  const topic = topicBySlug(post.topic);
  const [intro, rest] = splitIntro(post.html);
  const org = { "@type": "Organization", name: business.name, url: SITE_URL };
  const ld = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: `${post.published}Z`,
    dateModified: `${post.modified}Z`,
    mainEntityOfPage: `${SITE_URL}${post.path}`,
    url: `${SITE_URL}${post.path}`,
    ...(post.featuredImage ? { image: `${SITE_URL}${post.featuredImage.src}` } : {}),
    author: org,
    publisher: { ...org, logo: { "@type": "ImageObject", url: `${SITE_URL}/keach-logo.png` } },
  };
  const service = post.service;
  const related = getRelatedPosts(post);
  return (
    <>
      <JsonLd data={ld} />
      <div className="wrap">
        <Breadcrumbs
          items={[
            { name: "Blog", href: "/blog/" },
            ...(topic ? [{ name: topic.label, href: `/blog/topic/${topic.slug}/` }] : []),
            { name: post.title, href: post.path },
          ]}
        />
      </div>
      <article className="post">
        <header className="wrap post-head">
          <h1>{post.title}</h1>
          <p className="post-meta">
            By Keach Assistants team · <time dateTime={post.published.slice(0, 10)}>{formatDate(post.published)}</time>
            {post.modified.slice(0, 10) !== post.published.slice(0, 10) && <> · Updated <time dateTime={post.modified.slice(0, 10)}>{formatDate(post.modified)}</time></>}
          </p>
        </header>
        {post.featuredImage && (
          <div className="wrap post-hero">
            <Image src={post.featuredImage.src} alt={post.featuredImage.alt || post.title} width={post.featuredImage.width} height={post.featuredImage.height} priority sizes="(max-width: 800px) 100vw, 800px" />
          </div>
        )}
        <div className="wrap">
          <div className="post-body" dangerouslySetInnerHTML={{ __html: intro }} />
          <aside className="post-box" aria-label="Related service">
            <p>Looking for help with this? Read about <Link href={service}>{serviceLabel(service)}</Link>.</p>
          </aside>
          <div className="post-body" dangerouslySetInnerHTML={{ __html: rest }} />
        </div>
      </article>

      {related.length > 0 && (
        <section className="sec" aria-labelledby="related-h">
          <div className="wrap">
            <div className="sec-head"><h2 id="related-h">More in {topic?.label.toLowerCase()}</h2></div>
            <PostList posts={related} />
          </div>
        </section>
      )}

      <section className="final" aria-labelledby="post-final-h">
        <div className="wrap">
          <h2 id="post-final-h">Need a hand with this?</h2>
          <p>Tell us the role and hours on a 15-minute call and we&apos;ll quote your rate.</p>
          <div className="actions">
            <Link className="btn btn-light" href="/book-a-call/">Book a 15-min call</Link>
            <Link className="phone" href={service}>See {serviceLabel(service)}</Link>
            {post.alsoLinksTo && <Link className="phone" href={post.alsoLinksTo}>See {serviceLabel(post.alsoLinksTo)}</Link>}
          </div>
        </div>
      </section>
    </>
  );
}
