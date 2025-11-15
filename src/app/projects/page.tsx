import Link from "next/link";
import { projects } from "@/lib/projects";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  Button,
} from "@/components/ui";

export default function ProjectsIndex() {
  return (
    <section className="min-h-[70vh]">
      <div className="mx-auto max-w-7xl px-4 py-12">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold">All projects</h1>
          <Link href="/" className="text-sm underline">
            ← Back
          </Link>
        </div>
        <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((p) => (
            <Card key={p.slug} className="bg-transparent border-black/10">
              <CardHeader>
                <CardTitle>{p.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="aspect-video rounded-xl bg-black/5 border border-black/10" />
                <p className="mt-2 text-sm text-black/60">{p.note}</p>
                <div className="mt-3 space-y-1 text-sm">
                  <p>
                    <span className="font-semibold">Problem:</span> {p.problem}
                  </p>
                  <p>
                    <span className="font-semibold">Result:</span> {p.result}
                  </p>
                </div>
                <div className="mt-4">
                  <Button variant="outline" size="sm" asChild>
                    <Link href={`/projects/${p.slug}`}>View case study</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
