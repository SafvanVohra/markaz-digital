import React, { createContext, useContext, useState, useEffect } from "react";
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
  slide1Title: { en: "Islamic Education\nManagement", gu: "ઇસ્લામિક શિક્ષણ\nસંચાલન" },
  slide1Desc: { en: "A complete digital system designed for modern madrasas with traditional Islamic values at its core.", gu: "આધુનિક મદરેસાઓ માટે પરંપરાગત ઇસ્લામિક મૂલ્યો સાથે રચાયેલ સંપૂર્ણ ડિજિટલ પ્રણાલી." },
  slide2Title: { en: "QR Attendance\nfor Teachers", gu: "શિક્ષકો માટે\nQR હાજરી" },
  slide2Desc: { en: "Scan the wall-mounted QR code to mark attendance instantly. Location-verified and time-stamped.", gu: "તરત જ હાજરી નોંધવા માટે દીવાલ પર લાગેલ QR કોડ સ્કેન કરો. સ્થાન ચકાસાયેલ અને સમય નોંધાયેલ." },
  slide3Title: { en: "Complete Analytics\n& Reports", gu: "સંપૂર્ણ એનાલિટિક્સ\nઅને અહેવાલો" },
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
export const gujaratiDictionary: Record<string, string> = {
  // App Branding
  "Markaz Digital": "મરકઝ ડિજિટલ",
  "Madrasa Management System": "મદરેસા સંચાલન પ્રણાલી",
  "Powered by Supabase": "સુપાબેઝ દ્વારા સંચાલિત",
  "v2.0 · Supabase": "v2.0 · સુપાબેઝ",
  "All Screens": "બધા સ્ક્રીન",
  "— AUTH —": "— પ્રમાણીકરણ —",
  "— ADMIN —": "— સંચાલક (એડમિન) —",
  "— HIFZ & QURAN —": "— હિફ્ઝ અને કુરાન —",
  "— FEE MANAGEMENT —": "— ફી સંચાલન —",
  "— LIBRARY —": "— પુસ્તકાલય —",
  "— TEACHER —": "— શિક્ષક —",
  "— PARENT —": "— વાલી —",
  "— UTILITY —": "— સુવિધાઓ —",

  // Screen Names & App Bar Titles
  "Splash": "સ્પ્લેશ",
  "Onboarding": "ઓનબોર્ડિંગ",
  "Welcome / Roles": "સ્વાગત / ભૂમિકાઓ",
  "Login": "લૉગિન",
  "Forgot Password": "પાસવર્ડ ભૂલી ગયા છો",
  "Reset Password": "પાસવર્ડ રીસેટ કરો",
  "OTP Verify": "OTP ચકાસણી",
  "OTP Verification": "OTP ચકાસણી",
  "Enter OTP Code": "OTP કોડ દાખલ કરો",
  "Reset Success": "રીસેટ સફળ",
  "Password Reset!": "પાસવર્ડ સફળતાપૂર્વક બદલાયો!",
  "Dashboard": "ડેશબોર્ડ",
  "Student List": "વિદ્યાર્થીઓની યાદી",
  "Students": "વિદ્યાર્થીઓ",
  "Add Student": "વિદ્યાર્થી ઉમેરો",
  "Add New Student": "નવો વિદ્યાર્થી ઉમેરો",
  "Student Profile": "વિદ્યાર્થી પ્રોફાઇલ",
  "Edit Student": "વિદ્યાર્થી ફેરફાર",
  "Teacher List": "શિક્ષકોની યાદી",
  "Teachers": "શિક્ષકો",
  "Add Teacher": "શિક્ષક ઉમેરો",
  "Teacher Profile": "શિક્ષક પ્રોફાઇલ",
  "Class Management": "વર્ગ સંચાલન",
  "Batch Management": "બેચ સંચાલન",
  "Attendance Dash.": "હાજરી ડેશબોર્ડ",
  "Attendance Dashboard": "હાજરી ડેશબોર્ડ",
  "Attendance": "હાજરી",
  "Daily Attendance": "દૈનિક હાજરી",
  "Student Attendance": "વિદ્યાર્થી હાજરી",
  "Teacher Attendance": "શિક્ષક હાજરી",
  "Teacher Attendance (Admin)": "શિક્ષક હાજરી (એડમિન)",
  "Mark Attendance": "હાજરી નોંધો",
  "QR Generator": "QR કોડ જનરેટર",
  "QR Attendance": "QR હાજરી",
  "QR Scan": "QR સ્કેન",
  "QR Success": "QR સફળ",
  "QR Error": "QR ભૂલ",
  "Scan Successful": "સ્કેન સફળ થયું",
  "Scan Failed": "સ્કેન નિષ્ફળ ગયું",
  "Exam Dashboard": "પરીક્ષા ડેશબોર્ડ",
  "Examinations": "પરીક્ષાઓ",
  "Create Exam": "પરીક્ષા બનાવો",
  "Subject Management": "વિષય સંચાલન",
  "Marks Entry": "ગુણ નોંધણી",
  "Marksheet": "માર્કશીટ",
  "Student Marksheet": "વિદ્યાર્થી માર્કશીટ",
  "Announcements": "સૂચનાઓ અને એલાન",
  "Recent Announcements": "તાજી સૂચનાઓ",
  "Compose Notice": "સૂચના લખો",
  "Compose Announcement": "સૂચના બનાવો",
  "Reports": "અહેવાલો",
  "Reports & Export": "અહેવાલો અને નિકાસ",
  "Analytics": "વિશ્લેષણ",
  "Analytics Dashboard": "વિશ્લેષણ ડેશબોર્ડ",
  "School Settings": "મદરેસા સેટિંગ્સ",
  "Today's Quran (Teacher)": "આજનો કુરાન વર્ગ (શિક્ષક)",
  "Today's Quran Progress": "આજની કુરાન પ્રગતિ",
  "Today's Quran Sabak": "આજનો કુરાન સબક",
  "Admin Quran Progress": "એડમિન કુરાન પ્રગતિ",
  "My Quran Progress": "મારી કુરાન પ્રગતિ",
  "Quran & Hifz Progress": "કુરાન અને હિફ્ઝ પ્રગતિ",
  "Mark Sabak Entry": "સબક નોંધણી કરો",
  "Fee Dashboard": "ફી ડેશબોર્ડ",
  "Fee Management": "ફી સંચાલન",
  "Collect Fee": "ફી એકત્રિત કરો",
  "Student Fees": "વિદ્યાર્થી ફી",
  "Student Fee Records": "વિદ્યાર્થી ફી રેકોર્ડ્સ",
  "Library Dash.": "પુસ્તકાલય ડેશબોર્ડ",
  "Library Dashboard": "પુસ્તકાલય ડેશબોર્ડ",
  "Library Management": "પુસ્તકાલય સંચાલન",
  "Book Catalog": "પુસ્તકોની યાદી",
  "Issue Book": "પુસ્તક આપો",
  "Return Book": "પુસ્તક પરત લો",
  "Borrowers List": "પુસ્તક લેનારની યાદી",
  "Add Book": "પુસ્તક ઉમેરો",
  "Add New Book": "નવું પુસ્તક ઉમેરો",
  "Teacher Dashboard": "શિક્ષક ડેશબોર્ડ",
  "Teacher Portal": "શિક્ષક પોર્ટલ",
  "Homework": "હોમવર્ક",
  "Teacher Homework": "શિક્ષક હોમવર્ક",
  "Homework Detail": "હોમવર્ક વિગતો",
  "Leave Request": "રજાની અરજી",
  "Parent Dashboard": "વાલી ડેશબોર્ડ",
  "Parent Portal": "વાલી પોર્ટલ",
  "My Child's Portal": "મારા બાળકનું પોર્ટલ",
  "My Attendance": "મારી હાજરી",
  "Timetable": "સમયપત્રક",
  "Weekly Timetable": "સાપ્તાહિક સમયપત્રક",
  "Progress Analytics": "પ્રગતિ વિશ્લેષણ",
  "Notifications": "સૂચનાઓ",
  "Settings": "સેટિંગ્સ",
  "Profile": "પ્રોફાઇલ",
  "Skeleton Loading": "લોડિંગ સ્ક્રીન",
  "Error State": "ભૂલ સ્થિતિ",
  "Loading...": "લોડ થઈ રહ્યું છે...",

  // Roles
  "Administrator": "સંચાલક (Admin)",
  "Principal": "આચાર્ય (Principal)",
  "Teacher": "ઉસ્તાદ / શિક્ષક",
  "Parent / Student": "વાલી / વિદ્યાર્થી",
  "Admin Portal": "સંચાલક પોર્ટલ",
  "Principal Portal": "આચાર્ય પોર્ટલ",

  // Actions & Buttons
  "Save": "સાચવો",
  "Save Changes": "ફેરફારો સાચવો",
  "Save All Marks": "બધા ગુણ સાચવો",
  "Save Progress": "પ્રગતિ સાચવો",
  "Save Entry": "નોંધ સાચવો",
  "Save & Next Student": "સાચવો અને આગળનો વિદ્યાર્થી",
  "Cancel": "રદ કરો",
  "Delete": "કાઢી નાખો",
  "Edit": "ફેરફાર",
  "Edit Profile": "પ્રોફાઇલમાં ફેરફાર",
  "Change Password": "પાસવર્ડ બદલો",
  "Update Phone": "ફોન નંબર અપડેટ કરો",
  "Continue": "આગળ વધો",
  "Get Started": "શરૂ કરો",
  "Skip": "છોડો",
  "Back": "પાછા જાઓ",
  "Go Back": "પાછા જાઓ",
  "Back to Login": "લૉગિન પર પાછા જાઓ",
  "Retry": "ફરી પ્રયાસ કરો",
  "Sign In": "સાઇન ઇન કરો",
  "Signing in...": "સાઇન ઇન થઈ રહ્યું છે...",
  "Sign Out": "સાઇન આઉટ",
  "Submit": "સબમિટ કરો",
  "Search": "શોધો",
  "Filter": "ફિલ્ટર",
  "Clear Filters": "ફિલ્ટર સાફ કરો",
  "Clear all": "બધું સાફ કરો",
  "View All": "બધું જુઓ",
  "View Receipt": "પહોંચ જુઓ",
  "Call": "કૉલ કરો",
  "Call Guardian": "વાલીને કૉલ કરો",
  "Message": "સંદેશ મોકલો",
  "Send Reminder": "યાદ અપાવો",
  "WhatsApp Sent!": "WhatsApp મોકલાઈ ગયું!",
  "Print": "પ્રિન્ટ કરો",
  "Print Receipt": "પહોંચ પ્રિન્ટ કરો",
  "Download": "ડાઉનલોડ કરો",
  "Share": "શેર કરો",
  "Scan QR to Login": "લૉગિન માટે QR સ્કેન કરો",
  "Verify & Continue": "ચકાસો અને આગળ વધો",
  "Verify & Proceed": "ચકાસો અને આગળ વધો",
  "Resend OTP": "OTP ફરી મોકલો",
  "Quick Actions": "ઝડપી ક્રિયાઓ",
  "Generate QR": "QR કોડ બનાવો",
  "Scan QR": "QR સ્કેન કરો",
  "Mark Sabak": "સબક નોંધણી",
  "Fee Actions": "ફી ક્રિયાઓ",
  "Reminders": "યાદ અપાવો",
  "Recent Collections": "તાજેતરની વસૂલાત",
  "Record Fee Payment": "ફી ચુકવણી નોંધણી",
  "Record Payment & Issue Receipt": "ચુકવણી નોંધો અને પહોંચ આપો",
  "Fee Payment Recorded!": "ફી ચુકવણી નોંધાઈ ગઈ!",

  // Common Headers & Sections
  "Weekly Attendance": "સાપ્તાહિક હાજરી",
  "Monthly Attendance": "માસિક હાજરી",
  "Today's Schedule": "આજનું સમયપત્રક",
  "Today's Classes": "આજના વર્ગો",
  "Performance Radar": "પ્રદર્શન રડાર",
  "Subject Average Scores": "વિષયવાર સરેરાશ ગુણ",
  "Madrasa Information": "મદરેસાની માહિતી",
  "Shift Timings": "શિફ્ટનો સમય",
  "Shift": "શિફ્ટ",
  "Morning Shift": "સવારની શિફ્ટ",
  "Afternoon Shift": "બપોરની શિફ્ટ",
  "Evening Shift": "સાંજની શિફ્ટ",
  "Morning": "સવાર",
  "Afternoon": "બપોર",
  "Evening": "સાંજ",
  "Aftn.": "બપોર",
  "Eve.": "સાંજ",
  "Active": "સક્રિય",
  "Inactive": "નિષ્ક્રિય",
  "This Week": "આ અઠવાડિયે",
  "This Month": "આ મહિને",
  "Today": "આજે",
  "Yesterday": "ગઈકાલે",
  "Class-wise Breakdown": "વર્ગવાર વિગતો",
  "Export": "નિકાસ",
  "Recent Transactions": "તાજેતરના વ્યવહારો",

  // Status & Chips
  "All": "બધા",
  "Present": "હાજર",
  "Absent": "ગેરહાજર",
  "Late": "મોડા",
  "Leave": "રજા",
  "Paid": "ચુકવેલ",
  "Pending": "બાકી",
  "Overdue": "મુદત વીતી ગયેલ",
  "Available": "ઉપલબ્ધ",
  "Issued": "આપેલ",
  "Returned": "પરત મળેલ",
  "Completed": "પૂર્ણ થયેલ",
  "In Progress": "ચાલુ છે",

  // Stats & Fields
  "Total Students": "કુલ વિદ્યાર્થીઓ",
  "Total Teachers": "કુલ શિક્ષકો",
  "Total Classes": "કુલ વર્ગો",
  "Present Today": "આજે હાજર",
  "Absent Today": "આજે ગેરહાજર",
  "Fees Collected": "એકત્રિત ફી",
  "Pending Fees": "બાકી ફી",
  "Total Books": "કુલ પુસ્તકો",
  "Issued Books": "આપેલ પુસ્તકો",
  "Overdue Books": "બાકી પુસ્તકો",
  "Available Books": "ઉપલબ્ધ પુસ્તકો",
  "Collected": "એકત્રિત",
  "Attend.": "હાજરી",
  "Classes": "વર્ગો",
  "Batches": "બેચ",
  "Phone": "ફોન",
  "Phone Number": "ફોન નંબર",
  "Password": "પાસવર્ડ",
  "Forgot Password?": "પાસવર્ડ ભૂલી ગયા છો?",
  "Subject": "વિષય",
  "Class": "વર્ગ",
  "Salary": "પગાર",
  "Join Date": "જોડાવાની તારીખ",
  "Date": "તારીખ",
  "Time": "સમય",
  "Status": "સ્થિતિ",
  "Roll": "રોલ નંબર",
  "Roll No": "રોલ નંબર",
  "Roll No.": "રોલ નંબર",
  "Room": "રૂમ / હોલ",
  "Receipt": "પહોંચ",
  "Receipt No": "પહોંચ નંબર",
  "Receipt No:": "પહોંચ નંબર:",
  "Student Name:": "વિદ્યાર્થીનું નામ:",
  "Amount Paid:": "ચુકવેલ રકમ:",
  "Payment Method:": "ચુકવણી પદ્ધતિ:",
  "Amount": "રકમ",
  "Fee": "ફી",
  "Monthly Fee": "માસિક ફી",
  "Monthly Fees": "માસિક ફી",
  "Select Student": "વિદ્યાર્થી પસંદ કરો",
  "Fee Month": "ફી મહિનો",
  "Fee Amount (₹)": "ફી રકમ (₹)",
  "Payment Method": "ચુકવણી પદ્ધતિ",
  "Cash": "રોકડ",
  "UPI / PhonePe": "UPI / PhonePe",
  "Bank Transfer": "બેંક ટ્રાન્સફર",
  "Overview": "ઝાંખી",
  "Results": "પરિણામ",
  "Guardian Information": "વાલીની માહિતી",
  "Guardian": "વાલીનું નામ",
  "Relation": "સંબંધ",
  "Father": "પિતા",
  "Address": "સરનામું",
  "Monthly Trend": "માસિક વલણ",

  // Hifz & Quran Terms
  "Quran": "કુરાન",
  "Quran Para 4–10": "કુરાન સિપારો 4–10",
  "Amma": "અમ્મા પારો (30)",
  "Takhti": "તખ્તી",
  "Qaida 1": "કાયદો 1",
  "Qaida 2": "કાયદો 2",
  "Para 1–3": "પારો 1–3",
  "Current Juz / Para": "વર્તમાન પારો / સિપારો",
  "Current Juz": "વર્તમાન પારો",
  "Current Surah": "ચાલુ સુરહ",
  "Last Completed Ayah": "છેલ્લી પૂર્ણ આયત",
  "Start Ayah": "શરૂઆતની આયત",
  "End Ayah": "અંતિમ આયત",
  "Total Ayahs": "કુલ આયતો",
  "Sabak": "સબક",
  "Sabki": "સબકી (દોર)",
  "Manzil": "મંઝિલ (આમોખ)",
  "Tajweed": "તજવીદ",
  "Recitation": "કિરાઅત",
  "Arabic": "અરબી",
  "Urdu": "ઉર્દૂ",
  "Islamic Studies": "દીનિયાત",
  "Last Quran Position": "કુરાનની છેલ્લી સ્થિતિ",
  "Auto Remembered": "ઓટો યાદ રાખેલ",
  "Select Today's Lesson": "આજનો સબક પસંદ કરો",
  "1. Continue": "1. આગળ વધો",
  "2. Repeat": "2. પુનરાવર્તન",
  "3. Custom": "3. પસંદગી મુજબ",
  "Auto Suggested Today's Lesson": "આજનો આપમેળે સૂચવેલ સબક",
  "Repeated Yesterday's Lesson": "ગઈકાલનો પુનરાવર્તિત સબક",
  "Performance": "પ્રદર્શન ગુણવત્તા",
  "Mistakes / Sabak Quality": "ભૂલો / સબકની ગુણવત્તા",
  "Teacher Notes / Remarks": "શિક્ષકની નોંધ / અભિપ્રાય",
  "Excellent": "ઉત્તમ (Excellent)",
  "Good": "સારું (Good)",
  "Needs Practice": "પ્રેક્ટિસ જરૂરી",

  // Settings & Preferences
  "Account": "ખાતું",
  "Preferences": "પસંદગીઓ",
  "System": "સિસ્ટમ",
  "Dark Mode": "ડાર્ક મોડ",
  "Push Notifications": "પુશ સૂચનાઓ",
  "SMS Alerts": "SMS ચેતવણીઓ",
  "Language": "ભાષા",
  "Select Language": "ભાષા પસંદ કરો",
  "Privacy & Security": "ગોપનીયતા અને સુરક્ષા",
  "About Markaz Digital": "મરકઝ ડિજિટલ વિશે",
  "Rate the App": "એપને રેટ કરો",
  "Academic Year": "શૈક્ષણિક વર્ષ",
  "Auto SMS Alerts": "ઓટો SMS ચેતવણી",
  "QR Validity": "QR માન્યતા",
  "GPS Radius": "GPS ત્રિજ્યા",
  "Late Mark After": "મોડા નોંધવાનો સમય",

  // Navigation Items
  "Home": "હોમ",
  "Notices": "સૂચનાઓ",
  "More": "વધુ",
  "Exams": "પરીક્ષા",

  // Placeholders
  "Search by name or roll no...": "નામ અથવા રોલ નંબર દ્વારા શોધો...",
  "Search by name, roll, or class...": "નામ, રોલ નંબર અથવા વર્ગ દ્વારા શોધો...",
  "Search books by title, author, or ISBN...": "પુસ્તક શીર્ષક, લેખક અથવા ISBN દ્વારા શોધો...",
  "Search teachers by name or subject...": "શિક્ષકોને નામ અથવા વિષય દ્વારા શોધો...",
  "Search by date or title...": "તારીખ અથવા શીર્ષક દ્વારા શોધો...",
  "Enter your password": "તમારો પાસવર્ડ દાખલ કરો",
  "Enter your phone number": "તમારો ફોન નંબર દાખલ કરો",
  "+91 98765 00000": "+91 98765 00000",

  // Teacher Dashboard & Screens
  "Update Quran Sabak & Lines": "કુરાન સબક અને લીટીઓ અપડેટ કરો",
  "Record daily Sabak, Sabki & Manzil for students": "વિદ્યાર્થીઓ માટે દૈનિક સબક, સબકી અને મંઝિલ નોંધો",
  "Mark My Attendance": "મારી હાજરી નોંધો",
  "Scan QR at madrasa entrance": "મદરેસાના પ્રવેશદ્વારે QR સ્કેન કરો",
  "2 Classes": "2 વર્ગો",
  "Scheduled": "નિયત કરેલ",
  "Assigned": "સોંપાયેલ",
  "This month": "આ મહિને",
  "students enrolled": "વિદ્યાર્થીઓ નોંધાયેલ",
  "View Students": "વિદ્યાર્થીઓ જુઓ",
  "Assign HW": "લેસન આપો",
  "Hall A": "હોલ A",
  "Hall B": "હોલ B",
  "Pending Homework": "બાકી હોમવર્ક",
  "Assign New": "નવું આપો",
  "Due": "અંતિમ તારીખ",
  "Due:": "અંતિમ તારીખ:",
  "Submissions": "જમા થયેલ",
  "Apply for Leave": "રજા માટે અરજી કરો",
  "Attendance Submitted!": "હાજરી સફળતાપૂર્વક સબમિટ થઈ!",
  "Back to Dashboard": "ડેશબોર્ડ પર પાછા જાઓ",
  "Homework Management": "હોમવર્ક સંચાલન",
  "Homework Title": "હોમવર્ક શીર્ષક",
  "Select Class": "વર્ગ પસંદ કરો",
  "Choose class": "વર્ગ પસંદ કરો",
  "Description": "વિગત",
  "Detailed instructions...": "વિગતવાર સૂચનાઓ...",
  "Due Date": "અંતિમ તારીખ",
  "Attach Files": "ફાઇલ જોડો",
  "Upload PDF or Image": "PDF અથવા ફોટો અપલોડ કરો",
  "Assign Homework": "હોમવર્ક સોંપો",
  "View Submissions": "જમા થયેલ જુઓ",
  "Grade": "ગુણ આપો",
  "Sick Leave": "બીમારીની રજા",
  "Casual Leave": "સામાન્ય રજા",
  "Request Submitted": "અરજી સબમિટ થઈ ગઈ",

  // Student / Parent Dashboard & Screens
  "Present Today ✓": "આજે હાજર ✓",
  "Marked present for Morning Shift at 7:05 AM": "સવારે 7:05 વાગ્યે સવારની શિફ્ટ માટે હાજર નોંધાયા",
  "Daily Quran Sabak & Lines": "દૈનિક કુરાન સબક અને લીટીઓ",
  "Details": "વિગતો",
  "Completed Lines in Para 7": "પારા 7 માં પૂર્ણ થયેલ લીટીઓ",
  "Lines": "લીટીઓ",
  "Quran Progress": "કુરાન પ્રગતિ",
  "Sabak & Para lines": "સબક અને પારાની લીટીઓ",
  "Fee Status": "ફી સ્થિતિ",
  "Invoices & Receipts": "ઇનવોઇસ અને પહોંચ",
  "Digital marksheet": "ડિજિટલ માર્કશીટ",
  "Pending tasks": "બાકી કાર્યો",
  "Class schedule": "વર્ગ સમયપત્રક",
  "Latest Notices": "તાજી સૂચનાઓ",
  "View full record": "સંપૂર્ણ રેકોર્ડ જુઓ",
  "Last Exam": "છેલ્લી પરીક્ષા",
  "Submitted": "જમા કરેલ",
  "July 2026": "જુલાઈ 2026",
  "August 2026": "ઓગસ્ટ 2026",
  "September 2026": "સપ્ટેમ્બર 2026",
  "October 2026": "ઓક્ટોબર 2026",
  "Attendance Record": "હાજરી રેકોર્ડ",
  "Present Days": "હાજર દિવસો",
  "Absent Days": "ગેરહાજર દિવસો",
  "Holidays": "રજાઓ",
  "Recent Attendance": "તાજેતરની હાજરી",
  "Class Timetable": "વર્ગ સમયપત્રક",
  "No class scheduled": "કોઈ વર્ગ નિયત નથી",
  "Evening Extra": "સાંજનો વિશેષ વર્ગ",
  "Academic Analytics": "શૈક્ષણિક વિશ્લેષણ",
  "Subject Performance": "વિષયવાર પ્રદર્શન",
  "Mon": "સોમ",
  "Tue": "મંગળ",
  "Wed": "બુધ",
  "Thu": "ગુરુ",
  "Fri": "શુક્ર",
  "Sat": "શનિ",
  "Sun": "રવિ",
  "holiday": "રજા",
  "present": "હાજર",
  "absent": "ગેરહાજર",
  "late": "મોડા",

  // Question-Wise Progress & Evaluation (Admin & Principal)
  "Question-Wise Progress": "પ્રશ્નવાર પ્રગતિ",
  "Question Progress": "પ્રશ્નવાર પ્રગતિ",
  "Question-Wise Progress & Evaluation": "પ્રશ્નવાર પ્રગતિ અને મૂલ્યાંકન",
  "Question-Wise Evaluation": "પ્રશ્નવાર મૂલ્યાંકન",
  "Question Checklist": "પ્રશ્ન ચેકલિસ્ટ",
  "Generated by Admin & Principal": "સંચાલક અને આચાર્ય દ્વારા પ્રમાણિત",
  "Generated by: Administrator & Principal": "જનરેટ કરનાર: સંચાલક અને આચાર્ય",
  "Verified by Principal": "આચાર્ય દ્વારા ચકાસાયેલ",
  "Verified by Admin": "સંચાલક દ્વારા ચકાસાયેલ",
  "Mark as Done": "પૂર્ણ તરીકે ચિહ્નિત કરો",
  "Mark In Progress": "ચાલુ તરીકે ચિહ્નિત કરો",
  "Add Question / Topic": "પ્રશ્ન / વિષય ઉમેરો",
  "Mastered / Done": "પૂર્ણ / માસ્ટર થયેલ",
  "Mastery Rate": "સરેરાશ નિપુણતા દર",
  "Items Done": "પૂર્ણ થયેલ બાબતો",
  "Generate Official PDF Report": "સત્તાવાર PDF અહેવાલ બનાવો",
  "Official Progress Report Generated!": "સત્તાવાર પ્રગતિ અહેવાલ જનરેટ થયો!",
  "Difficulty": "કાઠિન્ય સ્તર",
  "Easy": "સરળ",
  "Medium": "મધ્યમ",
  "Hard": "કઠિન",
  "Pass Rate": "પાસ દર",
  "Weightage": "ગુણ ભાર",
  "Tajweed & Makharij": "તજવીદ અને મખારિજ",
  "Hifz Recitation": "હિફ્ઝ કિરાઅત",
  "Islamic Duas & Sunnah": "ઇસ્લામિક દુઆ અને સુન્નત",
  "Fiqh & Deeniyat": "ફિકહ અને દીનિયાત",
  "Arabic Grammar": "અરબી વ્યાકરણ",
  "Question Details": "પ્રશ્ન વિગતો",
  "Evaluation Criteria": "મૂલ્યાંકન માપદંડ",
  "Class Mastery": "વર્ગ નિપુણતા",

  // Academic Calendar
  "Academic Calendar": "શૈક્ષણિક કેલેન્ડર",
  "Madrasa Academic Calendar": "મદરેસા શૈક્ષણિક કેલેન્ડર",
  "Add New Event": "નવો કાર્યક્રમ ઉમેરો",
  "Add Event": "કાર્યક્રમ ઉમેરો",
  "Event Title": "કાર્યક્રમ શીર્ષક",
  "Event Category": "કાર્યક્રમ વર્ગ",
  "Event Date": "કાર્યક્રમ તારીખ",
  "Islamic Events": "ઇસ્લામિક તહેવારો",
  "Madrasa Events": "મદરેસા કાર્યક્રમો",
  "Exams & Tests": "પરીક્ષાઓ અને કસોટીઓ",
  "Upcoming Events": "આગામી કાર્યક્રમો",
  "Calendar Grid": "કેલેન્ડર ગ્રીડ",
  "Events Timeline": "કાર્યક્રમ સમયરેખા",
  "Event Details": "કાર્યક્રમ વિગતો",
  "All Events": "બધા કાર્યક્રમો",
  "Monthly View": "માસિક દૃશ્ય",
  "Annual Timeline": "વાર્ષિક સમયરેખા",

  // Hifz 3-Term Kaifiyat & Rating System (Sabak, Sabak Para, Daur)
  "Hifz 3-Term Kaifiyat": "હિફ્ઝ 3-સત્ર કૈફિયત",
  "Hifz Kaifiyat": "હિફ્ઝ કૈફિયત",
  "Hifz Progress Report": "હિફ્ઝ પ્રગતિ અહેવાલ",
  "Hifz Kaifiyat & Daur Report": "હિફ્ઝ કૈફિયત અને દૌર અહેવાલ",
  "Sabak (New Lesson)": "સબક (નવો પાઠ)",
  "Sabak Para (Recent Revision)": "સબક પારો (તાજી રિવિઝન)",
  "Daur (Old Revision)": "દૌર (જૂની મંઝિલ રિવિઝન)",
  "Daur / Manzil": "દૌર / મંઝિલ",
  "Sabak Para": "સબક પારો",
  "Daur": "દૌર",
  "Kaifiyat": "કૈફિયત",
  "Kaifiyat & Remarks": "કૈફિયત અને નોંધ",
  "Mistakes (Ghalti)": "ભૂલો (ગલતી)",
  "Atkan (Pauses)": "અટકન (અટકવું)",
  "Tajweed Quality": "તજવીદ ગુણવત્તા",
  "Morning Session (Fajr)": "સવારનું સત્ર (ફજર)",
  "Afternoon Session (Zohr/Asr)": "બપોરનું સત્ર (જોહર/અસર)",
  "Evening Session (Maghrib/Isha)": "સાંજનું સત્ર (મગરીબ/ઇશા)",
  "All 3 Sessions": "બધા 3 સત્રો",
  "3 Sessions Daily (Full Hifz)": "રોજ 3 સત્રો (સંપૂર્ણ હિફ્ઝ)",
  "2 Sessions Daily": "રોજ 2 સત્રો",
  "Mumtaz (Excellent)": "મુમતાઝ (ઉત્કૃષ્ટ)",
  "Jayyid Jiddan (Very Good)": "જય્યિદ જિદ્દન (ખૂબ સરસ)",
  "Jayyid (Good)": "જય્યિદ (સારું)",
  "Maqbool (Fair)": "મકબૂલ (સાધારણ)",
  "Rasib (Needs Repeat)": "રાસિબ (સુધારો જરૂરી)",
  "Generate Official Hifz Report": "સત્તાવાર હિફ્ઝ અહેવાલ જનરેટ કરો",
  "Hifz Progress Report Generated!": "હિફ્ઝ પ્રગતિ અહેવાલ જનરેટ થયો!",
  "Official Hifz Evaluation Record": "સત્તાવાર હિફ્ઝ મૂલ્યાંકન રેકોર્ડ",
  "Hifz Teacher & Principal Certified": "હિફ્ઝ ઉસ્તાદ અને આચાર્ય દ્વારા પ્રમાણિત",
  "Hifz Rating System": "હિફ્ઝ રેટિંગ પ્રણાલી",
  "Portion / Surah": "ભાગ / સુરહ",
  "Lines Recited": "પઠન કરેલ લીટીઓ",
  "Memory & Retention": "યાદશક્તિ અને પુનરાવર્તન",

  // Hifz Progress Diary & Student Dossier
  "Hifz Progress Diary": "હિફ્ઝ પ્રગતિ ડાયરી",
  "Day-by-Day Register": "દિવસવાર રજિસ્ટર",
  "Date of Joining": "જોડાવાની તારીખ",
  "Current Para": "ચાલુ પારો",
  "Para Starting Date": "પારો શરૂ કરવાની તારીખ",
  "Current Ayah": "ચાલુ આયત",
  "Teacher Name": "ઉસ્તાદનું નામ",
  "Completed Paras": "પૂર્ણ થયેલ પારાઓ",
  "Target Completion": "લક્ષિત પૂર્ણાહુતિ",
  "Table Register View": "કોષ્ટક રજિસ્ટર દૃશ્ય",
  "Daily Cards View": "દૈનિક કાર્ડ્સ દૃશ્ય",
  "Total Mistakes": "કુલ ભૂલો",
  "Day Rating": "દિવસનું રેટિંગ",
  "Teacher Signature": "ઉસ્તાદની સહી",
  "Add Day Entry": "નવો દિવસ ઉમેરો",
  "Print Diary": "ડાયરી પ્રિન્ટ કરો",
  "Daily Progress Diary": "દૈનિક પ્રગતિ ડાયરી",

  // Madrasa Annual Result & Grading Card
  "Annual Result": "વાર્ષિક રીઝલ્ટ",
  "Grading System": "ગ્રેડિંગ સિસ્ટમ",
  "Marks Range": "ટકા રેન્જ",
  "Grade Rank": "દરજ્જો",
  "Misali": "મિસાલી",
  "Aala": "આલા",
  "Darmiyani Unchi": "દરમિયાની ઊંચી",
  "Darmiyani": "દરમિયાની",
  "Adna": "અદના",
  "Napas": "નાપાસ",
  "Pass": "પાસ",
  "Fail": "નાપાસ",
  "Max Marks": "કુલ ગુણ",
  "Obtained Marks": "મેળવેલ ગુણ",
  "Class Strength": "ક્લાસની કુલ સંખ્યા",
  "Passed Rank": "પાસ નં.",
  "Teacher Remark": "ઉસ્તાદની નોંધ",
  "Teacher Sign": "ઉસ્તાદની સહી",
  "Parent Sign": "વાલીની સહી",
  "Digital Marksheet": "વાર્ષિક રીઝલ્ટ પત્રક",
  "Enter Marks": "ગુણ દાખલ કરો",
  "Save Marks": "ગુણ સાચવો",

  // Messages & Dialogs
  "Welcome Back": "પુનઃ સ્વાગત છે",
  "Sign in to Markaz Digital": "મરકઝ ડિજિટલમાં સાઇન ઇન કરો",
  "Choose Your Role to Continue": "ચાલુ રાખવા માટે તમારી ભૂમિકા પસંદ કરો",
  "By continuing you agree to our Terms & Privacy Policy": "આગળ વધીને તમે નિયમો અને ગોપનીયતા નીતિ સાથે સંમત થાઓ છો",
  "No students found": "કોઈ વિદ્યાર્થી મળ્યા નથી",
  "Try adjusting your search or filters": "તમારી શોધ અથવા ફિલ્ટર્સ બદલીને પ્રયાસ કરો",
  "No teachers found": "કોઈ શિક્ષક મળ્યા નથી",
  "No books found": "કોઈ પુસ્તક મળ્યા નથી",
  "All caught up!": "બધું અદ્યતન છે!",
  "You have no notifications at this time.": "આ સમયે તમારી પાસે કોઈ સૂચના નથી.",
  "Connection Error": "કનેક્શન ભૂલ",
  "Unable to connect to the server. Please check your internet connection and try again.": "સર્વર સાથે કનેક્ટ થઈ શક્યું નથી. કૃપા કરીને ઇન્ટરનેટ કનેક્શન તપાસો."
};

// Case-insensitive lookup map
const gujaratiLowerMap: Record<string, string> = {};
Object.entries(gujaratiDictionary).forEach(([k, v]) => {
  gujaratiLowerMap[k.toLowerCase()] = v;
});

/**
 * Universal text translator for any key or string
 */
export function translateText(keyOrText: string, lang: Language): string {
  if (!keyOrText || typeof keyOrText !== "string") return "";

  // 1. Check if it is a semantic key
  if (keyTranslations[keyOrText]) {
    return keyTranslations[keyOrText][lang];
  }

  // If in English, return text directly
  if (lang === "en") {
    return keyOrText;
  }

  // 2. Direct dictionary lookup for Gujarati
  if (gujaratiDictionary[keyOrText]) {
    return gujaratiDictionary[keyOrText];
  }

  const trimmed = keyOrText.trim();
  if (gujaratiDictionary[trimmed]) {
    return gujaratiDictionary[trimmed];
  }

  // 3. Lowercase lookup
  const lower = trimmed.toLowerCase();
  if (gujaratiLowerMap[lower]) {
    return gujaratiLowerMap[lower];
  }

  // 4. Count pattern: e.g. "Students (8)" -> "વિદ્યાર્થીઓ (8)"
  const parenMatch = trimmed.match(/^(.+?)\s*(\(\d+\))$/);
  if (parenMatch) {
    const base = parenMatch[1].trim();
    const count = parenMatch[2];
    const trans = gujaratiDictionary[base] || gujaratiLowerMap[base.toLowerCase()];
    if (trans) return `${trans} ${count}`;
  }

  // 5. "X students found" -> "X વિદ્યાર્થીઓ મળ્યા"
  const studentFoundMatch = trimmed.match(/^(\d+)\s+students\s+found$/i);
  if (studentFoundMatch) {
    return `${studentFoundMatch[1]} વિદ્યાર્થીઓ મળ્યા`;
  }

  // 6. "X books found" -> "X પુસ્તકો મળ્યા"
  const booksFoundMatch = trimmed.match(/^(\d+)\s+books\s+found$/i);
  if (booksFoundMatch) {
    return `${booksFoundMatch[1]} પુસ્તકો મળ્યા`;
  }

  // 7. "X% present" -> "X% હાજર"
  const presentPctMatch = trimmed.match(/^(\d+)%\s+present$/i);
  if (presentPctMatch) {
    return `${presentPctMatch[1]}% હાજર`;
  }

  // 8. "X students enrolled" -> "X વિદ્યાર્થીઓ નોંધાયેલ"
  const enrolledMatch = trimmed.match(/^(\d+)\s+students\s+enrolled$/i);
  if (enrolledMatch) {
    return `${enrolledMatch[1]} વિદ્યાર્થીઓ નોંધાયેલ`;
  }

  // 9. "Due: X" -> "અંતિમ તારીખ: X"
  if (trimmed.startsWith("Due:")) {
    return trimmed.replace("Due:", "અંતિમ તારીખ:");
  }

  // 10. "Completed Lines in Para X"
  const paraLinesMatch = trimmed.match(/^Completed Lines in Para\s*(\d+)$/i);
  if (paraLinesMatch) {
    return `પારા ${paraLinesMatch[1]} માં પૂર્ણ થયેલ લીટીઓ`;
  }

  // 11. "Fee:" replacement
  if (trimmed.includes("Fee:")) {
    return trimmed.replace("Fee:", "ફી:");
  }

  return keyOrText;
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
      <div className={`inline-flex items-center rounded-full p-0.5 border transition-all ${
        variant === "glass" 
          ? "bg-black/35 backdrop-blur-md border-white/20 text-white shadow-md" 
          : "bg-muted/90 border-border text-foreground shadow-xs"
      } ${className}`}>
        <button
          type="button"
          onClick={(e) => { e.stopPropagation(); setLanguage("en"); }}
          className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold transition-all ${
            language === "en"
              ? "bg-amber-400 text-slate-900 shadow-sm font-extrabold"
              : "opacity-75 hover:opacity-100 text-inherit"
          }`}
        >
          EN
        </button>
        <button
          type="button"
          onClick={(e) => { e.stopPropagation(); setLanguage("gu"); }}
          className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold transition-all ${
            language === "gu"
              ? "bg-amber-400 text-slate-900 shadow-sm font-extrabold"
              : "opacity-75 hover:opacity-100 text-inherit"
          }`}
        >
          ગુજરાતી
        </button>
      </div>
    );
  }

  return (
    <div className={`flex items-center gap-1.5 p-1 rounded-2xl border transition-all ${
      variant === "glass"
        ? "bg-white/10 backdrop-blur-md border-white/20 text-white shadow-lg"
        : "bg-card border-border shadow-sm text-foreground"
    } ${className}`}>
      <div className="flex items-center gap-1 pl-2 pr-1 opacity-80">
        <Globe size={14} />
        <span className="text-[10px] font-bold uppercase tracking-wider">Lang:</span>
      </div>
      <div className="flex items-center rounded-xl p-0.5 bg-black/10 dark:bg-white/10">
        <button
          type="button"
          onClick={(e) => { e.stopPropagation(); setLanguage("en"); }}
          className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${
            language === "en"
              ? "bg-white dark:bg-gray-800 text-foreground font-bold shadow-sm"
              : "opacity-75 hover:opacity-100"
          }`}
        >
          English
        </button>
        <button
          type="button"
          onClick={(e) => { e.stopPropagation(); setLanguage("gu"); }}
          className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${
            language === "gu"
              ? "bg-amber-400 text-slate-900 font-bold shadow-sm"
              : "opacity-75 hover:opacity-100"
          }`}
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
                className={`w-full flex items-center justify-between p-4 rounded-2xl border transition-all ${
                  isSelected
                    ? "bg-primary/10 border-primary shadow-sm"
                    : "bg-card border-border hover:bg-muted/50"
                }`}
              >
                <div className="text-left">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-foreground text-sm">{opt.native}</span>
                    <span className="text-xs text-muted-foreground">({opt.title})</span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-0.5">{opt.desc}</p>
                </div>
                <div
                  className={`w-6 h-6 rounded-full flex items-center justify-center border transition-colors ${
                    isSelected ? "bg-primary border-primary text-white" : "border-border bg-card"
                  }`}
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
