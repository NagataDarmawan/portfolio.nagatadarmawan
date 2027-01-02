import Footer from "@/components/layout/Footer";
import Button from "@/components/ui/Button";

interface ProjectNotFoundProps {
  title: string;
  description: string;
  backToProjectsLabel: string;
}

export default function ProjectNotFound({
  title,
  description,
  backToProjectsLabel,
}: ProjectNotFoundProps) {
  return (
    <>
      <main className="flex min-h-screen w-full flex-col items-center justify-center bg-cream px-5 text-center text-ink">
        <p className="font-mono text-6xl font-extrabold text-accent">404</p>
        <h1 className="mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl">
          {title}
        </h1>
        <p className="mt-2 max-w-md text-sm text-ink-muted sm:text-base">
          {description}
        </p>
        <div className="mt-8">
          <Button
            href="/projects"
            variant="primary"
            className="!font-mono !text-xs !font-bold uppercase tracking-wider"
          >
            ← {backToProjectsLabel}
          </Button>
        </div>
      </main>
      <Footer />
    </>
  );
}