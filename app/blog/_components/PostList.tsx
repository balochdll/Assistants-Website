import Link from "next/link";
import { formatDate, topicBySlug, type BlogPost } from "@/lib/blog";

export default function PostList({ posts }: { posts: BlogPost[] }) {
  return (
    <ul className="blog-list">
      {posts.map((p) => (
        <li key={p.slug} className="blog-card">
          <p className="blog-meta">
            {topicBySlug(p.topic)?.label} · <time dateTime={p.published.slice(0, 10)}>{formatDate(p.published)}</time>
          </p>
          <h3><Link href={p.path}>{p.title}</Link></h3>
          {p.description && <p>{p.description}</p>}
        </li>
      ))}
    </ul>
  );
}
