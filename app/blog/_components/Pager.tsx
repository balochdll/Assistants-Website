import Link from "next/link";
import { pagePath } from "@/lib/blog";

export default function Pager({ page, total }: { page: number; total: number }) {
  const nums = Array.from({ length: total }, (_, i) => i + 1).filter((n) => n === 1 || n === total || Math.abs(n - page) <= 2);
  return (
    <nav className="pager" aria-label="Blog pages">
      {page > 1 && <Link href={pagePath(page - 1)} rel="prev">Newer posts</Link>}
      <ol>
        {nums.map((n, i) => (
          <li key={n}>
            {i > 0 && n - nums[i - 1] > 1 && <span aria-hidden="true">…</span>}
            {n === page ? <span aria-current="page">{n}</span> : <Link href={pagePath(n)}>{n}</Link>}
          </li>
        ))}
      </ol>
      {page < total && <Link href={pagePath(page + 1)} rel="next">Older posts</Link>}
    </nav>
  );
}
