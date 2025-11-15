import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getProjectBySlug,
  getAdjacentSlugs,
  getRecommendations,
} from "@/lib/server";
import { CaseStudy } from "@/components/site/CaseStudy";
import { PrevNextNav } from "@/components/site/PrevNextNav";
import { Recommendations } from "@/components/site/Recommendations";

export default async function ProjectDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const { project, index } = getProjectBySlug(slug);
  if (!project || index === -1) return notFound();

  const { prevSlug, nextSlug } = getAdjacentSlugs(index);
  const recs = getRecommendations(index, 3);

  return (
    <section>
      <div className="mx-auto max-w-5xl px-4 py-10">
        <Link href="/projects" className="text-sm underline">
          ← All projects
        </Link>

        <div className="relative">
          <CaseStudy
            title={project.title}
            note={project.note}
            problem={project.problem}
            approach={project.description}
            result={project.result}
            videoUrl={project.videoUrl}
            images={project.images}
            rightSlot={
              <div className="mt-4 flex gap-2">
                <Link href="/projects" className="underline text-sm">
                  ← Back
                </Link>
                <Link href="/#contact" className="underline text-sm">
                  Contact
                </Link>
              </div>
            }
          />
          <PrevNextNav prevSlug={prevSlug} nextSlug={nextSlug} />
        </div>

        <Recommendations items={recs} />
      </div>
    </section>
  );
}
