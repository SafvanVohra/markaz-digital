import fs from "fs";

const dict = JSON.parse(fs.readFileSync("scripts/final_dict.json", "utf8"));

const extraBatch = {
  // Names from marksheet and hifz kaifiyat
  "Mohammed Zaid": "મોહમ્મદ ઝૈદ",
  "Mohammed": "મોહમ્મદ",
  "Zaid": "ઝૈદ",
  "Zubair Khan": "ઝુબૈર ખાન",
  "Zubair": "ઝુબૈર",
  "Khan": "ખાન",
  "Hamza Farooq": "હમઝા ફારૂક",
  "Hamza": "હમઝા",
  "Farooq": "ફારૂક",
  "H-101": "H-૧૦૧",
  "H-102": "H-૧૦૨",
  "H-103": "H-૧૦૩",
  "H-104": "H-૧૦૪",

  // Address
  "House 42, Pocket A, Jamia Nagar, New Delhi": "મકાન નં. ૪૨, પોકેટ A, જામિયા નગર, નવી દિલ્હી",
  "Jamia Nagar": "જામિયા નગર",
  "Jamia": "જામિયા",
  "Nagar": "નગર",
  "New Delhi": "નવી દિલ્હી",
  "Delhi": "દિલ્હી",
  "New": "નવી",
  "Pocket A": "પોકેટ A",
  "Pocket": "પોકેટ",
  "House": "મકાન નં.",

  // Teacher subjects & terms
  "Hifz & Memorization": "હિફ્ઝ અને યાદશક્તિ",
  "Qaida & Basics": "કાયદો અને પાયાનું શિક્ષણ",
  "Basics": "મૂળભૂત / પાયાનું",
  "Collection": "વસૂલાત",
  "Monthly Collection": "માસિક વસૂલાત",
  "August 2026 Collection": "ઓગસ્ટ ૨૦૨૬ વસૂલાત",
  "Expected": "અપેક્ષિત",
  "Defaulters": "બાકીદારો",
  "Fee Records": "ફી રેકોર્ડ્સ",
  "Records": "રેકોર્ડ્સ",
  "REC-": "પહોંચ-",
  "REC": "પહોંચ",
  "Rank in class": "વર્ગમાં ક્રમાંક",
  "Rank In class": "વર્ગમાં ક્રમાંક",
  "Rank": "ક્રમાંક",
  "class": "વર્ગ",
  "Class": "વર્ગ",
  "Enrolled": "નોંધાયેલ",
  "Compose": "લખો",
  "PTM": "વાલી બેઠક (PTM)",
  "PASS": "પાસ",
  "FAIL": "નાપાસ",
  "Remark": "નોંધ",
  "Remarks": "અભિપ્રાય / નોંધ",
  "Rabi": "રબીઉલ અવ્વલ",
  "Rabi' I": "રબીઉલ અવ્વલ",
  "Rabiʻ I": "રબીઉલ અવ્વલ",
  "Year": "વર્ષ",
  "Main Ground": "મુખ્ય મેદાન",
  "Main": "મુખ્ય",
  "Ground": "મેદાન",
  "Independence Day": "સ્વાતંત્ર્ય દિન",
  "Independence": "સ્વાતંત્ર્ય",
  "Madrasa Assembly": "મદરેસા સભા",
  "Assembly": "સભા",
  "National celebration": "રાષ્ટ્રીય ઉજવણી",
  "National": "રાષ્ટ્રીય",
  "celebration": "ઉજવણી",
  "Batch A": "બેચ A",
  "Batch B": "બેચ B",
  "Batch": "બેચ",
  "Batches": "બેચો",
  "Shaban": "શાબાન",
  "Day": "દિવસ",
  "Days": "દિવસો",
  "AM": "સવારે",
  "PM": "સાંજે",
  "out of": "માંથી",
  "out": "માંથી",
  "UPI / PhonePe": "યુપીઆઈ / ફોનપે",
  "UPI": "યુપીઆઈ",
  "PhonePe": "ફોનપે",
  "Hifz": "હિફ્ઝ",
  "Qaida": "કાયદો",
  "Admin": "સંચાલક",
  "Administrator": "સંચાલક",
  "Paras": "પારાઓ",
  "Para": "પારો",
  "Ayahs": "આયતો",
  "Ayah": "આયત",
  "Juz": "પારો / જુઝ",
  "Surah": "સુરહ",
  "Surahs": "સુરતો",
  "found": "મળ્યા",
  "In": "માં",
  "in": "માં",
  "PTM": "વાલી-શિક્ષક બેઠક",
  "Monthly PTM scheduled for this Saturday at 10:00 AM. Parents are requested to bring ward's progress card.": "આ શનિવારે સવારે ૧૦:૦૦ વાગ્યે માસિક વાલી-શિક્ષક બેઠક નક્કી કરવામાં આવી છે. વાલીઓને બાળકની પ્રગતિ પત્રિકા લાવવા વિનંતી છે.",
  "flag": "ધ્વજ",
  "hoisting": "વંદન",
  "speech": "વક્તૃત્વ / ભાષણ",
  "competition": "સ્પર્ધા",
  "rooms": "રૂમ",
  "room": "રૂમ",
  "Assessment": "મૂલ્યાંકન",
  "Monthly": "માસિક",
  "thly": "માસિક",
  "Oral": "મૌખિક",
  "written": "લેખિત",
  "and": "અને",
  "Mumtaz": "મુમતાઝ (ઉત્કૃષ્ટ)",
  "Law": "લૌહ",
  "Annana": "અન્નાના",
  "Half": "અડધો પારો",
  "Full": "આખો પારો",
  "Jayyid": "જય્યિદ",
  "Jiddan": "જિદ્દન (ખૂબ સરસ)",
  "Flawless": "ભૂલ રહિત",
  "memory": "યાદશક્તિ",
  "evaluation": "મૂલ્યાંકન",
  "for": "માટે",
  "Deeniyat": "દીનિયાત",
  "pronunciation": "ઉચ્ચારણ",
  "lesson": "સબક",
  "Wal": "વલ",
  "Muhsanat": "મુહસનાત",
  "Wal-Muhsanat": "વલ-મુહસનાત",
  "Revision": "પુનરાવર્તન / દૌર",
  "Exceptional": "અસાધારણ",
  "zero": "શૂન્ય",
  "sessions": "સત્રો",
  "session": "સત્ર",
  "Tabarak": "તબારક",
  "Minor": "સામાન્ય",
  "hesitation": "અચકાટ",
  "Waqf signs": "વક્ફના ચિહ્નો",
  "Waqf": "વક્ફ",
  "signs": "ચિહ્નો",
  "Revised twice": "બે વાર પુનરાવર્તન કર્યું",
  "Revised": "પુનરાવર્તિત",
  "twice": "બે વાર",
  "Lan Tanalu": "લન તનાલૂ (પારો ૪)",
  "Lan": "લન",
  "Tanalu": "તનાલૂ",
  "Last Quarter": "છેલ્લો પા ભાગ",
  "Quarter": "પા ભાગ",
  "Last": "છેલ્લો",
  "Qad": "કદ સમિઅલ્લાહ",
  "Sami": "સમિઅલ્લાહ",
  "Sami'a": "સમિઅલ્લાહ",
  "Qala": "કાલ અલ-મલઉ",
  "Fama Khatbukum": "ફમા ખત્બુકુમ",
  "Fama": "ફમા",
  "Khatbukum": "ખત્બુકુમ",
  "Started with great zeal, clear": "ખૂબ જ ઉત્સાહ અને સ્પષ્ટતા સાથે શરૂઆત કરી",
  "Started": "શરૂ કર્યું",
  "with": "સાથે",
  "great": "ખૂબ જ",
  "zeal": "ઉત્સાહ",
  "clear": "સ્પષ્ટ",
  "Exam": "પરીક્ષા",
  "successfully": "સફળતાપૂર્વક",
  "successful": "સફળ",
  "success": "સફળતા",
  "InshaAllah": "ઇન્શાઅલ્લાહ",
  "Alhamdulillah": "અલ્હમ્દુલિલ્લાહ",
  "JazakAllah": "જઝાકલ્લાહ"
};
Object.assign(dict, extraBatch);


const fileContent = `import React, { createContext, useContext, useState, useEffect } from "react";
import { Globe, Check } from "lucide-react";

export type Language = "en" | "gu";

/**
 * Key-based semantic translations for UI components
 */
export const keyTranslations: Record<string, { en: string; gu: string }> = {
  // App branding
  appName: { en: "Markaz Digital", gu: "મરકઝ ડિજિટલ" },
  appSubtitle: { en: "Madrasa Management System", gu: "મદરેસા સંચાલન પ્રણાલી" },
  poweredBy: { en: "Powered by Supabase", gu: "સુપાબેઝ દ્વારા સંચાલિત" },
  allScreens: { en: "All Screens", gu: "બધા સ્ક્રીન" },

  // First page / Splash / Onboarding / Welcome
  skip: { en: "Skip", gu: "છોડો" },
  continue: { en: "Continue", gu: "આગળ વધો" },
  getStarted: { en: "Get Started", gu: "શરૂ કરો" },
  welcomeBack: { en: "Welcome Back", gu: "પુનઃ સ્વાગત છે" },
  signInToMarkaz: { en: "Sign in to Markaz Digital", gu: "મરકઝ ડિજિટલમાં સાઇન ઇન કરો" },
  chooseRole: { en: "Choose Your Role to Continue", gu: "ચાલુ રાખવા માટે તમારી ભૂમિકા પસંદ કરો" },
  termsNotice: { en: "By continuing you agree to our Terms & Privacy Policy", gu: "આગળ વધીને તમે નિયમો અને ગોપનીયતા નીતિ સાથે સંમત થાઓ છો" },
  slide1Title: { en: "Islamic Education\\nManagement", gu: "ઇસ્લામિક શિક્ષણ\\nસંચાલન" },
  slide1Desc: { en: "A complete digital system designed for modern madrasas with traditional Islamic values at its core.", gu: "આધુનિક મદરેસાઓ માટે પરંપરાગત ઇસ્લામિક મૂલ્યો સાથે રચાયેલ સંપૂર્ણ ડિજિટલ પ્રણાલી." },
  slide2Title: { en: "QR Attendance\\nfor Teachers", gu: "શિક્ષકો માટે\\nQR હાજરી" },
  slide2Desc: { en: "Scan the wall-mounted QR code to mark attendance instantly. Location-verified and time-stamped.", gu: "તરત જ હાજરી નોંધવા માટે દીવાલ પર લાગેલ QR કોડ સ્કેન કરો. સ્થાન ચકાસાયેલ અને સમય નોંધાયેલ." },
  slide3Title: { en: "Complete Analytics\\n& Reports", gu: "સંપૂર્ણ એનાલિટિક્સ\\nઅને અહેવાલો" },
  slide3Desc: { en: "Track student progress, attendance trends, exam results and generate beautiful digital marksheets.", gu: "વિદ્યાર્થીઓની પ્રગતિ, હાજરીના પ્રવાહો, પરીક્ષા પરિણામો ટ્રેક કરો અને સુંદર ડિજિટલ માર્કશીટ બનાવો." },

  // Roles
  adminRole: { en: "Administrator", gu: "સંચાલક (Admin)" },
  principalRole: { en: "Principal", gu: "આચાર્ય (Principal)" },
  teacherRole: { en: "Teacher", gu: "ઉસ્તાદ / શિક્ષક" },
  parentRole: { en: "Parent / Student", gu: "વાલી / વિદ્યાર્થી" },
  adminPortal: { en: "Admin Portal", gu: "સંચાલક પોર્ટલ" },
  teacherPortal: { en: "Teacher Portal", gu: "શિક્ષક પોર્ટલ" },
  parentPortal: { en: "Parent Portal", gu: "વાલી પોર્ટલ" },

  // Login & Auth
  phoneNumber: { en: "Phone Number", gu: "ફોન નંબર" },
  password: { en: "Password", gu: "પાસવર્ડ" },
  forgotPassword: { en: "Forgot Password?", gu: "પાસવર્ડ ભૂલી ગયા છો?" },
  signIn: { en: "Sign In", gu: "સાઇન ઇન કરો" },
  signingIn: { en: "Signing in...", gu: "સાઇન ઇન થઈ રહ્યું છે..." },
  needHelp: { en: "Need help logging in? Contact Support", gu: "મદદ જોઈએ છે? સપોર્ટનો સંપર્ક કરો" },
  otpVerification: { en: "OTP Verification", gu: "OTP ચકાસણી" },
  verify: { en: "Verify & Proceed", gu: "ચકાસો અને આગળ વધો" },
  resetPassword: { en: "Reset Password", gu: "પાસવર્ડ રીસેટ કરો" },

  // Navigation
  navHome: { en: "Home", gu: "હોમ" },
  navStudents: { en: "Students", gu: "વિદ્યાર્થીઓ" },
  navAttendance: { en: "Attendance", gu: "હાજરી" },
  navNotices: { en: "Notices", gu: "સૂચનાઓ" },
  navMore: { en: "More", gu: "વધુ" },
  navHW: { en: "HW", gu: "લેસન" },
  navExams: { en: "Exams", gu: "પરીક્ષા" },
  navFees: { en: "Fees", gu: "ફી" },
  navLibrary: { en: "Library", gu: "પુસ્તકાલય" },
  navQuran: { en: "Quran", gu: "કુરાન" },
  navTimetable: { en: "Timetable", gu: "સમયપત્રક" },
  navSettings: { en: "Settings", gu: "સેટિંગ્સ" },
  navQuestionProgress: { en: "Question Progress", gu: "પ્રશ્નવાર પ્રગતિ" },
  navCalendar: { en: "Academic Calendar", gu: "શૈક્ષણિક કેલેન્ડર" },
  navHifzKaifiyat: { en: "Hifz 3-Term Kaifiyat", gu: "હિફ્ઝ 3-સત્ર કૈફિયત" },
  navHifzReport: { en: "Hifz Progress Report", gu: "હિફ્ઝ પ્રગતિ અહેવાલ" },

  // Dashboard Common
  quickActions: { en: "Quick Actions", gu: "ઝડપી ક્રિયાઓ" },
  totalStudents: { en: "Total Students", gu: "કુલ વિદ્યાર્થીઓ" },
  presentToday: { en: "Present Today", gu: "આજે હાજર" },
  absentToday: { en: "Absent Today", gu: "આજે ગેરહાજર" },
  feesCollected: { en: "Fees Collected", gu: "એકત્રિત ફી" },
  pendingFees: { en: "Pending Fees", gu: "બાકી ફી" },
  markAttendance: { en: "Mark Attendance", gu: "હાજરી નોંધો" },
  scanQR: { en: "Scan QR", gu: "QR સ્કેન કરો" },
  generateQR: { en: "Generate QR", gu: "QR કોડ બનાવો" },
  addStudent: { en: "Add Student", gu: "વિદ્યાર્થી ઉમેરો" },
  addTeacher: { en: "Add Teacher", gu: "શિક્ષક ઉમેરો" },
  todaysClasses: { en: "Today's Classes", gu: "આજના વર્ગો" },
  recentAnnouncements: { en: "Recent Announcements", gu: "તાજી સૂચનાઓ" },
  academicPerformance: { en: "Academic Performance", gu: "શૈક્ષણિક પ્રદર્શન" },

  // Quran & Hifz
  quranProgress: { en: "Quran Progress", gu: "કુરાન પ્રગતિ" },
  todaysQuranTeacher: { en: "Today's Quran (Teacher)", gu: "આજનો કુરાન વર્ગ (શિક્ષક)" },
  markSabak: { en: "Mark Sabak", gu: "સબક નોંધણી" },

  // Settings
  settings: { en: "Settings", gu: "સેટિંગ્સ" },
  account: { en: "Account", gu: "ખાતું" },
  preferences: { en: "Preferences", gu: "પસંદગીઓ" },
  system: { en: "System", gu: "સિસ્ટમ" },
  editProfile: { en: "Edit Profile", gu: "પ્રોફાઇલમાં ફેરફાર" },
  changePassword: { en: "Change Password", gu: "પાસવર્ડ બદલો" },
  updatePhone: { en: "Update Phone", gu: "ફોન નંબર અપડેટ કરો" },
  darkMode: { en: "Dark Mode", gu: "ડાર્ક મોડ" },
  pushNotifications: { en: "Push Notifications", gu: "પુશ સૂચનાઓ" },
  smsAlerts: { en: "SMS Alerts", gu: "SMS ચેતવણીઓ" },
  language: { en: "Language", gu: "ભાષા" },
  selectLanguage: { en: "Select Language", gu: "ભાષા પસંદ કરો" },
  termsPrivacy: { en: "Privacy & Security", gu: "ગોપનીયતા અને સુરક્ષા" },
  aboutMarkaz: { en: "About Markaz Digital", gu: "મરકઝ ડિજિટલ વિશે" },
  rateApp: { en: "Rate the App", gu: "એપને રેટ કરો" },
  signOut: { en: "Sign Out", gu: "સાઇન આઉટ" },
};

/**
 * Universal Gujarati Dictionary covering all strings across every page
 */
export const gujaratiDictionary: Record<string, string> = ${JSON.stringify(dict, null, 2)};

// Case-insensitive lookup map
const gujaratiLowerMap: Record<string, string> = {};
Object.entries(gujaratiDictionary).forEach(([k, v]) => {
  gujaratiLowerMap[k.toLowerCase()] = v;
});

// Pre-sorted keys for greedy phrase replacement (longer phrases first)
const sortedPhrases = Object.keys(gujaratiDictionary)
  .filter((k) => k.length >= 3 && !/^[0-9\\s]+$/.test(k))
  .sort((a, b) => b.length - a.length);

/**
 * Converts English digits 0-9 to Gujarati digits ૦-૯
 */
export function toGujaratiDigits(n: string | number | undefined | null): string {
  if (n === null || n === undefined) return "";
  return String(n).replace(/[0-9]/g, (d) => "૦૧૨૩૪૫૬૭૮૯"[+d]);
}

/**
 * Alias for toGujaratiDigits
 */
export function toGujaratiNum(n: string | number | undefined | null): string {
  return toGujaratiDigits(n);
}

/**
 * Universal text translator for any key, string, name, fee or number
 */
export function translateText(keyOrText: string, lang: Language): string {
  if (!keyOrText || typeof keyOrText !== "string") return "";

  // If in English, return text directly
  if (lang === "en") {
    if (keyTranslations[keyOrText]) return keyTranslations[keyOrText].en;
    return keyOrText;
  }

  // 1. Check if it is a semantic key
  if (keyTranslations[keyOrText]) {
    return toGujaratiDigits(keyTranslations[keyOrText].gu);
  }

  // 2. Direct dictionary lookup for Gujarati
  if (gujaratiDictionary[keyOrText]) {
    return toGujaratiDigits(gujaratiDictionary[keyOrText]);
  }

  const trimmed = keyOrText.trim();
  if (gujaratiDictionary[trimmed]) {
    const res = toGujaratiDigits(gujaratiDictionary[trimmed]);
    return keyOrText.replace(trimmed, res);
  }

  // 3. Lowercase lookup
  const lower = trimmed.toLowerCase();
  if (gujaratiLowerMap[lower]) {
    const res = toGujaratiDigits(gujaratiLowerMap[lower]);
    return keyOrText.replace(trimmed, res);
  }

  // 4. Pattern matches
  // Count pattern: e.g. "Students (8)" -> "વિદ્યાર્થીઓ (૮)"
  const parenMatch = trimmed.match(/^(.+?)\\s*\\((\\d+)\\)$/);
  if (parenMatch) {
    const base = parenMatch[1].trim();
    const count = toGujaratiDigits(parenMatch[2]);
    const trans = gujaratiDictionary[base] || gujaratiLowerMap[base.toLowerCase()] || base;
    return \`\${trans} (\${count})\`;
  }

  // "X students found" -> "X વિદ્યાર્થીઓ મળ્યા"
  const studentFoundMatch = trimmed.match(/^(\\d+)\\s+students\\s+found$/i);
  if (studentFoundMatch) {
    return \`\${toGujaratiDigits(studentFoundMatch[1])} વિદ્યાર્થીઓ મળ્યા\`;
  }

  // "X books found" -> "X પુસ્તકો મળ્યા"
  const booksFoundMatch = trimmed.match(/^(\\d+)\\s+books\\s+found$/i);
  if (booksFoundMatch) {
    return \`\${toGujaratiDigits(booksFoundMatch[1])} પુસ્તકો મળ્યા\`;
  }

  // "X% present" -> "X% હાજર"
  const presentPctMatch = trimmed.match(/^(\\d+)%\\s+present$/i);
  if (presentPctMatch) {
    return \`\${toGujaratiDigits(presentPctMatch[1])}% હાજર\`;
  }

  // "X students enrolled" -> "X વિદ્યાર્થીઓ નોંધાયેલ"
  const enrolledMatch = trimmed.match(/^(\\d+)\\s+students\\s+enrolled$/i);
  if (enrolledMatch) {
    return \`\${toGujaratiDigits(enrolledMatch[1])} વિદ્યાર્થીઓ નોંધાયેલ\`;
  }

  // "Due: X" -> "અંતિમ તારીખ: X"
  if (trimmed.startsWith("Due:")) {
    const rest = trimmed.replace("Due:", "").trim();
    return \`અંતિમ તારીખ: \${translateText(rest, "gu")}\`;
  }

  // Substring replacement for multi-word phrases
  let translated = keyOrText;

  for (const phrase of sortedPhrases) {
    if (translated.includes(phrase)) {
      translated = translated.split(phrase).join(gujaratiDictionary[phrase]);
    }
  }

  // Word-boundary token replacement for leftover English words
  translated = translated.replace(/\\b[A-Za-z]+\\b/g, (w) => {
    if (gujaratiDictionary[w]) return gujaratiDictionary[w];
    if (gujaratiLowerMap[w.toLowerCase()]) return gujaratiLowerMap[w.toLowerCase()];
    return w;
  });

  // Always convert any numbers in Gujarati mode
  translated = toGujaratiDigits(translated);

  return translated;
}

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType>({
  language: "en",
  setLanguage: () => {},
  toggleLanguage: () => {},
  t: (key) => key,
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem("markaz_language");
      if (saved === "gu" || saved === "en") return saved;
    } catch (e) {}
    return "en";
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    try {
      localStorage.setItem("markaz_language", lang);
    } catch (e) {}
  };

  const toggleLanguage = () => {
    setLanguage(language === "en" ? "gu" : "en");
  };

  const t = (key: string): string => {
    if (!key) return "";
    return translateText(key, language);
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}

/**
 * Universal DOM Text & Digits Observer:
 * Automatically translates ALL visible text nodes and placeholder attributes in the UI
 * to Gujarati whenever language is set to 'gu', converting every single digit to Gujarati numerals (૦-૯).
 * When language is 'en', it cleanly restores original English text.
 */
export function GujaratiDomObserver() {
  const { language } = useLanguage();

  useEffect(() => {
    if (language !== "gu") return;

    const originalTextMap = new WeakMap<Node, string>();
    const originalPlaceholderMap = new WeakMap<Element, string>();

    const translateNode = (node: Node) => {
      if (node.nodeType === Node.TEXT_NODE) {
        const text = node.nodeValue;
        if (!text || !text.trim()) return;

        // Save original text once
        if (!originalTextMap.has(node)) {
          originalTextMap.set(node, text);
        }

        const orig = originalTextMap.get(node) || text;
        const translated = translateText(orig, "gu");
        if (translated !== node.nodeValue) {
          node.nodeValue = translated;
        }
      } else if (node.nodeType === Node.ELEMENT_NODE) {
        const el = node as HTMLElement;
        if (el.tagName === "INPUT" || el.tagName === "TEXTAREA") {
          const input = el as HTMLInputElement;
          if (input.placeholder && input.placeholder.trim()) {
            if (!originalPlaceholderMap.has(input)) {
              originalPlaceholderMap.set(input, input.placeholder);
            }
            const origPh = originalPlaceholderMap.get(input) || input.placeholder;
            const transPh = translateText(origPh, "gu");
            if (input.placeholder !== transPh) {
              input.placeholder = transPh;
            }
          }
        }
      }
    };

    const walk = (root: Node) => {
      if (!root) return;
      const walker = document.createTreeWalker(
        root,
        NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT,
        {
          acceptNode(node) {
            if (node.nodeType === Node.ELEMENT_NODE) {
              const tag = (node as Element).tagName;
              if (tag === "SCRIPT" || tag === "STYLE") return NodeFilter.FILTER_REJECT;
            }
            return NodeFilter.FILTER_ACCEPT;
          }
        }
      );

      let current: Node | null = walker.currentNode;
      while (current) {
        translateNode(current);
        current = walker.nextNode();
      }
    };

    // Find containers to observe
    const getContainers = () => {
      const list: HTMLElement[] = [];
      const phone = document.getElementById("phone-screen-container");
      if (phone) list.push(phone);
      const nav = document.getElementById("screen-navigator-panel");
      if (nav) list.push(nav);
      if (list.length === 0) {
        const root = document.getElementById("root");
        if (root) list.push(root);
      }
      return list;
    };

    const containers = getContainers();
    containers.forEach((c) => walk(c));

    let isTranslating = false;
    const observer = new MutationObserver((mutations) => {
      if (isTranslating) return;
      isTranslating = true;
      try {
        for (const mut of mutations) {
          if (mut.type === "characterData" && mut.target) {
            translateNode(mut.target);
          } else if (mut.type === "childList") {
            mut.addedNodes.forEach((node) => walk(node));
          }
        }
      } finally {
        isTranslating = false;
      }
    });

    containers.forEach((c) => {
      observer.observe(c, {
        childList: true,
        subtree: true,
        characterData: true
      });
    });

    return () => {
      observer.disconnect();
      // Restore original English text upon switching back to 'en'
      containers.forEach((c) => {
        const walker = document.createTreeWalker(c, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
        let current: Node | null = walker.currentNode;
        while (current) {
          if (current.nodeType === Node.TEXT_NODE && originalTextMap.has(current)) {
            current.nodeValue = originalTextMap.get(current)!;
          } else if (current.nodeType === Node.ELEMENT_NODE && originalPlaceholderMap.has(current as Element)) {
            (current as HTMLInputElement).placeholder = originalPlaceholderMap.get(current as Element)!;
          }
          current = walker.nextNode();
        }
      });
    };
  }, [language]);

  return null;
}

/**
 * Visual Language Toggle Pill for First Page, Header, and Drawer
 */
export function LanguageToggle({
  compact = false,
  variant = "glass",
  className = ""
}: {
  compact?: boolean;
  variant?: "glass" | "solid" | "pill";
  className?: string;
}) {
  const { language, setLanguage } = useLanguage();

  if (compact) {
    return (
      <div className={\`inline-flex items-center rounded-full p-0.5 border transition-all \${
        variant === "glass" 
          ? "bg-black/35 backdrop-blur-md border-white/20 text-white shadow-md" 
          : "bg-muted/90 border-border text-foreground shadow-xs"
      } \${className}\`}>
        <button
          type="button"
          onClick={(e) => { e.stopPropagation(); setLanguage("en"); }}
          className={\`px-2.5 py-0.5 rounded-full text-[11px] font-bold transition-all \${
            language === "en"
              ? "bg-amber-400 text-slate-900 shadow-sm font-extrabold"
              : "opacity-75 hover:opacity-100 text-inherit"
          }\`}
        >
          EN
        </button>
        <button
          type="button"
          onClick={(e) => { e.stopPropagation(); setLanguage("gu"); }}
          className={\`px-2.5 py-0.5 rounded-full text-[11px] font-bold transition-all \${
            language === "gu"
              ? "bg-amber-400 text-slate-900 shadow-sm font-extrabold"
              : "opacity-75 hover:opacity-100 text-inherit"
          }\`}
        >
          ગુજરાતી
        </button>
      </div>
    );
  }

  return (
    <div className={\`flex items-center gap-1.5 p-1 rounded-2xl border transition-all \${
      variant === "glass"
        ? "bg-white/10 backdrop-blur-md border-white/20 text-white shadow-lg"
        : "bg-card border-border shadow-sm text-foreground"
    } \${className}\`}>
      <div className="flex items-center gap-1 pl-2 pr-1 opacity-80">
        <Globe size={14} />
        <span className="text-[10px] font-bold uppercase tracking-wider">Lang:</span>
      </div>
      <div className="flex items-center rounded-xl p-0.5 bg-black/10 dark:bg-white/10">
        <button
          type="button"
          onClick={(e) => { e.stopPropagation(); setLanguage("en"); }}
          className={\`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all \${
            language === "en"
              ? "bg-white dark:bg-gray-800 text-foreground font-bold shadow-sm"
              : "opacity-75 hover:opacity-100"
          }\`}
        >
          English
        </button>
        <button
          type="button"
          onClick={(e) => { e.stopPropagation(); setLanguage("gu"); }}
          className={\`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all \${
            language === "gu"
              ? "bg-amber-400 text-slate-900 font-bold shadow-sm"
              : "opacity-75 hover:opacity-100"
          }\`}
        >
          ગુજરાતી
        </button>
      </div>
    </div>
  );
}

/**
 * Interactive Language Selector Dialog / Sheet for Settings Screen
 */
export function LanguageModal({
  open,
  onClose
}: {
  open: boolean;
  onClose: () => void;
}) {
  const { language, setLanguage, t } = useLanguage();
  if (!open) return null;

  const options: { code: Language; title: string; native: string; desc: string }[] = [
    { code: "en", title: "English", native: "English", desc: "Default system language" },
    { code: "gu", title: "Gujarati", native: "ગુજરાતી", desc: "સંપૂર્ણ ગુજરાતી ભાષા સપોર્ટ" },
  ];

  return (
    <div className="absolute inset-0 z-50 bg-black/60 backdrop-blur-xs flex flex-col justify-end animate-in fade-in duration-200">
      <div className="bg-background rounded-t-[32px] p-6 border-t border-border shadow-2xl space-y-4">
        <div className="w-10 h-1 bg-muted-foreground/30 rounded-full mx-auto mb-2" />
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-bold text-foreground">{t("Select Language")}</h3>
            <p className="text-xs text-muted-foreground">{language === "gu" ? "તમારી પસંદગીની ભાષા પસંદ કરો" : "Choose your preferred app language"}</p>
          </div>
          <div className="w-9 h-9 rounded-full bg-secondary flex items-center justify-center text-primary">
            <Globe size={18} />
          </div>
        </div>

        <div className="space-y-2 pt-2">
          {options.map((opt) => {
            const isSelected = language === opt.code;
            return (
              <button
                key={opt.code}
                onClick={() => {
                  setLanguage(opt.code);
                  setTimeout(onClose, 150);
                }}
                className={\`w-full flex items-center justify-between p-4 rounded-2xl border transition-all \${
                  isSelected
                    ? "bg-primary/10 border-primary shadow-sm"
                    : "bg-card border-border hover:bg-muted/50"
                }\`}
              >
                <div className="text-left">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-foreground text-sm">{opt.native}</span>
                    <span className="text-xs text-muted-foreground">({opt.title})</span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-0.5">{opt.desc}</p>
                </div>
                <div
                  className={\`w-6 h-6 rounded-full flex items-center justify-center border transition-colors \${
                    isSelected ? "bg-primary border-primary text-white" : "border-border bg-card"
                  }\`}
                >
                  {isSelected && <Check size={14} />}
                </div>
              </button>
            );
          })}
        </div>

        <button
          onClick={onClose}
          className="w-full py-3.5 rounded-2xl bg-muted text-foreground font-semibold text-sm mt-2"
        >
          {t("Cancel")}
        </button>
      </div>
    </div>
  );
}
`;

fs.writeFileSync("src/app/translations.tsx", fileContent, "utf8");
console.log("Successfully wrote src/app/translations.tsx! File size:", fileContent.length);
