export interface Lesson {
  id: string;
  title: string;
  titleKn: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  description: string;
  descriptionKn: string;
  content: {
    id: string;
    kn: string;
    en: string;
    hi: string;
    type: "vocabulary" | "phrase" | "grammar";
  }[];
}

export const lessonsData: Lesson[] = [
  {
    id: "b1",
    title: "Numbers 1-10",
    titleKn: "ಸಂಖ್ಯೆಗಳು ೧-೧೦",
    level: "Beginner",
    description: "Learn basic numbers in English and Hindi.",
    descriptionKn: "ಇಂಗ್ಲಿಷ್ ಮತ್ತು ಹಿಂದಿಯಲ್ಲಿ ಮೂಲ ಸಂಖ್ಯೆಗಳನ್ನು ಕಲಿಯಿರಿ.",
    content: [
      { id: "b1-1", kn: "ಒಂದು", en: "One", hi: "एक", type: "vocabulary" },
      { id: "b1-2", kn: "ಎರಡು", en: "Two", hi: "दो", type: "vocabulary" },
      { id: "b1-3", kn: "ಮೂರು", en: "Three", hi: "तीन", type: "vocabulary" },
      { id: "b1-4", kn: "ನಾಲ್ಕು", en: "Four", hi: "चार", type: "vocabulary" },
      { id: "b1-5", kn: "ಐದು", en: "Five", hi: "पाँच", type: "vocabulary" },
      { id: "b1-6", kn: "ಆರು", en: "Six", hi: "छह", type: "vocabulary" },
      { id: "b1-7", kn: "ಏಳು", en: "Seven", hi: "सात", type: "vocabulary" },
      { id: "b1-8", kn: "ಎಂಟು", en: "Eight", hi: "आठ", type: "vocabulary" },
      { id: "b1-9", kn: "ಒಂಬತ್ತು", en: "Nine", hi: "नौ", type: "vocabulary" },
      { id: "b1-10", kn: "ಹತ್ತು", en: "Ten", hi: "दस", type: "vocabulary" }
    ]
  },
  {
    id: "b2",
    title: "Colors",
    titleKn: "ಬಣ್ಣಗಳು",
    level: "Beginner",
    description: "Identify common colors.",
    descriptionKn: "ಸಾಮಾನ್ಯ ಬಣ್ಣಗಳನ್ನು ಗುರುತಿಸಿ.",
    content: [
      { id: "b2-1", kn: "ಕೆಂಪು", en: "Red", hi: "लाल", type: "vocabulary" },
      { id: "b2-2", kn: "ನೀಲಿ", en: "Blue", hi: "नीला", type: "vocabulary" },
      { id: "b2-3", kn: "ಹಳದಿ", en: "Yellow", hi: "पीला", type: "vocabulary" },
      { id: "b2-4", kn: "ಹಸಿರು", en: "Green", hi: "हरा", type: "vocabulary" },
      { id: "b2-5", kn: "ಬಿಳಿ", en: "White", hi: "सफेद", type: "vocabulary" },
      { id: "b2-6", kn: "ಕಪ್ಪು", en: "Black", hi: "काला", type: "vocabulary" }
    ]
  },
  {
    id: "i1",
    title: "Common Greetings",
    titleKn: "ಸಾಮಾನ್ಯ ಶುಭಾಶಯಗಳು",
    level: "Intermediate",
    description: "Learn how to greet people.",
    descriptionKn: "ಜನರನ್ನು ಹೇಗೆ ಸ್ವಾಗತಿಸಬೇಕು ಎಂದು ಕಲಿಯಿರಿ.",
    content: [
      { id: "i1-1", kn: "ಶುಭೋದಯ", en: "Good Morning", hi: "शुभ प्रभात", type: "phrase" },
      { id: "i1-2", kn: "ಶುಭ ಮಧ್ಯಾಹ್ನ", en: "Good Afternoon", hi: "नमस्कार / शुभ दोपहर", type: "phrase" },
      { id: "i1-3", kn: "ಶುಭ ಸಂಜೆ", en: "Good Evening", hi: "शुभ संध्या", type: "phrase" },
      { id: "i1-4", kn: "ಶುಭ ರಾತ್ರಿ", en: "Good Night", hi: "शुभ रात्रि", type: "phrase" }
    ]
  }
];
