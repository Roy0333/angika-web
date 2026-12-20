import "server-only";
import { prisma } from "@/lib/prisma";
import { notFound } from "@/lib/api/http";
import type { ContactMessage, MessageStatus } from "@/lib/generated/prisma/client";
import type { AdminContactMessage } from "@/types/api";
import type { z } from "zod";
import type { messageFilterSchema } from "@/lib/validations/content";

/** Contact form messages for the admin app (SOP §8.7). Never cached: the admin always sees the latest. */

const toMessage = (m: ContactMessage): AdminContactMessage => ({
  id: m.id,
  name: m.name,
  email: m.email,
  phone: m.phone,
  subject: m.subject,
  message: m.message,
  whatsappOptIn: m.whatsappOptIn,
  status: m.status,
  createdAt: m.createdAt.toISOString(),
});

export async function listMessages(filters: z.infer<typeof messageFilterSchema>) {
  // Archived messages are hidden unless asked for.
  const where = { status: filters.status ?? { not: "ARCHIVED" as const } };
  const [rows, total] = await prisma.$transaction([
    prisma.contactMessage.findMany({
      where,
      orderBy: { createdAt: "desc" },
      skip: (filters.page - 1) * filters.pageSize,
      take: filters.pageSize,
    }),
    prisma.contactMessage.count({ where }),
  ]);
  return {
    items: rows.map(toMessage),
    meta: {
      page: filters.page,
      pageSize: filters.pageSize,
      total,
      pageCount: Math.max(1, Math.ceil(total / filters.pageSize)),
    },
  };
}

export async function getMessage(id: string) {
  const row = await prisma.contactMessage.findUnique({ where: { id } });
  if (!row) throw notFound("Message");
  return toMessage(row);
}

export async function setMessageStatus(id: string, status: MessageStatus) {
  await getMessage(id);
  return toMessage(await prisma.contactMessage.update({ where: { id }, data: { status } }));
}

export async function deleteMessage(id: string) {
  const { count } = await prisma.contactMessage.deleteMany({ where: { id } });
  if (!count) throw notFound("Message");
}

/** Unread count for the dashboard badge. */
export function countNewMessages() {
  return prisma.contactMessage.count({ where: { status: "NEW" } });
}
