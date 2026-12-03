import fs from "node:fs";
import path from "node:path";
import Breadcrumbs from "./Breadcrumbs";

type Legal = { title: string; updated: string | null; html: string };

export function loadLegal(slug: string): Legal {
  return JSON.parse(fs.readFileSync(path.join(process.cwd(), "content", "legal", `${slug}.json`), "utf8"));
}

// Legal text is carried over from the old site unchanged in meaning (see reports/service-pages-changes-marketing.md).
export default function LegalPage({ slug }: { slug: string }) {
  const doc = loadLegal(slug);
  return (
    <>
      <div className="wrap"><Breadcrumbs items={[{ name: doc.title, href: `/${slug}/` }]} /></div>
      <article className="post">
        <header className="wrap post-head">
          <h1>{doc.title}</h1>
          {doc.updated && <p className="post-meta">Last updated {doc.updated}</p>}
        </header>
        <div className="wrap"><div className="post-body" dangerouslySetInnerHTML={{ __html: doc.html }} /></div>
      </article>
    </>
  );
}
