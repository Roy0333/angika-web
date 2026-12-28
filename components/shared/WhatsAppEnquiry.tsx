import { buildEnquiryUrl, getOrderUrl, type WhatsAppProduct } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/shared/WhatsAppIcon";

type WhatsAppEnquiryProps = {
  /** Business WhatsApp number (getWhatsAppNumber() on the server, passed down). */
  number: string;
  /** Item name for the accessible label (and the message, for items without a product record). */
  name: string;
  /** A real product: sends the SOP §12.1 order message (name, product ID, image URL, link). */
  product?: WhatsAppProduct;
  /** For products that can't be ordered now: asks when it will be available instead. */
  askAvailability?: boolean;
  /** Items without a product record (wedding services): site path of the image, sent as a full URL. */
  imagePath?: string;
  /** Items without a product record: site path of the item's page, sent as a full URL. */
  href?: string;
  className?: string;
};

/**
 * Square green WhatsApp button (slightly rounded corners) for product and service cards. Opens WhatsApp in a new
 * tab with the message already typed in; the customer sends it themselves. Hidden when no number is set.
 */
export function WhatsAppEnquiry({
  number,
  name,
  product,
  askAvailability,
  imagePath,
  href,
  className = "",
}: WhatsAppEnquiryProps) {
  const url = product
    ? getOrderUrl(number, product, { askAvailability })
    : buildEnquiryUrl(number, { name, imagePath, href });
  if (!url) return null;

  const action = product && !askAvailability ? "Order" : "Ask about";
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${action} ${name} on WhatsApp (opens in a new tab)`}
      title={product && !askAvailability ? "Order on WhatsApp" : "Ask on WhatsApp"}
      className={`inline-flex size-9 shrink-0 items-center justify-center rounded-lg bg-whatsapp text-white shadow-[0_6px_14px_-6px_rgb(18_140_74/0.8)] transition-[background-color,transform] duration-200 hover:-translate-y-0.5 hover:bg-whatsapp-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dusty-rose ${className}`}
    >
      <WhatsAppIcon className="size-5" />
    </a>
  );
}
