import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { CaseStudy } from "@/components/case-study";
import { isStudySlug, studies, studyOrder } from "@/lib/site";

export function generateStaticParams() {
  return studyOrder.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  if (!isStudySlug(slug)) {
    return {};
  }

  const study = studies[slug];
  return {
    title: study.title,
    description: study.summary,
  };
}

export default async function WorkPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (!isStudySlug(slug)) {
    notFound();
  }

  return <CaseStudy study={studies[slug]} />;
}
