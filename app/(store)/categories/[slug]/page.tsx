import { Suspense } from "react";
import type { Metadata } from "next";
import { PageHeader } from "@/components/shared/PageHeader";
import { ComingSoon } from "@/components/shared/ComingSoon";

export const metadata: Metadata = { title: "Category" };

// Phase 7: load the category with getCategoryBySlug() and list its published products.
export default function CategoryPage({ params }: PageProps<"/categories/[slug]">) {
  return (
    <div className="container-page space-y-8 py-10">
      <Suspense fallback={<PageHeader title="Category" />}>
        {params.then(({ slug }) => (
          <PageHeader title="Category" description={`Slug: ${slug}`} />
        ))}
      </Suspense>
      <ComingSoon phase="Phase 7" />
    </div>
  );
}
