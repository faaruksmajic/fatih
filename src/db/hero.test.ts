import { expect, it, vi } from "vitest";

it("keeps the local hero order and rejects external images", async () => {
  vi.stubEnv("NODE_ENV", "development");
  vi.stubEnv("DATABASE_URL", undefined);
  let contents: string | undefined;
  vi.doMock("node:fs/promises", () => ({
    readFile: async () => {
      if (!contents) throw Object.assign(new Error(), { code: "ENOENT" });
      return contents;
    },
    writeFile: async (_: string, data: string) => { contents = data; },
  }));
  try {
    const { getHeroImages, setHeroImages, validHeroImage } = await import("./hero");
    const images = ["/hero-local/abc.jpg", ...await getHeroImages()];
    expect(images.every(validHeroImage)).toBe(true);
    expect(validHeroImage("https://example.com/bad.jpg")).toBe(false);
    await setHeroImages(images);
    expect(await getHeroImages()).toEqual(images);
  } finally {
    vi.unstubAllEnvs();
    vi.doUnmock("node:fs/promises");
  }
});
