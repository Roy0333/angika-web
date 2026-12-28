import Image from "next/image";
import { getContent } from "@/lib/db/content";

/** Announcement strip above the header bar; text from content "site.announcement" (SOP §8.7). */
export async function AnnouncementBar() {
  const a = await getContent("site.announcement");

  return (
    <div className="flex items-center border-b border-sand-200/40 bg-sand-100 px-4 pt-1.5 pb-[7px]">
      <p className="hidden w-24 shrink-0 type-eyebrow text-khaki-600 sm:block">{a.leftText}</p>
      <p className="min-w-0 flex-1 text-center text-small leading-4 font-medium tracking-[0.025em] text-maroon">
        {a.message}
        {a.code && (
          <>
            {" "}
            <span className="font-bold tracking-[0.05em] underline decoration-dusty-rose decoration-wavy decoration-1 underline-offset-2">
              {a.code}
            </span>
          </>
        )}
        {a.codeSuffix && ` ${a.codeSuffix}`}
      </p>
      <p className="hidden w-24 shrink-0 items-center justify-end gap-1.5 text-label font-bold text-maroon sm:flex">
        <Image src="/icons/header/pan-india.svg" alt="" width={15} height={15} />
        PAN-INDIA
      </p>
    </div>
  );
}
