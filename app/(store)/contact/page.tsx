import type { Metadata } from "next";
import Image from "next/image";
import { PageBanner } from "@/components/store/layout/PageBanner";
import { ContactForm } from "@/components/store/contact/ContactForm";
import { StudioCard } from "@/components/store/contact/StudioCard";
import { ContactMap } from "@/components/store/contact/ContactMap";
import { ContactFaq } from "@/components/store/contact/ContactFaq";

export const metadata: Metadata = {
  title: "Contact",
  description: "Write to Angika or visit our flagship studio at Arabinda Park Lane 1, Malda, West Bengal 732101.",
};

const quickLink =
  "flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-small leading-4 font-semibold text-blush-50 ring-1 ring-white/15 transition-colors hover:bg-white/20";

/**
 * Contact page ("/contact") from Figma "ANGIKA - Contact Us" (node 615:3730).
 * Rendered inside app/(store)/layout.tsx, so the header and footer come from there.
 * Static UI (SOP §15.1): all content is hard-coded and the form is not wired up yet.
 */
export default function ContactPage() {
  return (
    <>
      <PageBanner
        headingId="contact-heading"
        crumb="Contact"
        eyebrow="Stay connected • Get in touch"
        title={
          <>
            Let&apos;s Have an <span className="font-semibold text-sand-100 italic">Adda</span>
          </>
        }
        description="Have questions about saree lengths, kurti sizing, custom blouse stitching, or wholesale? Drop in for cha or write to us!"
        primaryImage={{
          src: "/images/shop/festive-anarkali-kurti.jpg",
          alt: "Woman twirling in a cream Anarkali kurti with a kantha yoke",
        }}
        secondaryImage={{
          src: "/images/contact/flagship-studio.jpg",
          alt: "Inside the Angika flagship studio, with sarees on display and armchairs",
        }}
      >
        <ul className="flex flex-wrap gap-2">
          <li>
            <a href="tel:+916295351954" className={quickLink}>
              <Image src="/icons/contact/phone.svg" alt="" width={16} height={16} className="brightness-0 invert" />
              Call us
            </a>
          </li>
          <li>
            <a href="https://wa.me/916295351954" target="_blank" rel="noopener noreferrer" className={quickLink}>
              <Image src="/icons/contact/chat.svg" alt="" width={16} height={16} className="brightness-0 invert" />
              WhatsApp
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </li>
          <li>
            <a href="mailto:care@angika.in" className={quickLink}>
              <Image src="/icons/contact/mail.svg" alt="" width={16} height={16} className="brightness-0 invert" />
              care@angika.in
            </a>
          </li>
        </ul>
      </PageBanner>

      <section aria-label="Write to us or visit" className="py-16 lg:py-20">
        <div className="container-page grid items-start gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
          <div className="lg:col-span-5">
            <StudioCard />
          </div>
        </div>
      </section>

      <ContactMap />
      <ContactFaq />
    </>
  );
}
