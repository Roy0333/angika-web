import { site } from "@/data/site";
import { buildEnquiryUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/shared/WhatsAppIcon";

type WhatsAppEnquiryProps = {
  /** Item name put in the WhatsApp message and the accessible label. */
  name: string;
  /** Site path of the item's image, sent as a full URL in the message. */
  imagePath?: string;
  /** Site path of the item's page, sent as a full URL in the message. */
  href?: string;
  className?: string;
};

/**
 * Square green WhatsApp button (slightly rounded corners) for product and service cards. Opens WhatsApp in a new tab with the item's
 * name, image URL and page link already typed in; the customer sends the message themselves.
 */
export function WhatsAppEnquiry({ name, imagePath, href, className = "" }: WhatsAppEnquiryProps) {
  const url = buildEnquiryUrl(site.whatsapp, { name, imagePath, href });
  if (!url) return null;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Ask about ${name} on WhatsApp (opens in a new tab)`}
      title="Ask on WhatsApp"
      className={`inline-flex size-9 shrink-0 items-center justify-center rounded-lg bg-whatsapp text-white shadow-[0_6px_14px_-6px_rgb(18_140_74/0.8)] transition-[background-color,transform] duration-200 hover:-translate-y-0.5 hover:bg-whatsapp-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dusty-rose ${className}`}
    >
      <WhatsAppIcon className="size-5" />
    </a>
  );
}
