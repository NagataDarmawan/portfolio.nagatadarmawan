import { Suspense } from "react";
import { projectsData } from "@/data/projects";
import ProjectDetailClient from "@/components/projects/ProjectDetailClient";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return projectsData.map((project) => ({
    slug: project.id,
  }));
}

async function ProjectDetailContent({ params }: PageProps) {
  const { slug } = await params;

  return <ProjectDetailClient slug={slug} />;
}

export default function ProjectDetailPage({ params }: PageProps) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-cream" />}>
      <ProjectDetailContent params={params} />
    </Suspense>
  );
}