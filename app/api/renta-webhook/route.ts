import { revalidatePath, revalidateTag } from "next/cache";
import { verifyWebhook } from "@/lib/renta/renta-store";
import { RENTA_TAG } from "@/lib/renta/store";

/**
 * Renta says something changed (a post published, a vehicle edited, redirects updated): refresh every page that reads
 * from it now instead of waiting for the five-minute refresh. Add this address as a webhook in Renta (Online store >
 * site > Developers > Webhooks) and put its signing secret in RENTA_WEBHOOK_SECRET.
 */
export async function POST(request: Request) {
  const secret = process.env.RENTA_WEBHOOK_SECRET;
  const raw = await request.text();
  if (!secret || !(await verifyWebhook(raw, request.headers.get("X-Renta-Signature"), secret))) {
    return new Response("Bad signature", { status: 401 });
  }
  revalidateTag(RENTA_TAG, "max");
  revalidatePath("/", "layout");
  return Response.json({ ok: true });
}
