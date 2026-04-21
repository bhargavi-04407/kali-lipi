export interface DictionaryEntry {
  kn: string;
  en: string;
  hi: string;
  category: string;
  examples: {
    kn: string;
    en: string;
    hi: string;
  }[];
}

export const dictionaryData: DictionaryEntry[] = [
  {
    kn: "ನಮಸ್ಕಾರ",
    en: "Hello / Greetings",
    hi: "नमस्ते (Namaste)",
    category: "Greetings",
    examples: [
      { kn: "ಎಲ್ಲರಿಗೂ ನಮಸ್ಕಾರ.", en: "Greetings to everyone.", hi: "सभी को नमस्ते।" }
    ]
  },
  {
    kn: "ಧನ್ಯವಾದ",
    en: "Thank you",
    hi: "धन्यवाद (Dhanyavad)",
    category: "Common",
    examples: [
      { kn: "ನಿಮ್ಮ ಸಹಾಯಕ್ಕೆ ಧನ್ಯವಾದಗಳು.", en: "Thank you for your help.", hi: "आपकी मदद के लिए धन्यवाद।" }
    ]
  },
  {
    kn: "ಹೇಗಿದ್ದೀರಾ?",
    en: "How are you?",
    hi: "आप कैसे हैं? (Aap kaise hain?)",
    category: "Greetings",
    examples: [
      { kn: "ನೀವು ಹೇಗಿದ್ದೀರಾ?", en: "How are you doing?", hi: "आप कैसे कर रहे हैं?" }
    ]
  },
  {
    kn: "ಊಟ",
    en: "Meal / Food",
    hi: "खाना (Khana)",
    category: "Daily",
    examples: [
      { kn: "ಊಟವಾಯಿತಾ?", en: "Did you have your meal?", hi: "क्या आपने खाना खा लिया?" }
    ]
  },
  {
    kn: "ನೀರು",
    en: "Water",
    hi: "पानी (Paani)",
    category: "Daily",
    examples: [
      { kn: "ನನಗೆ ನೀರು ಬೇಕು.", en: "I want water.", hi: "मुझे पानी चाहिए।" }
    ]
  },
  {
    kn: "ಶಾಲೆ",
    en: "School",
    hi: "स्कूल (School) / विद्यालय",
    category: "Education",
    examples: [
      { kn: "ನಾನು ಶಾಲೆಗೆ ಹೋಗುತ್ತಿದ್ದೇನೆ.", en: "I am going to school.", hi: "मैं स्कूल जा रहा हूँ।" }
    ]
  },
  {
    kn: "ಮನೆ",
    en: "House / Home",
    hi: "घर (Ghar)",
    category: "Daily",
    examples: [
      { kn: "ಇದು ನನ್ನ ಮನೆ.", en: "This is my house.", hi: "यह मेरा घर है।" }
    ]
  },
  {
    kn: "ಬಾ",
    en: "Come",
    hi: "आओ (Aao)",
    category: "Verbs",
    examples: [
      { kn: "ಇಲ್ಲಿ ಬಾ.", en: "Come here.", hi: "यहाँ आओ।" }
    ]
  },
  {
    kn: "ಹೋಗು",
    en: "Go",
    hi: "जाओ (Jao)",
    category: "Verbs",
    examples: [
      { kn: "ಬೇಗ ಹೋಗು.", en: "Go quickly.", hi: "जल्दी जाओ।" }
    ]
  },
  {
    kn: "ಒಂದು",
    en: "One",
    hi: "एक (Ek)",
    category: "Numbers",
    examples: [
      { kn: "ನನಗೆ ಒಂದು ಸೇಬು ಕೊಡಿ.", en: "Give me one apple.", hi: "मुझे एक सेब दें।" }
    ]
  },
  {
    kn: "ಎರಡು",
    en: "Two",
    hi: "दो (Do)",
    category: "Numbers",
    examples: [
      { kn: "ಅಲ್ಲಿ ಎರಡು ಹಕ್ಕಿಗಳಿವೆ.", en: "There are two birds there.", hi: "वहाँ दो पक्षी हैं।" }
    ]
  },
  {
    kn: "ಕೆಂಪು",
    en: "Red",
    hi: "लाल (Laal)",
    category: "Colors",
    examples: [
      { kn: "ನನಗೆ ಕೆಂಪು ಬಣ್ಣ ಇಷ್ಟ.", en: "I like red color.", hi: "मुझे लाल रंग पसंद है।" }
    ]
  },
  {
    kn: "ಹಸಿರು",
    en: "Green",
    hi: "हरा (Hara)",
    category: "Colors",
    examples: [
      { kn: "ಎಲೆಗಳು ಹಸಿರಾಗಿವೆ.", en: "The leaves are green.", hi: "पत्तियाँ हरी हैं।" }
    ]
  },
  {
    kn: "ಸಮಯ",
    en: "Time",
    hi: "समय (Samay)",
    category: "Daily",
    examples: [
      { kn: "ಸಮಯ ಎಷ್ಟಾಯಿತು?", en: "What is the time?", hi: "समय क्या हुआ है?" }
    ]
  },
  {
    kn: "ಸ್ನೇಹಿತ",
    en: "Friend",
    hi: "दोस्त (Dost) / मित्र",
    category: "People",
    examples: [
      { kn: "ಅವನು ನನ್ನ ಸ್ನೇಹಿತ.", en: "He is my friend.", hi: "वह मेरा दोस्त है।" }
    ]
  },
  {
    kn: "ಬಾಳೆಹಣ್ಣು",
    en: "Banana",
    hi: "केला (Kela)",
    category: "Food",
    examples: [
      { kn: "ನನಗೆ ಬಾಳೆಹಣ್ಣು ಬೇಕು.", en: "I want a banana.", hi: "मुझे केला चाहिए।" }
    ]
  },
  {
    kn: "ಆಕಾಶ",
    en: "Sky",
    hi: "आसमान (Aasman)",
    category: "Nature",
    examples: [
      { kn: "ಆಕಾಶ ನೀಲಿಯಾಗಿದೆ.", en: "The sky is blue.", hi: "आसमान नीला है।" }
    ]
  },
  {
    kn: "ನಗರ",
    en: "City",
    hi: "शहर (Shahar)",
    category: "Place",
    examples: [
      { kn: "ಬೆಂಗಳೂರು ಒಂದು ದೊಡ್ಡ ನಗರ.", en: "Bengaluru is a big city.", hi: "बेंगलुरु एक बड़ा शहर है।" }
    ]
  },
  {
    kn: "ಹೂವು",
    en: "Flower",
    hi: "फूल (Phool)",
    category: "Nature",
    examples: [
      { kn: "ಈ ಹೂವು ಸುಂದರವಾಗಿದೆ.", en: "This flower is beautiful.", hi: "यह फूल सुंदर है।" }
    ]
  },
  {
    kn: "ಹಾಲು",
    en: "Milk",
    hi: "दूध (Doodh)",
    category: "Food",
    examples: [
      { kn: "ಹಾಲು ಕುಡಿಯುವುದು ಒಳ್ಳೆಯದು.", en: "Drinking milk is good.", hi: "दूध पीना अच्छा है।" }
    ]
  },
  {
    kn: "ಕೆಲಸ",
    en: "Work / Task",
    hi: "काम (Kaam)",
    category: "Daily",
    examples: [
      { kn: "ನನಗೆ ಇಂದು ತುಂಬಾ ಕೆಲಸವಿದೆ.", en: "I have a lot of work today.", hi: "मुझे आज बहुत काम है।" }
    ]
  },
  {
    kn: "ಅಂಗಡಿ",
    en: "Shop / Store",
    hi: "दुकान (Dukaan)",
    category: "Place",
    examples: [
      { kn: "ಅಂಗಡಿಯು ತೆರೆದಿದೆ.", en: "The shop is open.", hi: "दुकान खुली है।" }
    ]
  }
];
