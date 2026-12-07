export type PageId = "home" | "about" | "courses" | "reviews" | "level";

export const PAGE_IDS: PageId[] = ["home", "about", "courses", "reviews", "level"];

export const PAGE_ROUTES: Record<PageId, string> = {
  home: "/",
  about: "/about",
  courses: "/courses",
  reviews: "/reviews",
  level: "/level",
};

export const PHONE_DISPLAY = "+91 98137 05665";
export const PHONE_TEL = "tel:+919813705665";
export const WHATSAPP_NUMBER = "919813705665";
export const EMAIL = "vedaverba@gmail.com";

export function whatsappUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const WHATSAPP_GENERAL =
  "https://wa.me/919813705665?text=Hello%20VedaVerba%2C%20I%20would%20like%20to%20know%20more%20about%20French%20classes";

export const WHATSAPP_FREE_DEMO =
  "https://wa.me/919813705665?text=Hello%20VedaVerba%2C%20I%20would%20like%20to%20book%20a%20free%20demo%20class.";

export const WHATSAPP_PERSONALISED =
  "https://wa.me/919813705665?text=Hello%20VedaVerba%2C%20I%20would%20like%20to%20book%20a%20personalised%20class.";

export interface LevelItem {
  code: string;
  description: string;
}

export const LEVELS: LevelItem[] = [
  {
    code: "A1",
    description: "Understand and use familiar everyday expressions and very basic phrases.",
  },
  {
    code: "A2",
    description: "Handle simple, routine tasks with a direct exchange of information.",
  },
  {
    code: "B1",
    description: "Understand the main points of clear speech on familiar topics.",
  },
  {
    code: "B2",
    description: "Follow complex texts and talk with fluency on many subjects.",
  },
  {
    code: "C1",
    description: "Understand demanding, longer texts and express ideas smoothly.",
  },
  {
    code: "C2",
    description: "Understand virtually everything and express yourself precisely.",
  },
];

export interface CourseItem {
  code: string;
  label: string;
  title: string;
  duration: string;
}

export const COURSES: CourseItem[] = [
  {
    code: "A1",
    label: "Beginner",
    title: "French A1 Beginners Course",
    duration: "About 3 months",
  },
  {
    code: "A2",
    label: "Elementary",
    title: "French A2 Advanced Beginners Course",
    duration: "About 3 to 4 months",
  },
  {
    code: "B1",
    label: "Intermediate",
    title: "French B1 Intermediate Course",
    duration: "About 4 months",
  },
  {
    code: "B2",
    label: "Upper intermediate",
    title: "French B2 Upper Intermediate Course",
    duration: "About 5 months",
  },
];

export interface ExamItem {
  title: string;
  description: string;
  courses: string[];
}

export const EXAMS: ExamItem[] = [
  {
    title: "TEF Canada",
    description:
      "A timed French proficiency test used for Canadian study and immigration applications. We train you for listening, reading, writing and speaking.",
    courses: ["TEF Canada Preparatory Course"],
  },
  {
    title: "TCF Canada",
    description:
      "Another widely used French test for Canadian study and immigration applications. We train you for every section with timed practice.",
    courses: ["TCF Canada Preparatory Course"],
  },
  {
    title: "DELF",
    description:
      "The official French diploma from the French Ministry of Education. Once earned, it does not expire.",
    courses: [
      "DELF A1 Preparatory Course",
      "DELF A2 Preparatory Course",
      "DELF B1 Preparatory Course",
      "DELF B2 Preparatory Course",
    ],
  },
];

export interface QuizQuestion {
  prompt: string;
  options: string[];
  correctIndex: number;
}

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    prompt: "What does “Comment ça va ?” mean?",
    options: ["Where are you?", "How are you?", "What is your name?", "Who are you?"],
    correctIndex: 1,
  },
  {
    prompt: "Complete: “Je ___ étudiant.”",
    options: ["es", "est", "suis", "sommes"],
    correctIndex: 2,
  },
  {
    prompt: "Complete: “Elle ___ une pomme.”",
    options: ["mange", "manges", "mangeons", "mangent"],
    correctIndex: 0,
  },
  {
    prompt: "What number is “quinze”?",
    options: ["5", "14", "15", "50"],
    correctIndex: 2,
  },
  {
    prompt: "Complete: “Hier, je ___ au cinéma.”",
    options: ["ai allé", "suis allé", "vais", "allais"],
    correctIndex: 1,
  },
  {
    prompt: "What is the opposite of “grand”?",
    options: ["petit", "gros", "long", "vieux"],
    correctIndex: 0,
  },
  {
    prompt: "Complete: “Je voudrais ___ eau, s’il vous plaît.”",
    options: ["du", "de la", "de l’", "des"],
    correctIndex: 2,
  },
  {
    prompt: "Complete: “Je n’___ pas de voiture.”",
    options: ["suis", "ai", "vais", "fais"],
    correctIndex: 1,
  },
  {
    prompt: "Complete: “Si j’avais plus de temps, je ___ plus souvent.”",
    options: ["voyagerai", "voyagerais", "voyageais", "voyagé"],
    correctIndex: 1,
  },
  {
    prompt: "Complete: “Le livre ___ je t’ai parlé est ici.”",
    options: ["que", "qui", "dont", "où"],
    correctIndex: 2,
  },
  {
    prompt: "Complete: “Il faut que tu ___ à l’heure.”",
    options: ["es", "sois", "seras", "être"],
    correctIndex: 1,
  },
  {
    prompt: "Complete: “Bien qu’il ___ fatigué, il a continué.”",
    options: ["est", "soit", "serait", "était"],
    correctIndex: 1,
  },
];

export interface QuizResultBand {
  min: number;
  max: number;
  level: string;
  label: string;
  summary: string;
  recommended: string;
}

export const QUIZ_RESULTS: QuizResultBand[] = [
  {
    min: 0,
    max: 3,
    level: "A1",
    label: "Beginner",
    summary:
      "You are at the start of your French journey. We will build your sounds, basic phrases and confidence.",
    recommended: "French A1 Beginners Course",
  },
  {
    min: 4,
    max: 7,
    level: "A2",
    label: "Elementary",
    summary:
      "You know the basics. Next you will learn to talk about daily life, the past and the future.",
    recommended: "French A2 Advanced Beginners Course",
  },
  {
    min: 8,
    max: 10,
    level: "B1",
    label: "Intermediate",
    summary:
      "You can handle everyday French. Now you can build fluency and express opinions.",
    recommended: "French B1 Intermediate Course",
  },
  {
    min: 11,
    max: 12,
    level: "B2",
    label: "Upper intermediate",
    summary:
      "Your French is strong. You are ready to refine your accuracy and prepare for TEF Canada, TCF Canada or DELF.",
    recommended: "French B2 Upper Intermediate Course",
  },
];
