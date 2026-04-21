export type Language = "en" | "hi";

export interface UserProgress {
  completedLessons: string[];
  score: number;
}

export const UI_TEXT = {
  kn: {
    title: "ಕಲಿ-ಲಿಪಿ",
    subtitle: "ಕನ್ನಡದ ಮೂಲಕ ಇಂಗ್ಲಿಷ್ ಮತ್ತು ಹಿಂದಿ ಕಲಿಯಿರಿ",
    dictionary: "ಶಬ್ದಕೋಶ",
    lessons: "ಪಾಠಗಳು",
    aiTutor: "AI ಶಿಕ್ಷಕ",
    searchPlaceholder: "ಕನ್ನಡ ಅಥವಾ ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿ ಹುಡುಕಿ...",
    beginner: "ಪ್ರಾರಂಭಿಕ",
    intermediate: "ಮಧ್ಯಂತರ",
    advanced: "ಸುಧಾರಿತ",
    pronounce: "ಉಚ್ಚಾರಣೆ",
    examples: "ಉದಾಹರಣೆಗಳು",
    practice: "ಅಭ್ಯಾಸ",
    score: "ಅಂಕಗಳು",
    chatPlaceholder: "AI ಜೊತೆ ಮಾತನಾಡಿ (ಕನ್ನಡದಲ್ಲಿ)...",
    send: "ಕಳುಹಿಸಿ",
    listening: "ಕೇಳಿಸಿಕೊಳ್ಳುತ್ತಿದೆ...",
    speak: "ಮಾತನಾಡಿ",
    feedback: "ಪ್ರತಿಕ್ರಿಯೆ",
    corrections: "ತಿದ್ದುಪಡಿಗಳು",
    english: "ಇಂಗ್ಲಿಷ್",
    hindi: "ಹಿಂದಿ",
    kannada: "ಕನ್ನಡ"
  }
};
