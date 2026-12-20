export type CategorySummary = {
  id: string;
  name: string;
  slug: string;
};

export type CategoryWithCount = CategorySummary & {
  description: string | null;
  productCount: number;
};
