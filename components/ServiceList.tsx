import Link from "next/link";
import Icon from "./Icon";
import type { Service } from "@/content/services";

// A directory of services: one row each, name, what the VA does, and a link.
export default function ServiceList({ title, items }: { title?: string; items: Service[] }) {
  return (
    <div className="svc">
      {title && <h3 className="svc-h">{title}</h3>}
      <ul>
        {items.map((s) => (
          <li key={s.href}>
            <Link href={s.href}>
              <strong>{s.name}</strong>
              <span>{s.line}</span>
              <Icon name="arrow" />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
