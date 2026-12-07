import Link from "next/link";

export interface DocsBreadcrumbItem {
  label: string;
  href?: string;
}

export function DocsBreadcrumbs({ items }: { items: DocsBreadcrumbItem[] }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="docs__breadcrumb">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={`${item.label}-${index}`}>
              {item.href && !isLast ? (
                <Link href={item.href}>{item.label}</Link>
              ) : (
                <span aria-current={isLast ? "page" : undefined}>{item.label}</span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
