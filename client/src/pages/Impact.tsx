import { motion } from "framer-motion";
import AppearanceList, { type MediaAppearance } from "@/components/AppearanceList";

const researchImpact: MediaAppearance[] = [
  {
    title: "STARS – Research Encounters: \"Giving AI a Body\" as an interactive AI installation",
    outlet: "Dubai Future Week, Emirates Towers (Dubai, UAE)",
    date: "2026",
    description: "The article \"Giving AI a Body: Representations of Social Robots in Latin American Media\" was selected as one of 30 works for the international STARS – Research Encounters exhibition. The research was turned into an interactive AI-powered installation where visitors could explore the study and its findings by talking with a conversational AI agent.",
  },
  {
    title: "Report launch and workshop: Generative AI in Southeast Asian Newsrooms",
    outlet: "Untag Surabaya (Indonesia)",
    date: "2026",
    description: "Launched the report through a workshop on the responsible use of AI in journalism, bringing together Indonesian journalists to discuss newsroom adoption, professional practices, risks, and governance of generative AI.",
    url: "https://doi.org/10.26190/unsworks/32841",
  },
];

export default function Impact() {
  return (
    <div className="space-y-8">
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
      >
        <h1 className="text-4xl font-bold text-[#4F46E5] mb-4">Research Impact</h1>
        <p className="text-gray-600 mb-8">How the research reaches audiences beyond academia: exhibitions, report launches, and work with journalists and the public.</p>
        <AppearanceList items={researchImpact} linkLabel="View Report" />
      </motion.div>
    </div>
  );
}
