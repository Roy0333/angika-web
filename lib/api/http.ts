import "server-only";
import { NextResponse } from "next/server";
import { unstable_rethrow } from "next/navigation";
import { z } from "zod";
import { Prisma } from "@/lib/generated/prisma/client";
import type { ApiErrorBody, ApiErrorCode } from "@/types/api";

/**
 * Helpers for the admin REST API (SOP §8.1).
 * Success: { data, meta? }. Error: { error: { code, message, fields? } }.
 * Internal error details are logged on the server and never returned.
 */

export class ApiError extends Error {
  constructor(
    public readonly status: number,
    public readonly code: ApiErrorCode,
    message: string,
    public readonly fields?: Record<string, string[]>,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

export const notFound = (what = "Resource") => new ApiError(404, "NOT_FOUND", `${what} not found`);
export const conflict = (message: string) => new ApiError(409, "CONFLICT", message);

export function ok<T>(data: T, init?: { status?: number; meta?: Record<string, unknown> }) {
  return NextResponse.json(init?.meta ? { data, meta: init.meta } : { data }, {
    status: init?.status ?? 200,
    headers: { "Cache-Control": "no-store" },
  });
}

export function noContent() {
  return new NextResponse(null, { status: 204, headers: { "Cache-Control": "no-store" } });
}

function errorResponse(status: number, body: ApiErrorBody["error"], headers?: HeadersInit) {
  return NextResponse.json({ error: body } satisfies ApiErrorBody, {
    status,
    headers: { "Cache-Control": "no-store", ...headers },
  });
}

/** Parses a value with a Zod schema, throwing a 422 ApiError with per-field messages on failure. */
export function parseOrThrow<S extends z.ZodType>(schema: S, value: unknown): z.output<S> {
  const result = schema.safeParse(value);
  if (!result.success) {
    const fields: Record<string, string[]> = {};
    for (const issue of result.error.issues) {
      const key = issue.path.join(".") || "_";
      (fields[key] ??= []).push(issue.message);
    }
    throw new ApiError(422, "VALIDATION_ERROR", "Some fields are invalid", fields);
  }
  return result.data;
}

/** Reads a JSON body; an empty or malformed body becomes a 400. */
export async function readJson(request: Request): Promise<unknown> {
  try {
    return await request.json();
  } catch {
    throw new ApiError(400, "BAD_REQUEST", "Request body must be valid JSON");
  }
}

/** Parses a positive integer route param such as a product ID. */
export function intParam(value: string, name = "id") {
  const n = Number(value);
  if (!Number.isSafeInteger(n) || n <= 0) throw new ApiError(400, "BAD_REQUEST", `Invalid ${name}`);
  return n;
}

/** Converts thrown errors into the API error format. Use as the catch-all in every admin handler. */
export function handleError(error: unknown) {
  if (error instanceof ApiError) {
    const headers =
      error.status === 401 ? { "WWW-Authenticate": 'Bearer realm="admin"' } : undefined;
    return errorResponse(
      error.status,
      { code: error.code, message: error.message, ...(error.fields && { fields: error.fields }) },
      headers,
    );
  }
  if (error instanceof Prisma.PrismaClientKnownRequestError) {
    if (error.code === "P2002") {
      const target = (error.meta?.target as string[] | string | undefined) ?? "field";
      const field = Array.isArray(target) ? target.join(", ") : target;
      return errorResponse(409, { code: "CONFLICT", message: `A record with this ${field} already exists` });
    }
    if (error.code === "P2025") return errorResponse(404, { code: "NOT_FOUND", message: "Resource not found" });
    if (error.code === "P2003") {
      return errorResponse(409, { code: "CONFLICT", message: "This record is still referenced by other data" });
    }
  }
  console.error("[admin-api]", error);
  return errorResponse(500, { code: "INTERNAL_ERROR", message: "Something went wrong" });
}

/** Wraps a Route Handler so every thrown error becomes a JSON error response. */
export function route<Args extends unknown[]>(fn: (...args: Args) => Promise<Response>) {
  return async (...args: Args): Promise<Response> => {
    try {
      return await fn(...args);
    } catch (error) {
      // Let Next.js internal signals (prerender bailout, redirects) propagate.
      unstable_rethrow(error);
      return handleError(error);
    }
  };
}
