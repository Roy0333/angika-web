import type { Metadata } from "next";
import Image from "next/image";
import { getFaqs } from "@/lib/db/content";
import { formatAddress, getSiteSettings } from "@/lib/db/settings";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { ContentBanner } from "@/components/store/layout/ContentBanner";
import { ContactForm } from "@/components/store/contact/ContactForm";
import { StudioCard } from "@/components/store/contact/StudioCard";
import { ContactMap } from "@/components/store/contact/ContactMap";
import { ContactFaq } from "@/components/store/contact/ContactFaq";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  return {
    title: "Contact",
    description: `Write to ${settings.businessName} or visit our studio at ${formatAddress(settings)}.`,
  };
}

const quickLink =
  "flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-small leading-4 font-semibold text-blush-50 ring-1 ring-white/15 transition-colors hover:bg-white/20";

/**
 * Contact page ("/contact") from Figma "ANGIKA - Contact Us" (node 615:3730).
 * Banner from content "contact.banner"; contact details, map and hours from site settings; FAQs from the admin
 * app; the form sends with the sendContactMessage Server Action (SOP §8.7).
 */
export default async function ContactPage() {
  const [settings, faqs] = await Promise.all([getSiteSettings(), getFaqs()]);
  const whatsappUrl = settings.whatsappNumber ? buildWhatsAppUrl(settings.whatsappNumber, "Hello Angika!") : null;
  const phoneHref = settings.contactPhone?.replace(/[^\d+]/g, "");

  return (
    <>
      <ContentBanner contentKey="contact.banner" headingId="contact-heading" crumb="Contact">
        <ul className="flex flex-wrap gap-2">
          {phoneHref && (
            <li>
              <a href={`tel:${phoneHref}`} className={quickLink}>
                <Image src="/icons/contact/phone.svg" alt="" width={16} height={16} className="brightness-0 invert" />
                Call us
              </a>
            </li>
          )}
          {whatsappUrl && (
            <li>
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className={quickLink}>
                <Image src="/icons/contact/chat.svg" alt="" width={16} height={16} className="brightness-0 invert" />
                WhatsApp
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </li>
          )}
          {settings.contactEmail && (
            <li>
              <a href={`mailto:${settings.contactEmail}`} className={quickLink}>
                <Image src="/icons/contact/mail.svg" alt="" width={16} height={16} className="brightness-0 invert" />
                {settings.contactEmail}
              </a>
            </li>
          )}
        </ul>
      </ContentBanner>

      <section aria-label="Write to us or visit" className="py-16 lg:py-20">
        <div className="container-page grid items-start gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
          <div className="lg:col-span-5">
            <StudioCard settings={settings} />
          </div>
        </div>
      </section>

      <ContactMap settings={settings} />
      <ContactFaq faqs={faqs} email={settings.contactEmail} />
    </>
  );
}
