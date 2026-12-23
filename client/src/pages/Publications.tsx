import { motion } from "framer-motion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import PublicationCard from "@/components/PublicationCard";

const journalArticles = [
  {
    title: "The platform is the campaign: Meta's infrastructure as a disinformation tool in the Brazilian elections",
    authors: "de-Lima-Santos, M.F.",
    journal: "Political Communication Report, 34",
    year: 2026,
    doi: "https://nbn-resolving.org/urn:nbn:de:0168-ssoar-114451-2",
  },
  {
    title: "Global aid for media and democracy projects in the Global South: A systematic literature review",
    authors: "de-Lima-Santos, M.F., Lelo, T., Ong, J. C., & Ansarah, V.",
    journal: "International Communication Gazette",
    year: 2026,
    doi: "https://doi.org/10.1177/17480485261509444",
    scopusRank: "Q1",
  },
  {
    title: "Beyond technological lag: Re-centering marginalized media markets in global AI journalism",
    authors: "de-Lima-Santos, M.F., & Mutsvairo, B.",
    journal: "Media and Communication",
    year: 2026,
    doi: "https://doi.org/10.17645/mac.13482",
    scopusRank: "Q1",
  },
  {
    title: "Imágenes algorítmicas y urgencias informativas",
    authors: "Limón-Serrano, N., Martín-Núñez, M., & de-Lima-Santos, M.F.",
    journal: "Estudios sobre el Mensaje Periodístico",
    year: 2026,
    doi: "https://doi.org/10.5209/esmp.112284",
    scopusRank: "Q1",
  },
  {
    title: "Fact-checking and Investigative Journalism's Artificial Intelligence Revolution",
    authors: "Rivas-de-Roca, R., Mesquita, L., Munoriyarwa, A., de-Lima-Santos, M.F., & Elega, A. A.",
    journal: "Journalism Practice",
    year: 2026,
    doi: "https://doi.org/10.1080/17512786.2026.2734505",
    scopusRank: "Q1",
  },
  {
    title: "AI and Media Transformation: Global Adoption, Emerging Trends, and Industry Impacts",
    authors: "de-Lima-Santos, M.F., & Elega, A. A.",
    journal: "Journalism and Media",
    year: 2026,
    doi: "https://doi.org/10.3390/journalmedia7030149",
    scopusRank: "Q1",
  },
  {
    title: "Giving AI a body: Representations of social robots in Latin American media",
    authors: "Ferrer, I., Balbuena, L., Miranda-Villanueva, O. M., & de-Lima-Santos, M.F.",
    journal: "Media and Communication",
    year: 2026,
    doi: "https://doi.org/10.17645/mac.12588",
    scopusRank: "Q1",
  },
  {
    title: "Visualizing the Amazon: Data-Driven Storytelling, Mapping and Audience for Environmental Journalism",
    authors: "Gonçalves, I., & de-Lima-Santos, M.F.",
    journal: "Environmental Communication",
    year: 2026,
    doi: "https://doi.org/10.1080/17524032.2026.2668593",
    scopusRank: "Q1",
    links: [
      { label: "Portuguese version", url: "https://doi.org/10.1080/17524032.2026.2730600" },
      { label: "Spanish version", url: "https://doi.org/10.1080/17524032.2026.2730628" },
    ],
  },
  {
    title: "On Controlled Change: Generative AI's Impact on Professional Authority in Journalism",
    authors: "Dodds, T., Ngai Yeung, W., Mellado, C., & de-Lima-Santos, M.F.",
    journal: "Journalism Studies",
    year: 2026,
    doi: "https://doi.org/10.1080/1461670X.2026.2616634",
    scopusRank: "Q1",
  },
  {
    title: "Sustainable journalism: Reflections from the Global South",
    authors: "Jamil, S., & de-Lima-Santos, M.F.",
    journal: "Journalism Practice",
    year: 2025,
    doi: "https://doi.org/10.1080/17512786.2025.2592112",
    scopusRank: "Q1",
  },
  {
    title: "Generative AI and the Future of News: Examining AI's Agency, Power, and Authority",
    authors: "Munoriyarwa, A., & de-Lima-Santos, M.F.",
    journal: "Journalism Practice",
    year: 2025,
    doi: "https://doi.org/10.1080/17512786.2025.2545448",
    scopusRank: "Q1",
  },
  {
    title: "Movilización, ecualización y retórica populista en Facebook",
    authors: "Fenoll, V., Peña-Vicuña, P., Sánchez-López-de-Mesa, A., Rodríguez-Sánchez, A., de-Lima-Santos, M.F., & Romero-Lizama, P.",
    journal: "Revista De Comunicación",
    year: 2025,
    doi: "https://doi.org/10.26441/RC24.2-2025-3937",
    scopusRank: "Q1",
    description: "Campañas presidenciales de Brasil, Colombia, Chile y Perú",
  },
  {
    title: "Coping with Risk: The Three Spheres of Safety in Latin American Investigative Journalism",
    authors: "Mesquita, L., de-Lima-Santos, M.F., & Gonçalves, I.",
    journal: "Journalism and Media",
    year: 2025,
    doi: "https://doi.org/10.3390/journalmedia6030121",
    scopusRank: "Q1",
  },
  {
    title: "From legacy to digital native media: How Indonesian journalists perceive these working structure differences",
    authors: "Muthmainnah, A. N., & de-Lima-Santos, M.F.",
    journal: "Jurnal Komunikasi",
    year: 2025,
    doi: "https://doi.org/10.20885/komunikasi.vol19.iss2.art5",
  },
  {
    title: "The Fact-Checking Initiatives in the EU: A Diverse Ecosystem Against Disinformation",
    authors: "García-Gordillo, M., Rivas-de-Roca, R., & de-Lima-Santos, M.F.",
    journal: "Media and Communication",
    year: 2025,
    doi: "https://doi.org/10.17645/mac.9421",
    scopusRank: "Q1",
  },
  {
    title: "Collaborative journalism and cross-border collaborations for newsafety",
    authors: "Mesquita, L., de-Lima-Santos, M.F., & Nicoletti, J.",
    journal: "Journalism",
    year: 2025,
    doi: "https://doi.org/10.1177/14648849241312830",
    scopusRank: "Q1",
    description: "Navigating security and solidarity mechanisms in cooperative practices in Latin American news media.",
  },
  {
    title: "Guiding the Way: A Comprehensive Examination of AI Guidelines in Global Media",
    authors: "de-Lima-Santos, M.F., Yeung, W. N., & Dodds, T.",
    journal: "AI & Society",
    year: 2025,
    doi: "https://doi.org/10.1007/s00146-024-01973-5",
    scopusRank: "Q1",
  },
  {
    title: "The Philanthrocapitalism of Google News Initiative in Africa, Latin America, and the Middle East",
    authors: "Munoriyarwa, A., de-Lima-Santos, M.F., Mesquita, L., & Elega, A. A.",
    journal: "International Journal of Cultural Studies",
    year: 2025,
    doi: "https://doi.org/10.1177/13678779241265734",
    scopusRank: "Q1",
  },
  {
    title: "Google News Initiative Innovation Challenge in Latin America",
    authors: "Mesquita, L. & de-Lima-Santos, M.F.",
    journal: "Journal of Media Business Studies",
    year: 2025,
    doi: "https://doi.org/10.1080/16522354.2024.2402630",
    scopusRank: "Q2",
    description: "Business Models Between Path Dependence and Power Relations",
  },
  {
    title: "Visual political communication on Instagram",
    authors: "de-Lima-Santos, M.F. Gonçalves, I., Quiles, M.G. et al.",
    journal: "EPJ Data Science",
    year: 2024,
    doi: "https://doi.org/10.1140/epjds/s13688-024-00502-0",
    scopusRank: "Q1",
    description: "A comparative study of Brazilian presidential elections.",
  },
  {
    title: "Bridging the AI Divide: Human and Responsible AI in News and Media Industries",
    authors: "de-Lima-Santos, M.F. & Jamil, S.",
    journal: "Emerging Media",
    year: 2024,
    doi: "https://doi.org/10.1177/27523543241291229",
  },
  {
    title: "Digital News Business Models in the Age of Industry 4.0",
    authors: "de-Lima-Santos, M.F., Mesquita, L., Melo Peixoto, J.G., & Camargo, I.",
    journal: "Digital Journalism",
    year: 2024,
    doi: "https://doi.org/10.1080/21670811.2022.2037444",
    scopusRank: "Q1",
    description: "Brazilian Digital News Players Find in Technology New Ways to Bring Revenue and Competitive Advantage",
  },
  {
    title: "Empowerment Through Sustainable Journalism Practices in Africa",
    authors: "Elega, A. A., Munoriyarwa, A., Mesquita, L., Gonçalves, I., & de-Lima-Santos, M.F.",
    journal: "Journalism Practice",
    year: 2024,
    doi: "https://doi.org/10.1080/17512786.2024.2399567",
    scopusRank: "Q1",
    description: "A Walkthrough of EcoNai+ and Ushahidi Digital Platforms",
  },
  {
    title: "Gendered disinformation: a pernicious threat to equality in the Asia Pacific",
    authors: "Veritasia, M. E., Muthmainnah, A.N., & de-Lima-Santos, M.F.",
    journal: "Media Asia",
    year: 2024,
    doi: "https://doi.org/10.1080/01296612.2024.2367859",
    scopusRank: "Q2",
  },
  {
    title: "Evolution of Brazilian Democracy",
    authors: "Gonçalves, I., de-Lima-Santos, M.F., Fenoll, V., & David, Y.",
    journal: "Politics and Governance",
    year: 2024,
    doi: "https://doi.org/10.17645/pag.8060",
    scopusRank: "Q1",
    description: "Unveiling Election Dynamics in Political Issues, Negativity, and Acclaim",
  },
  {
    title: "Mind the Gap: Facebook's Measures Against Information Disorder Do Not Go Far Enough",
    authors: "de-Lima-Santos, M.F. & Ceron, W.",
    journal: "Media, Culture & Society",
    year: 2024,
    doi: "https://doi.org/10.1177/01634437241237936",
    scopusRank: "Q1",
  },
  {
    title: "Geojournalism, Data Journalism and Crowdsourcing: The Case of Eco-Nai+ in Nigeria",
    authors: "Elega, A. A., de-Lima-Santos, M.F., & Mesquita, L.",
    journal: "Journalism",
    year: 2024,
    doi: "https://doi.org/10.1177/14648849231225324",
    scopusRank: "Q1",
  },
  {
    title: "The Entanglements between Data Journalism, Collaboration and Business Models",
    authors: "de-Lima-Santos, M.F.",
    journal: "Digital Journalism",
    year: 2024,
    doi: "https://doi.org/10.1080/21670811.2023.2247449",
    scopusRank: "Q1",
    description: "A Systematic Literature Review",
  },
  {
    title: "Google News Initiative's Influence on Technological Media Innovation in Africa and the Middle East",
    authors: "de-Lima-Santos, M.F., Munoriyarwa, A., Elega, A. A., & Papaevangelou, C.",
    journal: "Media and Communication",
    year: 2023,
    doi: "https://doi.org/10.17645/mac.v11i2.6400",
    scopusRank: "Q1",
  },
  {
    title: "Blurred Boundaries of Journalism to Guarantee Safety",
    authors: "Mesquita, L. & de-Lima-Santos, M.F.",
    journal: "Journalism Practice",
    year: 2023,
    doi: "https://doi.org/10.1080/1461670X.2023.2185078",
    scopusRank: "Q1",
    description: "Approaches of Resistance and Resilience for Investigative Journalism in Latin America",
  },
  {
    title: "Data Journalism in favela: Made by, for, and about Forgotten and Marginalized Communities",
    authors: "de-Lima-Santos, M.F., & Mesquita, L.",
    journal: "Journalism Practice",
    year: 2023,
    doi: "https://doi.org/10.1080/17512786.2021.1922301",
    scopusRank: "Q1",
    description: "Bob Franklin Journal Article Award Finalist",
  },
  {
    title: "Racism, Death, and Protests in Brazil",
    authors: "de-Lima-Santos, M.F. & Ceron, W.",
    journal: "Online Media and Global Communication",
    year: 2022,
    doi: "https://doi.org/10.1515/omgc-2022-0030",
    description: "Digital and traditional news coverage of Black Awareness Day after a racism crime on Twitter",
  },
  {
    title: "Instagrammable Data: Using Visuals to Showcase More Than Numbers on AJ Labs Instagram Page",
    authors: "de-Lima-Santos, M.F., & Kooli, A.",
    journal: "International Journal of Communication",
    year: 2022,
    doi: "https://doi.org/1932–8036/20220005",
    scopusRank: "Q1",
  },
  {
    title: "Setting an Agenda to Tackle Environmental Issues with Data and Collaboration",
    authors: "de-Lima-Santos, M.F.",
    journal: "Journalism Practice",
    year: 2022,
    doi: "https://doi.org/10.1080/17512786.2022.2031256",
    scopusRank: "Q1",
  },
  {
    title: "ProPublica's Data Journalism",
    authors: "de-Lima-Santos, M.F.",
    journal: "Media and Communication",
    year: 2022,
    doi: "https://doi.org/10.17645/mac.v10i1.4433",
    scopusRank: "Q1",
    description: "How Multidisciplinary Teams and Hybrid Profiles Create Impactful Data Stories",
  },
  {
    title: "Artificial Intelligence in News Media: Current Perceptions and Future Outlook",
    authors: "de-Lima-Santos, M.F., & Ceron, W.",
    journal: "Journalism and Media",
    year: 2022,
    doi: "https://doi.org/10.3390/journalmedia3010002",
    scopusRank: "Q1",
    badges: ["Most viewed and most cited article in the journal"],
  },
  {
    title: "Out-of-the-box versus in-house tools: how are they affecting data journalism in Australia?",
    authors: "de-Lima-Santos, M.F., Schapals, A. K., & Bruns, A.",
    journal: "Media International Australia",
    year: 2021,
    doi: "https://doi.org/10.1177/1329878X20961569",
    scopusRank: "Q1",
  },
  {
    title: "Collaborative Journalism from a Latin American Perspective: An Empirical Analysis",
    authors: "Mesquita, L., & de-Lima-Santos, M.F.",
    journal: "Journalism and Media",
    year: 2021,
    doi: "https://doi.org/10.3390/journalmedia2040033",
  },
  {
    title: "From Data Journalism to Artificial Intelligence",
    authors: "de-Lima-Santos, M.F., & Salaverría, R.",
    journal: "Palabra Clave",
    year: 2021,
    doi: "https://doi.org/10.5294/pacla.2021.24.3.7",
    scopusRank: "Q2",
    description: "Challenges Faced by La Nación in Implementing Computer Vision in News Reporting",
  },
  {
    title: "Data Journalism Beyond Technological Determinism",
    authors: "de-Lima-Santos, M.F., & Mesquita, L.",
    journal: "Journalism Studies",
    year: 2021,
    doi: "https://doi.org/10.1080/1461670X.2021.1944279",
    scopusRank: "Q1",
  },
  {
    title: "Experimenting With User-Generated Content in Journalistic Practices",
    authors: "Gruszynski Sanseverino, G., & de-Lima-Santos, M.F.",
    journal: "Brazilian Journalism Research",
    year: 2021,
    doi: "https://doi.org/10.25200/BJR.v17n2.2021.1369",
    scopusRank: "Q3",
    description: "Adopting a User-Centric Storytelling Approach during the Covid-19 Pandemic Coverage in Latin America",
  },
  {
    title: "COVID-19 fake news diffusion across Latin America",
    authors: "Ceron, W., Sanseverino, G. G., de-Lima-Santos, M.F., & Quiles, M. G.",
    journal: "Social Network Analysis and Mining",
    year: 2021,
    doi: "https://doi.org/10.1007/s13278-021-00753-z",
    scopusRank: "Q1",
  },
  {
    title: "Fake news agenda in the era of COVID-19: Identifying trends through fact-checking content",
    authors: "Ceron, W., de-Lima-Santos, M.F., & Quiles, M. G.",
    journal: "Online Social Networks and Media",
    year: 2021,
    doi: "https://doi.org/10.1016/j.osnem.2020.100116",
    scopusRank: "Q1",
  },
  {
    title: "Como as plataformas digitais provocaram uma ruptura no modelo de jornalismo consolidado no século XX",
    authors: "da Silva, G. C., de-Lima-Santos, M.F., Sanseverino, G. G., & Mesquita, L.",
    journal: "Revista Eptic",
    year: 2020,
    doi: "https://hal-univ-tlse3.archives-ouvertes.fr/hal-02547608",
    scopusRank: "Q4",
  },
];

const books = [
  {
    title: "Global South News Media in the Age of AI (TBC)",
    authors: "Munoriyarwa, A., & de-Lima-Santos, M.F.",
    journal: "Taylor & Francis",
    year: 2027,
    description: "Book under contract",
  },
  {
    title: "Fact-Checking in the Global South – Volume 2",
    authors: "Kooli, A., & de-Lima-Santos, M.F. (Eds.)",
    journal: "Palgrave Macmillan",
    year: 2027,
    description: "Book under contract",
  },
  {
    title: "Sustainable Journalism: Reflections from the Global South",
    authors: "Jamil, S., & de-Lima-Santos, M.F. (Eds.)",
    journal: "Taylor & Francis",
    year: 2026,
    doi: "https://doi.org/10.4324/9781042042968",
  },
  {
    title: "Fact-Checking in the Global South – Volume 1",
    authors: "de-Lima-Santos, M.F., & Kooli, A. (Eds.)",
    journal: "Palgrave Macmillan",
    year: 2026,
    doi: "https://link.springer.com/book/9783032075307",
  },
  {
    title: "Artificial Intelligence and the Future of News: Agency, Power, and Authority",
    authors: "Munoriyarwa, A., & de-Lima-Santos, M.F. (Eds.)",
    journal: "Taylor & Francis",
    year: 2026,
    doi: "https://doi.org/10.4324/9781003795575",
  },
  {
    title: "Journalism, Data and Technology in Latin America",
    authors: "Salaverría, R., & de-Lima-Santos, M.F. (Eds.)",
    journal: "Palgrave Macmillan",
    year: 2021,
    doi: "http://doi.org/10.1007/978-3-030-65860-1",
  },
];

const bookChapters = [
  {
    title: "The deepfake dilemma: Understanding AI-driven disinformation patterns and fact-checking responses in Ibero-America",
    authors: "de-Lima-Santos, M.F.",
    journal: "Reimagining the public sphere: Hybrid journalism, new technologies and alternative social networks influencing truth and public perception (Springer)",
    year: 2027,
    doi: "https://doi.org/10.1007/978-3-032-25812-0",
    editors: "B. García Orosa, R. Rivas de Roca, A. Quián, S. Pérez Seijo, A. I. Rodríguez Vázquez, N. P. Presa, T. F. Pena, & B. G. Caneda",
    description: "In press",
  },
  {
    title: "Expanding the Boundaries of Methodologies and Approaches for AI in Media",
    authors: "de-Lima-Santos, M.F., & Medrado, A.",
    journal: "The Routledge Companion to Global Media and Journalism at the Borders",
    year: 2026,
    doi: "http://doi.org/10.4324/9781003473695-17",
    editors: "González de Bustamante, C., Relly, J.E., Kothari, A., & Ramaprasad, J.",
  },
  {
    title: "Innovating Against the Odds: How Global South Newsrooms Adapt to AI and Digital Transformation",
    authors: "de-Lima-Santos, M.F.",
    journal: "Valuing News (Palgrave Macmillan)",
    year: 2026,
    doi: "https://doi.org/10.1007/978-981-95-2341-2_12",
    editors: "Flew, T., Stepnik, A., & Koskie, T.",
  },
  {
    title: "News Tech Companies Transforming Media Business Models in the Age of Artificial Intelligence",
    authors: "de-Lima-Santos, M.F.",
    journal: "The Handbook of Artificial Intelligence and Journalism (John Wiley & Sons)",
    year: 2025,
    doi: "https://doi.org/10.1002/9781394250424.ch8",
    editors: "A. Sarısakaloğlu & M. Löffelholz",
  },
  {
    title: "Coordinated campaigns",
    authors: "de-Lima-Santos, M.F.",
    journal: "Elgar Encyclopedia of Political Communication",
    year: 2025,
    doi: "https://doi.org/10.4337/9781035301447.vol1.00076",
    editors: "A. Nai, M. Grömping, & D. Wirz",
    pages: "292–296",
    description: "Encyclopedia entry",
  },
  {
    title: "Environment, Technology, and Journalism",
    authors: "de-Lima-Santos, M.F.",
    journal: "Insights on Investigative Journalism (Routledge)",
    year: 2025,
    doi: "https://doi.org/10.4324/9781003478157-13",
    editors: "Macfarlane, N., Longo-Flint, B., & Price, J.",
    pages: "137–154",
  },
  {
    title: "Brazil",
    authors: "de-Lima-Santos, M.F.",
    journal: "Media Compass",
    year: 2024,
    doi: "https://doi.org/10.1002/9781394196272.ch20",
    editors: "A. K. Schapals & C. Pentzold",
  },
  {
    title: "Setting an Agenda to Tackle Environmental Issues with Data and Collaboration",
    authors: "de-Lima-Santos, M.F.",
    journal: "Journalism and Reporting Synergistic Effects of Climate Change",
    year: 2024,
    doi: "https://doi.org/10.4324/9781032627526-17",
    editors: "Gutsche Jr., R. E. & J. Pinto",
    pages: "304–324",
  },
  {
    title: "Reshaping Journalism Practices through Collaboration",
    authors: "Mesquita, L., Sanseverino, G. G., de-Lima-Santos, M.F., & Carpes, G.",
    journal: "Geo Spaces of Communication Research",
    year: 2024,
    doi: "https://doi.org/10.1108/S2050-206020240000026011",
    editors: "L. Robinson, K. Moles, S. V. Moreira, & J. Schulz",
    pages: "127–141",
    description: "An Analysis of Three Collaborative Projects in the Americas",
  },
  {
    title: "Disinformation Echo-Chambers on Facebook",
    authors: "de-Lima-Santos, M.F. and Ceron, W.",
    journal: "Fighting Fake Fact",
    year: 2023,
    doi: "https://doi.org/10.3390/books978-3-0365-1347-8-4",
    editors: "Seitz, P., Eisenegger, M., & Bergman, M. M.",
  },
  {
    title: "Coordinated Amplification, Coordinated Inauthentic Behavior, Orchestrated Campaigns?",
    authors: "de-Lima-Santos, M.F. and Ceron, W.",
    journal: "Mapping Lies in the Global Media Sphere",
    year: 2023,
    doi: "https://doi.org/10.4324/9781003403203-14",
    editors: "Filibeli, T. and Özbek, M. Ö.",
    description: "A Systematic Literature Review of Coordinated Inauthentic Content on Online Social Networks",
  },
  {
    title: "Google News Initiative Innovation Challenge: Technological Innovation Triggers by Google Grants",
    authors: "Mesquita, L., de-Lima-Santos, M.F., and Muthmainnah, A. N.",
    journal: "Digital Disruption and Media Transformation",
    year: 2023,
    doi: "https://doi.org/10.1007/978-3-031-39940-4_5",
    editors: "Godulla, A. and Bohm, S.",
  },
  {
    title: "Harnessing Data and Digital Journalism in Latin America",
    authors: "de-Lima-Santos, M.F., Mesquita, L., Sanseverino, G. G., Carpes, G., Fernandes, K., & Salaverría, R.",
    journal: "Different Global Journalisms",
    year: 2023,
    doi: "https://doi.org/10.1007/978-3-031-18992-0_2",
    editors: "S. Bebawi & O. Onilov",
  },
  {
    title: "Transformation of the News Media Industry in the Global South",
    authors: "Salaverría, R., & de-Lima-Santos, M.F.",
    journal: "Journalism, Data and Technology in Latin America",
    year: 2021,
    doi: "http://doi.org/10.1007/978-3-030-65860-1_1",
    editors: "Salaverría, R., & de-Lima-Santos, M.-F.",
  },
  {
    title: "In Search for Sustainability: Digitalization and Its Influence on Business Models in Latin America",
    authors: "de-Lima-Santos, M.F., & Mesquita, L.",
    journal: "Journalism, Data and Technology in Latin America",
    year: 2021,
    doi: "http://doi.org/10.1007/978-3-030-65860-1_3",
    editors: "Salaverría, R., & de-Lima-Santos, M.-F.",
  },
  {
    title: "The Strategic Value of Data Journalism",
    authors: "de-Lima-Santos, M.F., & Mesquita, L.",
    journal: "Journalism, Data and Technology in Latin America",
    year: 2021,
    doi: "http://doi.org/10.1007/978-3-030-65860-1_4",
    editors: "Salaverría, R., & de-Lima-Santos, M.-F.",
  },
  {
    title: "A Challenging Future for the Latin American News Media Industry",
    authors: "de-Lima-Santos, M.F., & Mesquita, L.",
    journal: "Journalism, Data and Technology in Latin America",
    year: 2021,
    doi: "http://doi.org/10.1007/978-3-030-65860-1_8",
    editors: "Salaverría, R., & de-Lima-Santos, M.-F.",
  },
  {
    title: "Towards Ubiquitous Journalism: Impacts of IoT on News",
    authors: "Salaverría, R., & de-Lima-Santos, M.F.",
    journal: "Journalistic Metamorphosis: Media Transformation in the Digital Age",
    year: 2020,
    doi: "https://doi.org/10.1007/978-3-030-36315-4_1",
    editors: "J. Vázquez-Herrero, S. Direito-Rebollal, A. Silva-Rodríguez, & X. López-García",
    pages: "1–15",
  },
];

const conferenceProceedings = [
  {
    title: "Social Movements Organized Built on Social Media Platforms in Brazil: A Study of How Traditional Media Embraced These Novel Forms of Connection and Community",
    authors: "de-Lima-Santos, M.F., & Ceron, W.",
    journal: "AoIR Selected Papers of Internet Research",
    year: 2021,
    doi: "https://doi.org/10.5210/spir.v2021i0.12162",
  },
  {
    title: "Adapting investigative and data journalism to new players: How are actors working globally?",
    authors: "de-Lima-Santos, M.F., Gonzalez-Tosat, C., & Salaverría, R.",
    journal: "11th Global Investigative Journalism Conference",
    year: 2019,
    doi: "http://doi.org/10.13140/RG.2.2.25585.02405",
    pages: "370–385",
  },
  {
    title: "TEM #DDJBR AQUI? Mapeando a presença do jornalismo de dados no Brasil",
    authors: "de-Lima-Santos, M.F.",
    journal: "Intercom – Sociedade Brasileira de Estudos Interdisciplinares da Comunicação",
    year: 2019,
    doi: "http://www.intercom.org.br/sis/eventos/2019/resumos/R14-1396-1.pdf",
  },
  {
    title: "Data-Driven Business Model Innovation in Journalism: A Case Study of BuzzFeed as a Platform of Public Good",
    authors: "de-Lima-Santos, M.F., & Zhou, R.",
    journal: "MediAsia – The Asian Conference on Media, Communication & Film 2018 (IAFOR)",
    year: 2018,
    doi: "https://papers.iafor.org/proceedings/issn-2186-5906-the-asian-conference-on-media-communication-film-2018-official-conference-proceedings/",
    pages: "123–146",
  },
];

const reports = [
  {
    title: "Generative AI in Southeast Asian newsrooms: Adoption, trust and governance in Indonesia, Malaysia, Thailand, the Philippines and Singapore",
    authors: "de-Lima-Santos, M.F., Muthmainnah, A. N., & Amilia, D. L.",
    journal: "University of New South Wales",
    year: 2026,
    doi: "https://doi.org/10.26190/unsworks/32841",
  },
  {
    title: "Medios nativos digitales de Latinoamérica: un panel de expertos",
    authors: "Salaverría, R., Harlow, S., & de-Lima-Santos, M.F.",
    journal: "DigiDoc Reports, Universitat Pompeu Fabra",
    year: 2022,
    doi: "https://repositori.upf.edu/handle/10230/54035",
  },
];

export default function Publications() {
  return (
    <div className="space-y-8">
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
      >
        <h1 className="text-4xl font-bold text-[#4F46E5] mb-4">Publications</h1>
        <p className="text-gray-600 mb-8">Books, journal articles, book chapters, conference proceedings, and reports on journalism, technology, and society.</p>

        <Tabs defaultValue="journal" className="space-y-8">
          <TabsList className="bg-gray-100 text-gray-600 flex-wrap h-auto">
            <TabsTrigger value="journal">Journal Articles</TabsTrigger>
            <TabsTrigger value="books">Books</TabsTrigger>
            <TabsTrigger value="chapters">Book Chapters</TabsTrigger>
            <TabsTrigger value="proceedings">Proceedings</TabsTrigger>
            <TabsTrigger value="reports">Reports</TabsTrigger>
          </TabsList>

          <TabsContent value="journal" className="space-y-6">
            {journalArticles.map((pub) => (
              <motion.div
                key={pub.title}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
              >
                <PublicationCard {...pub} />
              </motion.div>
            ))}
          </TabsContent>

          <TabsContent value="books" className="space-y-6">
            {books.map((pub) => (
              <motion.div
                key={pub.title}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
              >
                <PublicationCard {...pub} />
              </motion.div>
            ))}
          </TabsContent>

          <TabsContent value="chapters" className="space-y-6">
            {bookChapters.map((pub) => (
              <motion.div
                key={pub.title}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
              >
                <PublicationCard {...pub} />
              </motion.div>
            ))}
          </TabsContent>

          <TabsContent value="proceedings" className="space-y-6">
            {conferenceProceedings.map((pub) => (
              <motion.div
                key={pub.title}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
              >
                <PublicationCard {...pub} />
              </motion.div>
            ))}
          </TabsContent>

          <TabsContent value="reports" className="space-y-6">
            {reports.map((pub) => (
              <motion.div
                key={pub.title}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
              >
                <PublicationCard {...pub} />
              </motion.div>
            ))}
          </TabsContent>
        </Tabs>
      </motion.div>
    </div>
  );
}