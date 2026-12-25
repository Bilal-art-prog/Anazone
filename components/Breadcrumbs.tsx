import Link from "next/link";
import { breadcrumbSchema } from "@/lib/seo";

export type Crumb = { name: string; path: string };

export default function Breadcrumbs({ items, dark = false }: { items: Crumb[]; dark?: boolean }) {
  const schema = breadcrumbSchema(items);
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
      />
      <nav aria-label="Breadcrumb" className={`text-xs font-medium sm:text-sm ${dark ? "text-white/85" : ""}`} style={dark ? undefined : { color: "var(--muted)" }}>
        <ol className="flex flex-wrap items-center gap-1.5">
          {items.map((item, idx) => {
            const last = idx === items.length - 1;
            return (
              <li key={item.path} className="inline-flex items-center gap-1.5">
                {idx > 0 && <span aria-hidden="true">/</span>}
                {last ? (
                  <span aria-current="page" className={dark ? "font-semibold text-white" : "font-semibold"} style={dark ? undefined : { color: "var(--ink)" }}>
                    {item.name}
                  </span>
                ) : (
                  <Link href={item.path} className="hover:underline">
                    {item.name}
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
