import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectCaseStudy } from "@/components/projects/ProjectCaseStudy";
import {
  getAdjacentPublishedProjects,
  getProjectBySlug,
  getPublishedProjects,
  isCaseStudyAccessible,
} from "@/config/projects";

export function generateStaticParams() {
  return getPublishedProjects().map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!isCaseStudyAccessible(project)) {
    return {
      title: "Project Not Found — Devansh Maheshwari",
    };
  }

  return {
    title: `${project.title} — Case Study | Devansh Maheshwari`,
    description: project.shortDescription,
  };
}

async function CaseStudyContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!isCaseStudyAccessible(project)) {
    notFound();
  }

  const { previous, next } = getAdjacentPublishedProjects(project.slug);

  return (
    <ProjectCaseStudy
      project={project}
      previousProject={previous}
      nextProject={next}
    />
  );
}

export default function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<div className="min-h-dvh w-full" />}>
      <CaseStudyContent params={params} />
    </Suspense>
  );
}
