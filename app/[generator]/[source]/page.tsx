import { notFound } from "next/navigation";
import type { Metadata } from "next";
import StyleLanding from "@/components/landing/StyleLanding";
import {
  STYLES,
  SOURCE_TYPES,
  SOURCE_BY_SLUG,
  styleFromGeneratorSlug,
} from "@/lib/seo/data";

export const dynamicParams = false;

export function generateStaticParams() {
  const params: { generator: string; source: string }[] = [];
  for (const s of STYLES) {
    for (const src of SOURCE_TYPES) {
      params.push({
        generator: `${s.id}-citation-generator`,
        source: src.slug,
      });
    }
  }
  return params;
}

export function generateMetadata({
  params,
}: {
  params: { generator: string; source: string };
}): Metadata {
  const gen = styleFromGeneratorSlug(params.generator);
  const source = SOURCE_BY_SLUG[params.source];
  if (!gen || !source) return {};
  const name = `${gen.style.label}${gen.style.edition ? " " + gen.style.edition : ""}`;
  return {
    title: `Cite a ${source.label} in ${name} — Free Generator`,
    description: `How to cite a ${source.label} in ${name}. Free generator with auto-fill and link-rot detection — build the reference and copy it in seconds.`,
    alternates: { canonical: `/${params.generator}/${params.source}` },
  };
}

export default function SourcePage({
  params,
}: {
  params: { generator: string; source: string };
}) {
  const gen = styleFromGeneratorSlug(params.generator);
  const source = SOURCE_BY_SLUG[params.source];
  if (!gen || gen.isEdition || !source) notFound();
  return <StyleLanding style={gen.style} source={source} />;
}
