import Link from "next/link";
import { TOPICS } from "@/lib/blog";

export default function TopicNav({ current }: { current?: string }) {
  return (
    <ul className="blog-topics" aria-label="Blog topics">
      <li><Link href="/blog/" aria-current={current ? undefined : "page"}>All posts</Link></li>
      {TOPICS.map((t) => (
        <li key={t.slug}><Link href={`/blog/topic/${t.slug}/`} aria-current={t.slug === current ? "page" : undefined}>{t.label}</Link></li>
      ))}
    </ul>
  );
}
