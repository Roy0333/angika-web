import "server-only";
import { prisma } from "@/lib/prisma";

/**
 * Customer profile reads for /account. Per-user data: never wrap these in "use cache".
 * Callers pass the customer ID from the session (lib/auth/guards), never from user input.
 */
export async function getCustomerProfile(customerId: string) {
  return prisma.customer.findUnique({
    where: { id: customerId },
    select: { id: true, name: true, email: true, phone: true, createdAt: true },
  });
}
