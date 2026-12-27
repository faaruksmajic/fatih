import { readFile, writeFile } from "node:fs/promises";
import { eq } from "drizzle-orm";
import { db } from "./client";
import { siteSettings } from "./schema";

export const localHero = process.env.NODE_ENV === "development" && !process.env.DATABASE_URL;
const defaults = ["/images/footer-bg.jpg"];
const file = ".hero-local.json";

export function validHeroImage(url: unknown): url is string {
  return typeof url === "string" && (defaults.includes(url) ||
    (localHero ? /^\/hero-local\/[a-f0-9-]+\.(jpg|png|webp)$/ :
      /^https:\/\/[a-z0-9-]+\.public\.blob\.vercel-storage\.com\/hero\/[\w-]+\.(jpg|png|webp)$/i).test(url));
}

export async function getHeroImages(): Promise<string[]> {
  if (localHero) {
    try {
      return JSON.parse(await readFile(file, "utf8"));
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code !== "ENOENT") throw error;
      return defaults;
    }
  }
  if (!process.env.DATABASE_URL) return defaults;
  const [row] = await db.select({ images: siteSettings.heroImages }).from(siteSettings).where(eq(siteSettings.id, 1));
  return row?.images?.length ? row.images : defaults;
}

export async function publicHeroImages() {
  try {
    return await getHeroImages();
  } catch (error) {
    console.error("Hero gallery unavailable", error);
    return defaults;
  }
}

export async function setHeroImages(images: string[]) {
  if (localHero) return writeFile(file, JSON.stringify(images));
  await db.insert(siteSettings).values({ id: 1, heroImages: images })
    .onConflictDoUpdate({ target: siteSettings.id, set: { heroImages: images, updatedAt: new Date() } });
}
