import Image from "next/image";
import { cn } from "@/lib/utils";

type ProductPhotoProps = {
  image: { imageUrl: string; altText: string | null } | null;
  /** Product name: alt text fallback and the placeholder letter. */
  name: string;
  sizes: string;
  className?: string;
  priority?: boolean;
};

/**
 * Product image that fills its (relative) parent, or a soft blush placeholder with the product's first letter when
 * the product has no photo yet.
 */
export function ProductPhoto({ image, name, sizes, className, priority }: ProductPhotoProps) {
  if (!image) {
    return (
      <span
        aria-hidden
        className={cn(
          "absolute inset-0 flex items-center justify-center bg-linear-135 from-blush-200 to-blush-300 font-display text-6xl font-bold text-maroon/30",
          className,
        )}
      >
        {name.charAt(0)}
      </span>
    );
  }
  return (
    <Image
      src={image.imageUrl}
      alt={image.altText || name}
      fill
      sizes={sizes}
      priority={priority}
      className={cn("object-cover", className)}
    />
  );
}
