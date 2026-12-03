import { mimeForExtension } from "@/lib/security/upload";
import { readLocalUpload } from "@/lib/storage";

/**
 * Serves files uploaded after the server started. `next start` only knows the files that were in
 * public/ at startup, so without this the image optimizer gets a 404 for every new upload.
 */
export async function GET(_req: Request, { params }: { params: Promise<{ path: string[] }> }) {
  const key = (await params).path.join("/");
  const mime = mimeForExtension(key.split(".").pop() ?? "");
  const file = mime ? await readLocalUpload(key) : null;
  if (!mime || !file) return new Response("Not found", { status: 404 });
  return new Response(new Uint8Array(file), {
    headers: {
      "Content-Type": mime,
      "Cache-Control": "public, max-age=2592000",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
