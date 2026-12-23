import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink } from "lucide-react";

const articles: { title: string; publication: string; date: string; description: string; link: string; image?: string }[] = [
  {
    title: "Robôs sociais estão saindo dos laboratórios e entrando no nosso imaginário",
    publication: "The Conversation Brasil",
    date: "2026",
    description: "How social robots are moving out of the lab and into the media imaginary (Portuguese edition).",
    link: "https://theconversation.com/robos-sociais-estao-saindo-dos-laboratorios-e-entrando-no-nosso-imaginario-297600",
    image: "https://images.theconversation.com/files/774321/original/file-20261009-50-6fzfz.jpg?ixlib=rb-4.1.1&rect=0%2C14%2C1201%2C600&q=45&auto=format&w=1356&h=668&fit=crop",
  },
  {
    title: "Los robots sociales están abandonando los laboratorios y entrando en nuestro imaginario",
    publication: "TELOS/The Conversation España",
    date: "2026",
    description: "How social robots are moving out of the lab and into the media imaginary.",
    link: "https://telos.fundaciontelefonica.com/los-robots-sociales-estan-abandonando-los-laboratorios-y-entrando-en-nuestro-imaginario/",
    image: "https://telos.fundaciontelefonica.com/wp-content/uploads/2026/10/fotografia-telos-los-robots-sociales-estan-abandonando-los-laboratorios-y-entrando-en-nuestro-imaginario.jpg",
  },
  {
    title: "A Amazônia está sob ameaça de desaparecer. Mas quem vive nela ainda não sabe por quê",
    publication: "The Conversation Brasil",
    date: "2026",
    description: "Why the people living in the Amazon are still missing information about the threats facing the forest.",
    link: "https://theconversation.com/a-amazonia-esta-sob-ameaca-de-desaparecer-mas-quem-vive-nela-ainda-nao-sabe-por-que-283859",
    image: "https://images.theconversation.com/files/738280/original/file-20260527-57-t7utoy.jpg?ixlib=rb-4.1.1&rect=0%2C321%2C4272%2C2136&q=45&auto=format&w=1356&h=668&fit=crop",
  },
  {
    title: "Governments are hiding data, threatening democracy. Here's how it affects you",
    publication: "360info",
    date: "2025",
    description: "How the disappearance of public government data undermines evidence-based journalism and democracy.",
    link: "https://360info.org/governments-are-hiding-data-threatening-democracy-heres-how-it-affects-you/",
    image: "https://360info.org/wp-content/uploads/2025/12/48842692306_cc8f8f3696_k.jpg",
  },
  {
    title: "Amazon Underworld",
    publication: "Amazon Underworld",
    date: "2025",
    description: "Cross-border investigation into the armed groups and criminal networks operating in the Amazon.",
    link: "https://amazonunderworld.org/",
    image: "https://amazonunderworld.org/wp-content/uploads/2025/12/og-image-1.png"
  },
  {
    title: "Big tech is painting itself as journalism's savior. We should tread carefully",
    publication: "NiemanLab",
    date: "September 2024",
    description: "How big tech's 'philanthrocapitalism' could be reshaping the news industry.",
    link: "https://www.niemanlab.org/2024/09/big-tech-is-painting-itself-as-journalisms-savior-we-should-tread-carefully/",
    image: "https://www.niemanlab.org/images/google-adobe-stock-1536x864.jpg"
  },
  {
    title: "'Filantrocapitalismo': Dinheiro das big techs está remodelando o jornalismo mundial. Mas a que custo?",
    publication: "The Conversation Brazil",
    date: "September 2024",
    description: "An analysis of how big tech's funding is reshaping global journalism.",
    link: "https://theconversation.com/filantrocapitalismo-dinheiro-das-big-techs-esta-remodelando-o-jornalismo-mundial-mas-a-que-custo-238124",
    image: "https://images.theconversation.com/files/618324/original/file-20240909-18-x1asoq.png?ixlib=rb-4.1.0&rect=2%2C2%2C1703%2C954&q=45&auto=format&w=926&fit=clip"
  },
  {
    title: "Amazon Underworld: Origin",
    publication: "InfoAmazonia, La Liga Contra el Silencio, Armando.info",
    date: "August 2023",
    description: "An investigation into the environmental and social impacts of armed groups in the Amazon.",
    link: "https://amazonunderworld.org/origin",
    image: "https://amazonunderworld.org/origin/assets/img/share.jpg",
  },
  {
    title: "Deforestation in the Amazon: past, present and future",
    publication: "InfoAmazonia",
    date: "March 2023",
    description: "A data-driven look at the history and outlook of deforestation in the Amazon.",
    link: "https://infoamazonia.org/en/2023/03/21/deforestation-in-the-amazon-past-present-and-future/",
  },
  {
    title: "Inteligencia artificial para mapear parques solares en Argentina",
    publication: "La Nación",
    date: "2020",
    description: "Using artificial intelligence and satellite imagery to map solar parks in Argentina.",
    link: "https://www.lanacion.com.ar/tecnologia/inteligencia-artificial-mapear-parques-solares-argentina-nid2370879/",
    image: "https://www.lanacion.com.ar/resizer/v2/parque-solar-D5JBB4YWKBFGXF7ATIZRPX7SGM.png?auth=68a0532dbabca48fc9196e3b5485e1ed99180f7b1b9c2b3a3ed892fa9fe15e0c&width=1200&height=800&quality=70&smart=true",
  },
  {
    title: "Energía. ¿Hacia dónde va el mundo en materia de renovables?",
    publication: "La Nación",
    date: "2020",
    description: "Where is the world headed in terms of renewable energy?",
    link: "https://www.lanacion.com.ar/economia/hacia-donde-va-mundo-materia-renovables-nid2365039/",
    image: "https://www.lanacion.com.ar/resizer/v2/parque-solar-las-lomitas-en-san-NCH5HPQFBZHCPMU3JAPXDTS5RA.jpg?auth=b9a4dec2b9fa015b37be64ea338ed0d12a29909647bb77265e515fe0e398d019&width=1200&quality=85&smart=true&height=675",
  },
  {
    title: "How La Nación's Data Team Produces Award-Winning Stories",
    publication: "GIJN",
    date: "August 2018",
    description: "Inside the workflow of one of Latin America's leading data journalism teams.",
    link: "https://gijn.org/2018/08/31/how-la-nacions-data-team-produces-award-winning-stories/",
  },
  {
    title: "Brasil é o líder de produção de lixo eletrônico na América Latina",
    publication: "TechTudo",
    date: "September 2018",
    description: "Brazil leads e-waste production in Latin America.",
    link: "https://www.techtudo.com.br/noticias/2018/09/brasil-e-o-lider-de-producao-de-lixo-eletronico-na-america-latina.ghtml",
    image: "https://s2-techtudo.glbimg.com/t2zQYfHq6MG46PySPUW--Oq94qs=/1200x/smart/filters:cover():strip_icc()/i.s3.glbimg.com/v1/AUTH_08fbf48bc0524877943fe86e43087e7a/internal_photos/bs/2018/o/g/iWXEAlQdAuDB1aqZrSGw/djrycwyx0aerrd8.jpg",
  },
];

function ArticleCover({ image, title, publication }: { image?: string; title: string; publication: string }) {
  const [failed, setFailed] = useState(false);
  if (image && !failed) {
    return (
      <img
        src={image}
        alt={title}
        loading="lazy"
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className="w-full h-48 object-cover"
      />
    );
  }
  return (
    <div className="w-full h-48 flex items-center justify-center bg-gradient-to-br from-[#4F46E5] to-[#7C3AED] p-6">
      <span className="text-white text-2xl font-bold text-center">{publication}</span>
    </div>
  );
}

export default function Journalism() {
  return (
    <div className="space-y-8">
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
      >
        <h1 className="text-4xl font-bold text-[#4F46E5] mb-4">Journalism Portfolio</h1>
        <p className="text-gray-600 mb-8">Featured articles and investigations from my work as a journalist.</p>

        <div className="grid gap-6 md:grid-cols-2">
          {articles.map((article, index) => (
            <motion.div
              key={article.title}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="overflow-hidden hover:shadow-lg transition-shadow">
                <ArticleCover image={article.image} title={article.title} publication={article.publication} />
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-2">{article.title}</h3>
                  <p className="text-sm text-gray-500 mb-2">{article.publication} • {article.date}</p>
                  <p className="text-gray-600 mb-4">{article.description}</p>
                  <Button 
                    variant="link" 
                    className="p-0 h-auto text-primary hover:text-primary/90 flex items-center gap-2"
                    asChild
                  >
                    <a href={article.link} target="_blank" rel="noopener noreferrer">
                      View Publication
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <p className="text-gray-600 mt-8">
          More stories are available on{" "}
          <a
            href="https://muckrack.com/mathias-felipe"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:underline"
          >
            Muck Rack
          </a>
          .
        </p>
      </motion.div>
    </div>
  );
}