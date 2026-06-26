import { notFound } from "next/navigation";
import type { Metadata } from "next";
import StyleLanding from "@/components/landing/StyleLanding";
import AltLanding from "@/components/landing/AltLanding";
import {
  STYLES,
  ALTERNATIVES,
  styleFromGeneratorSlug,
} from "@/lib/seo/data";

export const dynamicParams = false;

export function generateStaticParams() {
  const params: { generator: string }[] = [];
  for (const s of STYLES) {
    params.push({ generator: `${s.id}-citation-generator` });
    if (s.editionSlug)
      params.push({ generator: `${s.id}-${s.editionSlug}-citation-generator` });
  }
  for (const a of ALTERNATIVES) params.push({ generator: a.slug });
  return params;
}

export function generateMetadata({
  params,
}: {
  params: { generator: string };
}): Metadata {
  const gen = styleFromGeneratorSlug(params.generator);
  if (gen) {
    const name = `${gen.style.label}${gen.style.edition ? " " + gen.style.edition : ""}`;
    return {
      title: `${name} Citation Generator — Free, No Sign-up`,
      description: `Free ${name} citation generator. Create accurate ${name} references from a URL, DOI or ISBN, with link-rot detection. No account, no ads.`,
      alternates: { canonical: `/${params.generator}` },
    };
  }
  const alt = ALTERNATIVES.find((a) => a.slug === params.generator);
  if (alt) {
    return {
      title: `Free ${alt.competitor} Alternative — CitaVault`,
      description: `Looking for a free ${alt.competitor} alternative? CitaVault generates six citation styles free and checks your sources for dead links.`,
      alternates: { canonical: `/${params.generator}` },
    };
  }
  return {};
}

export default function GeneratorPage({
  params,
}: {
  params: { generator: string };
}) {
  const gen = styleFromGeneratorSlug(params.generator);
  if (gen) return <StyleLanding style={gen.style} />;

  const alt = ALTERNATIVES.find((a) => a.slug === params.generator);
  if (alt) return <AltLanding alt={alt} />;

  notFound();
}
