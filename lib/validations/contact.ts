/**
 * Topics for the contact form (SOP §8.7). Lives outside lib/actions/contact.ts because a "use server" file may
 * only export async functions, and the form (a Client Component) needs the list too.
 */
export const CONTACT_SUBJECTS = [
  "Order & delivery",
  "Sizing & blouse stitching",
  "Returns & exchange",
  "Wedding pieces (Exclusive)",
  "Wholesale",
  "Something else",
] as const;
