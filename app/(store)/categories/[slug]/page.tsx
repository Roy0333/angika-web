import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCategoryBySlug } from "@/lib/db/categories";
import { ContentBanner } from "@/components/store/layout/ContentBanner";
import { ShopRibbon } from "@/components/store/shop/ShopRibbon";
import { ShopGuarantees } from "@/components/store/shop/ShopGuarantees";
import { ShopResults, ShopResultsSkeleton } from "@/components/store/shop/ShopResults";

export async function generateMetadata({ params }: PageProps<"/categories/[slug]">): Promise<Metadata> {
  const category = await getCategoryBySlug((await params).slug);
  if (!category) return { title: "Category not found" };
  return {
    title: category.name,
    description: category.description ?? `Shop ${category.name.toLowerCase()} from Bengal's weaver clusters.`,
  };
}

/**
 * Category page ("/categories/[slug]"): the Shop layout with the category fixed by the URL. Banner images come
 * from content "shop.banner", the heading and intro from the category. Unknown slugs show the 404 page.
 */
export default function CategoryPage({ params, searchParams }: PageProps<"/categories/[slug]">) {
  return (
    <Suspense fallback={<CategoryFallback />}>
      <CategoryContent params={params} searchParams={searchParams} />
    </Suspense>
  );
}

async function CategoryContent({ params, searchParams }: PageProps<"/categories/[slug]">) {
  const { slug } = await params;
  const category = await getCategoryBySlug(slug);
  if (!category) notFound();

  return (
    <>
      <ContentBanner
        contentKey="shop.banner"
        headingId="category-heading"
        crumb={category.name}
        title={category.name}
        description={category.description ?? undefined}
      />
      <ShopRibbon />

      <div className="container-page flex flex-col gap-8 pt-10 pb-16">
        <Suspense fallback={<ShopResultsSkeleton />}>
          <ShopResults
            basePath={`/categories/${category.slug}`}
            searchParams={searchParams}
            fixedCategory={category.slug}
          />
        </Suspense>
        <ShopGuarantees />
      </div>
    </>
  );
}

function CategoryFallback() {
  return (
    <>
      <div className="h-80 animate-pulse bg-maroon" />
      <div className="container-page pt-10 pb-16">
        <ShopResultsSkeleton />
      </div>
    </>
  );
}
