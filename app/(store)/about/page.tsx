import type { Metadata } from "next";
import { site } from "@/data/site";
import { PageHeader } from "@/components/shared/PageHeader";

export const metadata: Metadata = {
  title: "About",
  description: `About ${site.name}.`,
};

export default function AboutPage() {
  return (
    <div className="container-page space-y-6 py-10">
      <PageHeader title={`About ${site.name}`} />
      <p className="max-w-2xl text-muted-foreground">Add the business story here.</p>
    </div>
  );
}
