import type { Metadata } from "next";
import { getCollection } from "@/lib/cms";
import type { Project, ThematicArea } from "@/lib/types";
import PageHeader from "@/components/PageHeader";
import ProjectExplorer from "@/components/ProjectExplorer";
import { Container } from "@/components/ui";

export const metadata: Metadata = {
  title: "Projects",
  description: "Search every project funded by the International Science and Technology Center.",
};

export default async function ProjectsPage() {
  const [projects, areas] = await Promise.all([
    getCollection<Project>("projects"),
    getCollection<ThematicArea>("thematic-areas"),
  ]);

  return (
    <>
      <PageHeader
        crumbs={[{ label: "Home", href: "/" }, { label: "Our work", href: "/work/programmes" }, { label: "Projects" }]}
        eyebrow="Our work"
        title="Projects"
        lead="Every project ISTC funds, with its budget, partners, countries and current status. Filter by thematic area, country or status."
      />
      <Container className="py-10 sm:py-14">
        <ProjectExplorer projects={projects} areas={areas} basePath="/work/projects" />
      </Container>
    </>
  );
}
