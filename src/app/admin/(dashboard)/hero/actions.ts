"use server";

import { revalidatePath } from "next/cache";
import { requireAdminSession } from "@/lib/auth/require-session";
import { setHeroImages, validHeroImage } from "@/db/hero";
import { revalidateSite } from "@/lib/revalidate-site";

export async function saveHero(images: string[]) {
  await requireAdminSession();
  if (!Array.isArray(images) || !images.length || images.length > 12 || !images.every(validHeroImage))
    throw new Error("Invalid gallery");
  await setHeroImages(images);
  revalidateSite();
  revalidatePath("/admin/hero");
}
