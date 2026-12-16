import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink } from "lucide-react";

type Project = {
  title: string;
  role: string;
  years: string;
  description: string;
  link: string;
  linkLabel: string;
  image?: string;
  // "contain" shows logos whole on a white background instead of cropping them.
  imageFit?: "cover" | "contain";
};

const projects: Project[] = [
  {
    title: "MAP – Manipulation of the Past: Far-Right Ideologies and the Weaponization of History",
    role: "Co-PI • Volkswagen Foundation",
    years: "2026–2030",
    description:
      "How far-right actors use the histories of National Socialism, Italian Fascism, and the Franco regime in digital communication, and how platforms such as TikTok and YouTube amplify these narratives in Germany, Italy, and Spain. Led by Prof. Thorsten Quandt (University of Münster), with co-PIs Prof. Walter Quattrociocchi and Dr. Mathias Felipe de Lima Santos. The project will also develop a toolkit for teachers.",
    link: "https://www.uni-muenster.de/OCL/project-map/",
    linkLabel: "Visit Project",
    image: "./project-images/map-volkswagen.jpg",
    imageFit: "contain",
  },
  {
    title: "Lawfare against Journalism",
    role: "Co-PI • Knight Foundation / University of Kansas",
    years: "2026–2027",
    description:
      "How legal and judicial mechanisms are increasingly used to constrain, intimidate, and silence journalism. Moving beyond a narrow focus on SLAPPs, the project treats these practices as lawfare: the weaponization of legal and administrative systems against journalism as a democratic institution. A global database is coming soon.",
    link: "https://lawfare-journalism.com/",
    linkLabel: "Visit Website",
    image: "./project-images/lawfare-journalism.png",
    imageFit: "contain",
  },
  {
    title: "Visual AI Guidelines in the Media Ecosystem around the World",
    role: "Lead PI • University of Fribourg (IDCMI), UNSW & Unifesp",
    years: "2025–",
    description:
      "An interactive map and open dataset of how media organizations, media governance bodies, and image stock companies around the world write guidelines for the use of AI, with a focus on AI-generated and AI-assisted visual content.",
    link: "https://github.com/IDCMI/visual-AI-guidelines",
    linkLabel: "View on GitHub",
    image: "./project-images/visual-ai-guidelines.jpg",
  },
];

function ProjectCover({ project }: { project: Project }) {
  const [failed, setFailed] = useState(false);
  if (project.image && !failed) {
    const contain = project.imageFit === "contain";
    return (
      <div className={contain ? "w-full h-48 bg-white border-b border-gray-100 p-4" : "w-full h-48"}>
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          onError={() => setFailed(true)}
          className={contain ? "w-full h-full object-contain" : "w-full h-full object-cover"}
        />
      </div>
    );
  }
  return (
    <div className="w-full h-48 flex items-center justify-center bg-gradient-to-br from-[#4F46E5] to-[#7C3AED] p-6">
      <span className="text-white text-2xl font-bold text-center">{project.title}</span>
    </div>
  );
}

export default function Projects() {
  return (
    <div className="space-y-8">
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
      >
        <h1 className="text-4xl font-bold text-[#4F46E5] mb-4">Research Projects</h1>
        <p className="text-gray-600 mb-8">Funded research projects and open research tools on journalism, technology, and democracy.</p>

        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="overflow-hidden hover:shadow-lg transition-shadow h-full">
                <ProjectCover project={project} />
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
                  <p className="text-sm text-gray-500 mb-2">{project.role} • {project.years}</p>
                  <p className="text-gray-600 mb-4">{project.description}</p>
                  <Button
                    variant="link"
                    className="p-0 h-auto text-primary hover:text-primary/90 flex items-center gap-2"
                    asChild
                  >
                    <a href={project.link} target="_blank" rel="noopener noreferrer">
                      {project.linkLabel}
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
