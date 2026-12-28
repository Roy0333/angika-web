import { getContent, getPlacementProducts } from "@/lib/db/content";
import { getWhatsAppNumber } from "@/lib/db/settings";
import { ProductSliderSection } from "@/components/store/products/ProductSliderSection";

/**
 * Home "Bor-Approved Bestsellers" section from Figma "ANGIKA - Home" → Section 3 (node 1:875).
 * Heading from content "home.bestsellers"; products are the admin's hand-picked HOME_BESTSELLERS list (SOP §8.7).
 * Hidden while the list is empty.
 */
export async function BestsellersSection() {
  const [content, products, whatsappNumber] = await Promise.all([
    getContent("home.bestsellers"),
    getPlacementProducts("HOME_BESTSELLERS"),
    getWhatsAppNumber(),
  ]);

  return (
    <ProductSliderSection
      id="bestsellers"
      eyebrow={content.eyebrow}
      title={content.title}
      description={content.description}
      products={products}
      whatsappNumber={whatsappNumber}
      label="Bestseller products"
    />
  );
}
