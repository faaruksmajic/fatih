import { getHeroImages, localHero } from "@/db/hero";
import { PageHead } from "../../PageHead";
import { Editor } from "./Editor";

export const dynamic = "force-dynamic";

export default async function HeroPage() {
  return <>
    <PageHead title="Hero gallery" sub="The first image opens the homepage in every language." />
    <Editor initial={await getHeroImages()} local={localHero} />
  </>;
}
