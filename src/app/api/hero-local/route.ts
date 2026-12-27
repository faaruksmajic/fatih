import { mkdir, writeFile } from "node:fs/promises";
import { requireAdminSession } from "@/lib/auth/require-session";
import { localHero } from "@/db/hero";

export async function POST(request: Request) {
  if (!localHero) return new Response(null, { status: 404 });
  await requireAdminSession();
  const file = (await request.formData()).get("image");
  const extensions = new Map([["image/jpeg","jpg"], ["image/png","png"], ["image/webp","webp"]]);
  if (!(file instanceof File) || !extensions.has(file.type) || file.size > 15000000)
    return new Response(null, { status: 400 });
  const url = `/hero-local/${crypto.randomUUID()}.${extensions.get(file.type)}`;
  await mkdir("public/hero-local", { recursive: true });
  await writeFile("public" + url, new Uint8Array(await file.arrayBuffer()));
  return Response.json({ url });
}
