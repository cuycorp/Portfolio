import type { Lang } from '../i18n'
import type { Period } from '../period'

/**
 * Who Francesca is and where she has been: the homepage's About, Experience and
 * Education sections, after the Scenes. Every text exists in both languages, so the
 * types require both. Drafted from her CV and her own About text (ticket 09), with
 * nothing invented; she reviews it before the site goes live. Never add her phone number.
 *
 * Entries do not link to Projects (spec, "Content").
 */

/** A text in each of the site's languages. */
type Text = Record<Lang, string>

export type About = {
  /** Her own words, a paragraph per item. */
  paragraphs: Record<Lang, string[]>
  /** As on her CV: names of languages and tools, the same in English and French. */
  skills: string[]
  languages: { name: Text; level: Text }[]
}

export type Experience = {
  role: Text
  company: Text
  place?: Text
  period: Period
  contributions: Record<Lang, string[]>
}

export type Education = {
  degree: Text
  school: Text
  place: Text
  period: Period
  about?: Text
}

export type Honor = { title: Text; from: Text; year: string }

export const ABOUT: About = {
  // Francesca's text (ticket 09, 2026-12-09), edited lightly for length and English.
  paragraphs: {
    en: [
      'I’m a mechatronics engineer building at the intersection of robotics, software and AI. My background spans automation, consulting and innovation projects, where I learned to approach complex systems from both a technical and a user-centered perspective.',
      'I’m building a modern robot learning platform, and a collaborative platform that helps engineering teams understand their LLM spending and optimize its usage. I’m particularly interested in robot learning, sim-to-real deployment, and systems that move from experimentation to reliable execution in the real world.',
      'Engineering taught me to understand systems deeply, build on the state of the art and design planned solutions. Software and robotics taught me to execute, deploy, and use failure as feedback. I enjoy working on technical problems while collaborating with people from different backgrounds. Through École 42 and open-source communities, I’ve learned how much further a project can go when knowledge and complementary skills are shared.',
      'I now live in Paris, building in the software and embodied AI space and continuously learning along the way.',
    ],
    fr: [
      'Je suis ingénieure mécatronicienne et je construis à la croisée de la robotique, du logiciel et de l’IA. Mon parcours couvre l’automatisation, le conseil et des projets d’innovation, où j’ai appris à aborder les systèmes complexes sous un angle à la fois technique et centré sur l’utilisateur.',
      'Je développe une plateforme moderne d’apprentissage robotique, ainsi qu’une plateforme collaborative qui aide les équipes d’ingénierie à comprendre leurs dépenses en LLM et à en optimiser l’usage. Je m’intéresse particulièrement à l’apprentissage robotique, au passage de la simulation au réel (sim-to-real) et aux systèmes qui vont de l’expérimentation à une exécution fiable dans le monde réel.',
      'L’ingénierie m’a appris à comprendre les systèmes en profondeur, à m’appuyer sur l’état de l’art et à concevoir des solutions planifiées. Le logiciel et la robotique m’ont appris à exécuter, à déployer et à faire de l’échec un retour d’expérience. J’aime travailler sur des problèmes techniques en collaborant avec des personnes d’horizons différents. À l’École 42 et dans les communautés open source, j’ai compris jusqu’où un projet peut aller quand les connaissances et les compétences complémentaires se partagent.',
      'Je vis aujourd’hui à Paris, où je construis dans le logiciel et l’IA incarnée, en continuant d’apprendre en chemin.',
    ],
  },
  // The CV's "Programming" list.
  skills: ['Python', 'C++', 'C', 'TypeScript', 'Nest.js', 'Bash', 'Linux', 'Docker', 'ROS', 'Path planning', 'SLAM', 'Signal processing'],
  languages: [
    { name: { en: 'Spanish', fr: 'Espagnol' }, level: { en: 'Native', fr: 'Langue maternelle' } },
    { name: { en: 'English', fr: 'Anglais' }, level: { en: 'Bilingual', fr: 'Bilingue' } },
    { name: { en: 'French', fr: 'Français' }, level: { en: 'Proficient', fr: 'Courant' } },
  ],
}

/** Most recent first. */
export const EXPERIENCE: Experience[] = [
  {
    role: { en: 'Data Science & New Technologies Consultant', fr: 'Consultante Data Science et nouvelles technologies' },
    company: { en: 'Management Solutions', fr: 'Management Solutions' },
    place: { en: 'Lima, Peru', fr: 'Lima, Pérou' },
    period: { from: '2023-12', to: '2024-07' },
    contributions: {
      en: [
        'Migrated critical data pipelines for Peru’s largest bank from Cloudera to Azure, hands-on with Spark, Hive, PySpark and SQL, then diagnosed and resolved incidents after the migration.',
        'Diagnosed inefficiencies in retail-banking loan contract workflows and designed new process models to address them.',
        'Led cross-functional workshops with legal, security and business stakeholders to validate the redesigns.',
      ],
      fr: [
        'Migration de pipelines de données critiques de la première banque du Pérou de Cloudera vers Azure, avec Spark, Hive, PySpark et SQL, puis diagnostic et résolution des incidents après la migration.',
        'Diagnostic des inefficacités des processus de contrats de prêt en banque de détail et conception de nouveaux modèles de processus pour y remédier.',
        'Animation d’ateliers transverses avec les équipes juridiques, sécurité et métier pour valider ces refontes.',
      ],
    },
  },
  {
    role: { en: 'Information & Technology Intern', fr: 'Stagiaire en informatique et technologies' },
    company: { en: 'UN World Food Programme', fr: 'Programme alimentaire mondial des Nations unies' },
    period: { from: '2022', to: '2022' },
    contributions: {
      en: [
        'Identified automation opportunities across three divisions through structured interviews with staff.',
        'Designed and deployed automated workflows with Power Automate, Power BI and Power Query, reducing manual work on routine operations.',
        'Advised WFP programmes on adopting new technologies to record, process and store data.',
        'Co-designed a project to strengthen local food supply chains, coordinating across programmes.',
      ],
      fr: [
        'Identification d’opportunités d’automatisation dans trois divisions, par des entretiens structurés avec les équipes.',
        'Conception et déploiement de flux automatisés avec Power Automate, Power BI et Power Query, réduisant le travail manuel sur les opérations courantes.',
        'Conseil aux programmes du PAM sur l’adoption de nouvelles technologies pour enregistrer, traiter et stocker leurs données.',
        'Co-conception d’un projet de renforcement des chaînes d’approvisionnement alimentaire locales, en coordination entre programmes.',
      ],
    },
  },
  {
    role: { en: 'Industrial Engineering Trainee', fr: 'Stagiaire en génie industriel' },
    company: { en: 'Creditex', fr: 'Creditex' },
    // The CV says 2019–2020: Francesca's correction, 2026-12-10.
    period: { from: '2021', to: '2022' },
    contributions: {
      en: [
        'Designed and built an automated fabric inspection system: chose its components, linked the PC and the PLC in Python, and created the defect database.',
        'Built the interface for registering images and showing quality statistics.',
        'Developed Power BI dashboards that area supervisors used to coordinate quality control.',
        'Managed the project’s milestones and a two-person team, delivering on time.',
      ],
      fr: [
        'Conception et réalisation d’un système automatisé d’inspection des tissus : choix des composants, liaison entre le PC et l’automate en Python, et base de données des défauts.',
        'Réalisation de l’interface d’enregistrement des images et d’affichage des statistiques de qualité.',
        'Tableaux de bord Power BI utilisés par les superviseurs pour coordonner le contrôle qualité.',
        'Pilotage des jalons du projet et d’une équipe de deux personnes, projet livré dans les délais.',
      ],
    },
  },
  {
    role: { en: 'Application Engineer / Project Analyst', fr: 'Ingénieure d’application / analyste de projets' },
    company: { en: 'Andes Technology', fr: 'Andes Technology' },
    period: { from: '2020', to: '2021' },
    contributions: {
      en: [
        'Led the pre-engineering design of clients’ automation projects, managing scope, milestones and expectations from first contact to delivery.',
        'Designed automation systems and simulated KUKA robots in Inventor and KUKA Sim, turning client requirements into technical proposals.',
        'Visited client sites to gather requirements and find pain points.',
        'Developed and delivered 3D printer training for client staff.',
      ],
      fr: [
        'Pilotage de l’avant-projet des projets d’automatisation des clients, du premier contact à la livraison : périmètre, jalons et attentes.',
        'Conception de systèmes automatisés et simulation de robots KUKA avec Inventor et KUKA Sim, pour traduire les besoins des clients en propositions techniques.',
        'Visites sur site pour recueillir les besoins et identifier les points de friction.',
        'Conception et animation de formations à l’impression 3D pour le personnel des clients.',
      ],
    },
  },
]

/** Most recent first. */
export const EDUCATION: Education[] = [
  {
    degree: { en: 'MSc, Computer Software Engineering', fr: 'MSc, génie logiciel' },
    school: { en: 'École 42', fr: 'École 42' },
    place: { en: 'France', fr: 'France' },
    period: { from: '2024' },
    about: {
      en: 'A project-based, peer-to-peer programme: systems programming in C, Linux, Git and shell, with extensive team projects.',
      fr: 'Un cursus par projets et entre pairs : programmation système en C, Linux, Git et shell, avec de nombreux projets en équipe.',
    },
  },
  {
    degree: { en: 'BSc, Mechatronics Engineering', fr: 'BSc, génie mécatronique' },
    school: { en: 'Pontifical Catholic University of Peru', fr: 'Université pontificale catholique du Pérou' },
    place: { en: 'Lima, Peru', fr: 'Lima, Pérou' },
    period: { from: '2017', to: '2022' },
    about: {
      en: 'Mechanical and electronic systems, and the design of integrated hardware–software automation. Thesis: an EEG-controlled omnidirectional wheelchair.',
      fr: 'Systèmes mécaniques et électroniques, et conception de systèmes d’automatisation matériel–logiciel intégrés. Mémoire : un fauteuil roulant omnidirectionnel commandé par EEG.',
    },
  },
  {
    degree: { en: 'Bilingual International Baccalaureate Diploma', fr: 'Baccalauréat international bilingue' },
    school: { en: 'Newton College', fr: 'Newton College' },
    place: { en: 'Lima, Peru', fr: 'Lima, Pérou' },
    period: { from: '2015', to: '2016' },
  },
]

/** Listed after Education, and visibly apart from it: these are not degrees. Most recent first. */
export const HONORS: Honor[] = [
  {
    title: {
      en: 'Selected for a half scholarship to United World College, India: one of 500 applicants chosen across Peru',
      fr: 'Sélectionnée pour une demi-bourse au United World College, en Inde : parmi 500 candidats retenus dans tout le Pérou',
    },
    from: { en: 'United World College of India, Pune', fr: 'United World College of India, Pune' },
    year: '2015',
  },
  {
    title: { en: 'Honorable mention', fr: 'Mention honorable' },
    from: { en: 'Harvard Model United Nations, Boston', fr: 'Harvard Model United Nations, Boston' },
    year: '2013',
  },
]
