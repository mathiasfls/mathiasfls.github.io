import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Trophy, Coins } from "lucide-react";

const awards = [
  // 2027
  {
    title: "NSW-RRTN Strategic Fund (Co-PI)",
    organization: "NSW-RRTN Strategic Fund",
    year: 2027,
    description: "Can the \"RNAissance\" survive the (dis)information war? Transnational threats, emerging challenges, communicative solutions.",
    amount: "AUD 100,000",
  },
  // 2026
  {
    title: "MAP – Manipulating the Past (Co-PI)",
    organization: "Volkswagen Foundation",
    year: 2026,
    description: "Far-right ideologies and the instrumentalization of history: how far-right actors use the histories of National Socialism, Italian Fascism, and the Franco regime in digital communication, and how platforms such as TikTok and YouTube amplify these narratives. Led by Prof. Thorsten Quandt (Online Communication Lab), with co-PIs Prof. Walter Quattrociocchi and Dr. Mathias Felipe de Lima Santos (2026–2030).",
    amount: "€1.3M",
  },
  {
    title: "NSW-RRTN Strategic Fund & Macquarie BioInnovation Initiative RNA Research Seed Funding (Co-PI)",
    organization: "NSW-RRTN / Macquarie University",
    year: 2026,
    description: "Can the \"RNAissance\" survive the (dis)information war? Transnational threats, emerging challenges, communicative solutions.",
    amount: "AUD 150,000",
  },
  {
    title: "Silencing the Press: Lawfare as a Tool Against Journalism (Co-PI)",
    organization: "Knight Foundation / University of Kansas",
    year: 2026,
    description: "Building an international database on legal intimidation and press freedom.",
    amount: "€20,000",
  },
  {
    title: "Australian Media Landscape Monitor (Co-PI)",
    organization: "Susan McKinnon Foundation",
    year: 2026,
    description: "Continued development of the Australian Media Landscape Monitor (AMLM).",
    amount: "AUD 30,000",
  },
  {
    title: "Losing Data, Weaponising Law: Mapping the New Infrastructure of Press Repression (Lead PI)",
    organization: "UNSW Faculty Seed Funding",
    year: 2026,
    description: "Faculty seed funding for research on press repression.",
    amount: "AUD 7,500",
  },
  {
    title: "From Evidence to Action: Responsible AI, Trusted Journalism (Lead PI)",
    organization: "UNSW ADA Impact Grant",
    year: 2026,
    description: "Event in Indonesia to promote the results of a Generative AI project in Southeast Asia.",
    amount: "AUD 6,805",
  },
  {
    title: "Let's Unpack That: Young Adults' Interpretation of AI Chatbot Communication for Mental Health Support (Lead PI)",
    organization: "UNSW School Seed Funding",
    year: 2026,
    description: "School seed funding for research on AI chatbots and mental health communication.",
    amount: "AUD 6,000",
  },
  {
    title: "Public Data Purges: Exploring Impacts for Evidence-based Journalism in a Polarized World (Lead PI)",
    organization: "JERAA Research Grant",
    year: 2026,
    description: "Co-led with Dr. Silvia Montaña-Niño. A comparative analysis of the disappearance of government data in the United States, Argentina, Colombia, Brazil, and Indonesia, mapping data initiatives and civic resistance strategies developed by journalists.",
    amount: "AUD 6,000",
  },
  // 2025
  {
    title: "World's Top 2% Scientists – Communication & Media Studies",
    organization: "Stanford University & Elsevier",
    year: 2025,
    description: "Listed among the world's top 2% most-cited scientists in Communication & Media Studies.",
    isAward: true,
  },
  {
    title: "1st Globally in Scholarly Output and Citation Impact in AI, Big Data, and Journalism",
    organization: "SciVal",
    year: 2025,
    description: "Ranked first worldwide in scholarly output and citation impact in AI, Big Data, and Journalism (2020–2025).",
    isAward: true,
  },
  {
    title: "Beatriz Galindo Distinguished Researcher Fellowship (Lead PI)",
    organization: "Government of Spain",
    year: 2025,
    description: "Fellowship to attract research talent pursuing careers outside Spain to Spanish universities.",
    amount: "€200,000",
  },
  {
    title: "Data Horizon Seed Fund (Lead PI)",
    organization: "Data Horizon",
    year: 2025,
    description: "Deployment of the Australian Media Landscape Monitor (AMLM), an interactive tool that integrates media, demographic, political, and economic data to track ownership trends, news deserts, and community impacts in Australia.",
    amount: "AUD 10,000",
  },
  {
    title: "Faculty Early and Mid-Career Researcher (EMCR) Fellowship (Lead PI)",
    organization: "Macquarie University",
    year: 2025,
    description: "Funding to partially buy out teaching duties for up to one semester.",
    amount: "AUD 6,000",
  },
  {
    title: "Digital Good Research Fund (Co-PI)",
    organization: "ESRC Digital Good Network",
    year: 2025,
    description: "Investigation of Global North philanthropies and Big Tech companies' influence on civil society and tech activism in the Global Majority.",
    amount: "£30,000",
  },
  {
    title: "International Networks Research Grant (Co-PI)",
    organization: "CNPq",
    year: 2025,
    description: "Research on manipulation of digital spaces, focusing on bot behavior and coordinated efforts in YouTube comments.",
    amount: "BRL 397,960",
  },
  {
    title: "Max Gressly and Florian Fleck Fund (Lead PI)",
    organization: "University of Fribourg",
    year: 2025,
    description: "Research project on the use of generative visual AI in news production, examining impact on representation in Latin America and Europe.",
    amount: "CHF 5,000",
  },
  {
    title: "Groningen Strategic Partner Travel Grant (Lead PI)",
    organization: "Macquarie University / University of Groningen",
    year: 2025,
    description: "Travel grant for research collaboration with partners at the University of Groningen.",
    amount: "AUD 5,000",
  },
  // 2024
  {
    title: "One of the \"Great Eight\" Young Rising Stars of Australian Research",
    organization: "The Australian",
    year: 2024,
    description: "Named among eight young rising stars of Australian research.",
    isAward: true,
  },
  {
    title: "Leading Early- to Mid-Career Researcher in Cultural and Communication Studies",
    organization: "Australian Academy of the Humanities",
    year: 2024,
    description: "Recognized among the humanities EMCRs shaping the future.",
    isAward: true,
  },
  {
    title: "Faculty Research Travel Scheme (FRTS)",
    organization: "Macquarie University",
    year: 2024,
    description: "Research travel funding support.",
    amount: "AUD 4,200",
  },
  {
    title: "Bob Franklin Journal Article Award Finalist",
    organization: "Taylor & Francis - Journalist Practice",
    year: 2024,
    description: "Top 3 Best Papers published at Journalism Practice in 2024",
    isAward: true,
  },
  {
    title: "Amazon Underworld Project Awards",
    organization: "WAN-IFRA, Gabo Award, ONA, Vladimir Herzog, and Brazilian Data Journalism Awards",
    year: 2024,
    description: "Multiple prestigious awards for the Amazon Underworld project.",
    isAward: true,
  },
  {
    title: "News Tech BM Research Grant (Lead PI)",
    organization: "INSPER",
    year: 2024,
    description: "Research on sustainable business models for media organizations in emerging technologies landscape.",
    amount: "BRL 60,000",
  },
  // 2023
  {
    title: "Asia Pacific Research Network (Lead PI)",
    organization: "Network Members",
    year: 2023,
    amount: "€20,000",
    description: "Research network focusing on platform power and AI deployment in the Asia Pacific region.",
  },
  // 2022
  {
    title: "AI4Media Project",
    organization: "European Union's Horizon 2020",
    year: 2022,
    description: "Centre of Excellence for AI advances in media sector, focusing on ethical and trustworthy AI deployment.",
    amount: "€11,999,722",
  },
  {
    title: "RPA Human(e) AI Research",
    organization: "University of Amsterdam",
    year: 2022,
    description: "Research on societal consequences of AI and automated decision-making in various sectors including news aggregation.",
  },
  {
    title: "ICFJ LEAP program",
    organization: "International Center for Journalists",
    year: 2022,
    amount: "USD 50,000",
    description: "Innovative Solution for Media Trust: Prototype of Boto, a AI-driven WhatsApp Chatbot",
  },
  {
    title: "ECO AWARD",
    organization: "AMCHAM",
    year: 2021,
    description: "Recognition for the PlenaMata project",
    isAward: true,
  },
  // 2021
  {
    title: "Best Student Paper",
    organization: "Association for Education in Journalism and Mass Communication (AEJMC)",
    year: 2021,
    description: "3rd Place for Best Student Paper",
    isAward: true,
  },
  {
    title: "Al Jazeera Fellowship",
    organization: "Al Jazeera Media Institute",
    year: 2021,
    amount: "USD 2,000",
    description: "Fellowship program to encourage research in media and journalism fields",
  },
  // 2019
  {
    title: "JOLT (Harnessing Data and Technology for Journalism)",
    organization: "European Commission",
    year: 2019,
    amount: "€3,912,451",
    description: "Marie-Skłodowska-Curie European Training Network investigating how to harness digital and data technology for journalism.",
  },
  // 2018
  {
    title: "Al Jazeera Fellowship",
    organization: "Al Jazeera Media Institute",
    year: 2018,
    description: "Fellowship awarded by the Al Jazeera Media Institute.",
    isAward: true,
  },
  // 2016
  {
    title: "Marie Skłodowska-Curie Fellowship",
    organization: "European Commission",
    year: 2016,
    description: "Marie Skłodowska-Curie Fellowship",
    isAward: true,
  },
  {
    title: "Erasmus+ DCLEAD Scholarship",
    organization: "European Union",
    year: 2016,
    description: "Scholarship for Digital Communication Leadership program",
    isAward: true,
  },
  // 2011
  {
    title: "Erasmus Mundus EMUNDUS15 Scholarship",
    organization: "European Union",
    year: 2011,
    description: "International academic mobility scholarship",
    isAward: true,
  },
].sort((a, b) => b.year - a.year); // Sort by year in descending order

export default function Awards() {
  return (
    <div className="max-w-5xl mx-auto">
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
      >
        <h1 className="text-4xl font-bold text-[#4F46E5] mb-4">Awards & Grants</h1>
        <p className="text-gray-600 mb-8">Recognition and research funding supporting work in journalism, technology, and society.</p>

        <div className="space-y-6">
          {awards.map((item, index) => (
            <motion.div
              key={`${item.year}-${item.title}`}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="p-6 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-2 flex-1">
                    <div className="flex items-center gap-2">
                      <h3 className="text-xl font-semibold">{item.title}</h3>
                    </div>
                    <p className="text-gray-500">{item.organization} • {item.year}</p>
                    <p className="text-gray-600">{item.description}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    {item.isAward ? (
                      <Trophy className="h-6 w-6 text-yellow-500" />
                    ) : item.amount ? (
                      <div className="flex items-center gap-2 text-[#4F46E5]">
                        <Coins className="h-5 w-5" />
                        <span className="font-medium">{item.amount}</span>
                      </div>
                    ) : null}
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}