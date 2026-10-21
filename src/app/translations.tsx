import React, { createContext, useContext, useState, useEffect } from "react";
import { Globe, Check } from "lucide-react";

export type Language = "en" | "gu";

/**
 * Key-based semantic translations for UI components
 */
export const keyTranslations: Record<string, { en: string; gu: string }> = {
  // App branding
  appName: { en: "Markaz Maktab", gu: "મરકઝ મક્તબ" },
  appSubtitle: { en: "Maktab Management System", gu: "મક્તબ મેનેજમેન્ટ સિસ્ટમ" },
  poweredBy: { en: "Powered by Supabase", gu: "સુપાબેઝ દ્વારા સંચાલિત" },
  allScreens: { en: "All Screens", gu: "બધા સ્ક્રીન" },

  // First page / Splash / Onboarding / Welcome
  skip: { en: "Skip", gu: "છોડો" },
  continue: { en: "Continue", gu: "આગળ વધો" },
  getStarted: { en: "Get Started", gu: "શરૂ કરો" },
  welcomeBack: { en: "Welcome Back", gu: "પુનઃ સ્વાગત છે" },
  signInToMarkaz: { en: "Sign in to Markaz Maktab", gu: "મરકઝ મક્તબમાં સાઇન ઇન કરો" },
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
  principalRole: { en: "Principal", gu: "આચાર્ય" },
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
  aboutMarkaz: { en: "About Markaz Maktab", gu: "મરકઝ મક્તબ વિશે" },
  privacySecurity: { en: "Privacy & Security", gu: "ગોપનીયતા અને સુરક્ષા" },
  schoolSettings: { en: "School Settings", gu: "શાળા સેટિંગ્સ" },
  rateApp: { en: "Rate the App", gu: "એપને રેટ કરો" },
  signOut: { en: "Sign Out", gu: "સાઇન આઉટ" },
};

/**
 * Universal Gujarati Dictionary covering all strings across every page
 */
export const gujaratiDictionary: Record<string, string> = {
  "Markaz Maktab": "મરકઝ મક્તબ",
  "Maktab Management System": "મક્તબ મેનેજમેન્ટ સિસ્ટમ",
  "About Markaz Maktab": "મરકઝ મક્તબ વિશે",
  "Sign in to Markaz Maktab": "મરકઝ મક્તબમાં સાઇન ઇન કરો",
  "Custom Categories": "કસ્ટમ કેટેગરીઝ",
  "Holiday Categories": "રજાઓની કેટેગરીઝ",
  "Manage Holiday Categories": "રજાઓની કેટેગરી વ્યવસ્થાપન",
  "Manage Categories": "કેટેગરી મેનેજ કરો",
  "All Holidays": "બધી રજાઓ",
  "Holiday / Vacation": "રજા / વેકેશન",
  "Academic / Event": "શૈક્ષણિક / કાર્યક્રમ",
  "Create New Category": "નવી કેટેગરી બનાવો",
  "Category Name": "કેટેગરીનું નામ",
  "Select Color Badge": "કલર બેજ પસંદ કરો",
  "General Holidays": "સામાન્ય રજાઓ",
  "Ramadan & Eid Holidays": "રમઝાન અને ઈદની રજાઓ",
  "Vacation / Break": "વેકેશન / સત્ર વિરામ",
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
  "All Classes": "બધા વર્ગ",
  "All Batches": "બધી બેચ",
  "Filter by Class": "વર્ગ અનુસાર ફિલ્ટર",
  "Filter by Batch": "બેચ અનુસાર ફિલ્ટર",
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
  "Administrator": "સંચાલક",
  "Teacher": "શિક્ષક",
  "Parent / Student": "વાલી / વિદ્યાર્થી",
  "Admin Portal": "સંચાલક પોર્ટલ",
  "Principal Portal": "આચાર્ય પોર્ટલ",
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
  "All": "બધા",
  "Present": "હાજર",
  "Absent": "ગેરહાજર",
  "Late": "મોડા",
  "Leave": "રજા",
  "Paid": "ચુકવેલ",
  "Pending": "બાકી",
  "Overdue": "મુદત વીતેલ",
  "Available": "ઉપલબ્ધ",
  "Issued": "આપેલ",
  "Returned": "પરત મળેલ",
  "Completed": "પૂર્ણ થયેલ",
  "In Progress": "ચાલુ છે",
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
  "Batches": "બેચો",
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
  "UPI / PhonePe": "યુપીઆઈ / ફોનપે",
  "Bank Transfer": "બેંક ટ્રાન્સફર",
  "Overview": "ઝાંખી",
  "Results": "પરિણામ",
  "Guardian Information": "વાલીની માહિતી",
  "Guardian": "વાલીનું નામ",
  "Relation": "સંબંધ",
  "Father": "પિતા",
  "Address": "સરનામું",
  "Monthly Trend": "માસિક વલણ",
  "Quran": "કુરાન",
  "Quran Para 4–10": "કુરાન પારો ૪–૧૦",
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
  "Sabki": "સબકી",
  "Manzil": "મંઝિલ",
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
  "Excellent": "ઉત્કૃષ્ટ",
  "Good": "સારું",
  "Needs Practice": "પ્રેક્ટિસ જરૂરી",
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
  "Home": "હોમ",
  "Notices": "સૂચનાઓ",
  "More": "વધુ",
  "Exams": "પરીક્ષા",
  "Search by name or roll no...": "નામ અથવા રોલ નંબર દ્વારા શોધો...",
  "Search by name, roll, or class...": "નામ, રોલ નંબર અથવા વર્ગ દ્વારા શોધો...",
  "Search books by title, author, or ISBN...": "પુસ્તક શીર્ષક, લેખક અથવા ISBN દ્વારા શોધો...",
  "Search teachers by name or subject...": "શિક્ષકોને નામ અથવા વિષય દ્વારા શોધો...",
  "Search by date or title...": "તારીખ અથવા શીર્ષક દ્વારા શોધો...",
  "Enter your password": "તમારો પાસવર્ડ દાખલ કરો",
  "Enter your phone number": "તમારો ફોન નંબર દાખલ કરો",
  "+91 98765 00000": "+91 98765 00000",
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
  "Due": "અંતિમ મુદત",
  "Due:": "અંતિમ તારીખ:",
  "Submissions": "જમા થયેલ",
  "Apply for Leave": "રજા માટે અરજી કરો",
  "Attendance Submitted!": "હાજરી સફળતાપૂર્વક સબમિટ થઈ!",
  "Back to Dashboard": "ડેશબોર્ડ પર પાછા જાઓ",
  "Homework Management": "હોમવર્ક સંચાલન",
  "Homework Title": "હોમવર્ક શીર્ષક",
  "Select Class": "વર્ગ પસંદ કરો",
  "Select Batch": "બેચ પસંદ કરો",
  "Select Name": "વિદ્યાર્થીનું નામ પસંદ કરો",
  "Choose class": "વર્ગ પસંદ કરો",
  "Description": "વિગત",
  "Detailed instructions...": "વિગતવાર સૂચનાઓ...",
  "Due Date": "અંતિમ તારીખ",
  "Attach Files": "ફાઇલ જોડો",
  "Upload PDF or Image": "PDF અથવા ફોટો અપલોડ કરો",
  "Assign Homework": "હોમવર્ક સોંપો",
  "View Submissions": "જમા થયેલ જુઓ",
  "Grade": "ગ્રેડ",
  "Sick Leave": "બીમારીની રજા",
  "Casual Leave": "સામાન્ય રજા",
  "Request Submitted": "અરજી સબમિટ થઈ ગઈ",
  "Present Today ✓": "આજે હાજર ✓",
  "Marked present for Morning Shift at 7:05 AM": "સવારે ૭:૦૫ વાગ્યે સવારની શિફ્ટ માટે હાજર નોંધાયા",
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
  "Unable to connect to the server. Please check your internet connection and try again.": "સર્વર સાથે કનેક્ટ થઈ શક્યું નથી. કૃપા કરીને ઇન્ટરનેટ કનેક્શન તપાસો.",
  "Ahmed Bilal": "અહેમદ બિલાલ",
  "Fatimah Siddiqui": "ફાતિમા સિદ્દીકી",
  "Umar Farooq": "ઉમર ફારૂક",
  "Zainab Khalid": "ઝૈનબ ખાલિદ",
  "Hassan Raza": "હસન રઝા",
  "Maryam Anwar": "મરિયમ અનવર",
  "Ibrahim Yusuf": "ઇબ્રાહીમ યુસુફ",
  "Khadijah Omar": "ખદીજા ઓમર",
  "Muhammad Bilal": "મુહમ્મદ બિલાલ",
  "Abdul Siddiqui": "અબ્દુલ સિદ્દીકી",
  "Farooq Ahmed": "ફારૂક અહેમદ",
  "Khalid Mahmood": "ખાલિદ મહેમૂદ",
  "Raza Ali": "રઝા અલી",
  "Anwar Hussain": "અનવર હુસૈન",
  "Yusuf Ali": "યુસુફ અલી",
  "Omar Farhan": "ઓમર ફરહાન",
  "Qari Saeed Ahmed": "કારી સઈદ અહેમદ",
  "Qari Saeed": "કારી સઈદ",
  "Hafiz Tariq Mehmood": "હાફિઝ તારિક મહેમૂદ",
  "Hafiz Tariq": "હાફિઝ તારિક",
  "Maulana Zubair Hussain": "મૌલાના ઝુબૈર હુસૈન",
  "Maulana Zubair": "મૌલાના ઝુબૈર",
  "Ustad Bilal Khan": "ઉસ્તાદ બિલાલ ખાન",
  "Ustad Bilal": "ઉસ્તાદ બિલાલ",
  "Qari Noman Farooqi": "કારી નોમાન ફારૂકી",
  "Qari Noman": "કારી નોમાન",
  "Mufti Salman": "મુફ્તી સલમાન",
  "Principal Maulana Zubair": "આચાર્ય મૌલાના ઝુબૈર",
  "Mufti Salman (Administrator)": "મુફ્તી સલમાન (સંચાલક)",
  "Supervised by Maulana Zubair": "મૌલાના ઝુબૈરની દેખરેખ હેઠળ",
  "Supervised by Qari Saeed": "કારી સઈદની દેખરેખ હેઠળ",
  "Assigned by Mufti Salman": "મુફ્તી સલમાન દ્વારા સોંપાયેલ",
  "Approved by Principal": "આચાર્ય દ્વારા મંજૂર",
  "Eid-ul-Adha Holiday Notice": "ઈદ-ઉલ-અઝહા રજાની સૂચના",
  "Madrasa will remain closed from 15th to 20th June on account of Eid-ul-Adha. All classes resume on 21st June InshaAllah.": "ઈદ-ઉલ-અઝહા નિમિત્તે ૧૫ થી ૨૦ જૂન સુધી મદરેસા બંધ રહેશે. ૨૧ જૂને તમામ વર્ગો ફરી શરૂ થશે ઇન્શાઅલ્લાહ.",
  "Annual Quran Recitation Competition": "વાર્ષિક કુરાન કિરાઅત સ્પર્ધા",
  "Annual competition will be held on 30th June. All students are encouraged to participate. Registration closes on 25th June.": "વાર્ષિક સ્પર્ધા ૩૦ જૂને યોજાશે. તમામ વિદ્યાર્થીઓને ભાગ લેવા પ્રોત્સાહિત કરવામાં આવે છે. રજિસ્ટ્રેશન ૨૫ જૂને બંધ થશે.",
  "Parent-Teacher Meeting": "વાલી-શિક્ષક બેઠક",
  "Monthly PTM scheduled for this Saturday at 10:00 AM. Parents are requested to bring ward's progress card.": "આ શનિવારે સવારે ૧૦:૦૦ વાગ્યે માસિક વાલી-શિક્ષક બેઠક નક્કી કરવામાં આવી છે. વાલીઓને બાળકની પ્રગતિ પત્રિકા લાવવા વિનંતી છે.",
  "New Shift Timings": "નવા શિફ્ટ સમય",
  "Evening extra classes timing updated to 7:30 PM – 9:30 PM effective immediately.": "સાંજના વધારાના વર્ગોનો સમય તાત્કાલિક અસરથી સાંજે ૭:૩૦ થી ૯:૩૦ કરવામાં આવ્યો છે.",
  "Fee Collection Reminder": "ફી વસૂલાત સ્મૃતિપત્ર",
  "Monthly fees for August are now due. Please submit by 10th August to avoid late charges.": "ઓગસ્ટ મહિનાની માસિક ફી બાકી છે. વધારાના ચાર્જથી બચવા ૧૦ ઓગસ્ટ સુધીમાં જમા કરાવો.",
  "2 hours ago": "૨ કલાક પહેલા",
  "3 days ago": "૩ દિવસ પહેલા",
  "1 week ago": "૧ અઠવાડિયા પહેલા",
  "2 weeks ago": "૨ અઠવાડિયા પહેલા",
  "10 min ago": "૧૦ મિનિટ પહેલા",
  "event": "કાર્યક્રમ",
  "meeting": "બેઠક",
  "info": "માહિતી",
  "Surah Al-Baqarah – Verses 1–10": "સુરહ અલ-બકરહ – આયતો ૧–૧૦",
  "Read and memorize verses 1 to 10 with proper tajweed. Practice at least 3 times before submission.": "યોગ્ય તજવીદ સાથે ૧ થી ૧૦ આયતો વાંચો અને યાદ કરો. સબમિટ કરતા પહેલા ઓછામાં ઓછી ૩ વખત પ્રેક્ટિસ કરો.",
  "Tajweed Rules – Ikhfa & Idgham": "તજવીદ નિયમો – ઇખ્ફા અને ઇદગામ",
  "Complete the worksheet on Ikhfa rules. Write 5 examples for each rule.": "ઇખ્ફા નિયમો પર વર્કશીટ પૂર્ણ કરો. દરેક નિયમ માટે ૫ ઉદાહરણો લખો.",
  "Arabic Vocabulary – Chapter 5": "અરબી શબ્દભંડોળ – પ્રકરણ ૫",
  "Learn all 30 words from Chapter 5. Write each word 5 times.": "પ્રકરણ ૫ માંથી તમામ ૩૦ શબ્દો શીખો. દરેક શબ્દ ૫ વખત લખો.",
  "Qaida Practice Sheet": "કાયદો પ્રેક્ટિસ શીટ",
  "Complete all exercises on pages 12–15 of the Qaida book.": "કાયદા પુસ્તકના પાના ૧૨–૧૫ પરના તમામ સ્વાધ્યાય પૂર્ણ કરો.",
  "Tomorrow": "આવતીકાલે",
  "3 Aug": "૩ ઓગસ્ટ",
  "5 Aug": "૫ ઓગસ્ટ",
  "Arabic Single & Compound Letters Recognition (Huroof-e-Mufradat & Murakkabat)": "અરબી એકલા અને સંયુક્ત અક્ષરોની ઓળખ (હુરુફે મુફ્રદાત અને મુરક્કબાત)",
  "Makharij of Throat Letters (Halqi: ء ه ع ح غ خ) with Vocal Practice": "ગળાના અક્ષરોના મખારિજ (હલકી: ء ه ع ح غ خ) અવાજની પ્રેક્ટિસ સાથે",
  "Rules of Noon Sakin & Tanween – Izhar & Idgham with Practical Verses": "નૂને સાકિન અને તન્વીનના નિયમો – ઇઝહાર અને ઇદગામ વ્યવહારુ આયતો સાથે",
  "Rules of Iqlab & Ikhfa with Sound Nasalization (Ghunnah)": "ઇકલાબ અને ઇખ્ફાના નિયમો ગુન્નાહ (નાકના અવાજ) સાથે",
  "Surah Al-Fatiha Memorization & Word-by-Word Tajweed Verification": "સુરહ અલ-ફાતિહા હિફ્ઝ અને શબ્દવાર તજવીદ ચકાસણી",
  "Surah An-Nas to Al-Fil (Last 10 Surahs) Fluent Memorization": "સુરહ અન્-નાસ થી અલ-ફીલ (છેલ્લી ૧૦ સુરતો) અસ્ખલિત હિફ્ઝ",
  "Essential Daily Sunnah Duas (Meals, Sleep, Awakening, Masjid Entry)": "રોજિંદી જરૂરી સુન્નત દુઆઓ (જમતી વખતે, સૂતી વખતે, જાગતી વખતે, મસ્જિદ પ્રવેશ)",
  "Step-by-Step Practical Demonstration of Wudu (Faraidh & Sunan)": "વુઝુનું તબક્કાવાર પ્રાયોગિક નિદર્શન (ફરાયઝ અને સુન્નત)",
  "Demonstration of 5 Daily Prayers (Salah Movements & Rakat Count)": "૫ દૈનિક નમાઝનું પ્રાયોગિક નિદર્શન (નમાઝના અરકાન અને રકાત ગણતરી)",
  "Rules of Waqf (Stopping Signs) & Madd in Para 4–10 Recitation": "પારા ૪–૧૦ તિલાવતમાં વક્ફ (અટકવાના ચિહ્નો) અને મદના નિયમો",
  "Basic Arabic Pronouns & Gender Vocabulary (Haza, Hazihi, Huwa, Hiya)": "મૂળભૂત અરબી સર્વનામો અને લિંગ શબ્દભંડોળ (હાઝા, હાઝિહી, હુવા, હિયા)",
  "Ayat-ul-Kursi Memorization with Meaning & Virtues Overview": "આયતુલ કુર્સી હિફ્ઝ અર્થ અને ફઝીલતની ઝાંખી સાથે",
  "Scheduled for Term 2": "સત્ર ૨ માટે નિર્ધારિત",
  "Term 1 Final Written & Oral Examinations": "સત્ર ૧ અંતિમ લેખિત અને મૌખિક પરીક્ષાઓ",
  "Comprehensive mid-year testing covering Quran, Tajweed, Fiqh, and Arabic grammar.": "કુરાન, તજવીદ, ફિકહ અને અરબી વ્યાકરણને આવરી લેતી વ્યાપક છમાસિક પરીક્ષા.",
  "Milad-un-Nabi (PBUH) Celebration & Seerah Jalsa": "મિલાદ-ઉન-નબી (સ.અ.વ.) ઉજવણી અને સીરત જલસો",
  "Annual Seerah seminar with guest scholars, student speeches, and prize distributions.": "મહેમાન વિદ્વાનો, વિદ્યાર્થીઓના ભાષણો અને ઇનામ વિતરણ સાથે વાર્ષિક સીરત પરિસંવાદ.",
  "Madrasa Mid-Term Term Break & Holidays": "મદરેસા મિડ-ટર્મ વેકેશન અને રજાઓ",
  "Term vacation for students and staff. Hostels remain open with limited kitchen staff.": "વિદ્યાર્થીઓ અને સ્ટાફ માટે સત્રની રજાઓ. છાત્રાલય મર્યાદિત સુવિધા સાથે ખુલ્લું રહેશે.",
  "Annual Inter-Madrasa Quran Hifz Competition": "વાર્ષિક આંતર-મદરેસા કુરાન હિફ્ઝ સ્પર્ધા",
  "Students from 12 partner institutions participate across Hifz, Nazira, and Qira'at categories.": "૧૨ સંલગ્ન સંસ્થાઓના વિદ્યાર્થીઓ હિફ્ઝ, નાઝિરા અને કિરાઅત શ્રેણીઓમાં ભાગ લે છે.",
  "Quarterly Parent-Teacher Conference (PTM)": "ત્રિમાસિક વાલી-શિક્ષક બેઠક (PTM)",
  "Discussion of Term 1 results, Kaifiyat diary inspection, and student behavioral assessment.": "સત્ર ૧ ના પરિણામોની ચર્ચા, કૈફિયત ડાયરી નિરીક્ષણ અને વિદ્યાર્થીના વર્તનનું મૂલ્યાંકન.",
  "Ramadan Mubarak Special Schedule Begins": "રમઝાન મુબારક વિશેષ સમયપત્રક શરૂ",
  "Adjusted class timings for Taraweeh, Tahajjud, and intensive revision sessions.": "તરાવીહ, તહજ્જુદ અને સઘન રિવિઝન સત્રો માટે વર્ગ સમયમાં ફેરફાર.",
  "Shab-e-Barat Special Night Prayers & Dars": "શબે બારાત વિશેષ રાત્રિ ઇબાદત અને દર્શ",
  "Commemoration of Laylatul Bara'ah with collective du'a, Quran recitation, and morning fast.": "સામૂહિક દુઆ, કુરાન તિલાવત અને સવારના રોઝા સાથે લયલાતુલ બરાઅતની ઇબાદત.",
  "Eid-ul-Fitr Madrasa Annual Holidays": "ઈદ-ઉલ-ફિત્ર મદરેસા વાર્ષિક રજાઓ",
  "Annual post-Ramadan holiday recess. Classes will resume after Shawwal 6 fasts.": "રમઝાન પછીનું વાર્ષિક વેકેશન. શવ્વાલના ૬ રોઝા પછી વર્ગો ફરી શરૂ થશે.",
  "Main Assembly Hall": "મુખ્ય પ્રાર્થના હોલ",
  "Madrasa Auditorium": "મદરેસા ઓડિટોરિયમ",
  "All Campus": "સમગ્ર કેમ્પસ",
  "Exam Halls A & B": "પરીક્ષા હોલ A અને B",
  "Classrooms & Library": "વર્ગખંડો અને પુસ્તકાલય",
  "Central Masjid": "સેન્ટ્રલ મસ્જિદ",
  "Sahih al-Bukhari (Vol 2)": "સહીહ અલ-બુખારી (ભાગ ૨)",
  "Al-Hidayah (Vol 1)": "અલ-હિદાયાહ (ભાગ ૧)",
  "Seerat Ibn Hisham": "સીરત ઇબ્ને હિશામ",
  "Tafsir Ibn Kathir (Vol 3)": "તફસીર ઇબ્ને કસીર (ભાગ ૩)",
  "Riyad us-Saliheen": "રિયાઝુસ સાલિહીન",
  "Sunan Abi Dawud": "સુનન અબી દાઉદ",
  "Student (MD-001)": "વિદ્યાર્થી (MD-૦૦૧)",
  "Student (MD-003)": "વિદ્યાર્થી (MD-૦૦૩)",
  "Forgot your password?": "તમારો પાસવર્ડ ભૂલી ગયા છો?",
  "Enter your registered phone number. We'll send a 6-digit OTP to reset your password.": "તમારો નોંધાયેલ ફોન નંબર દાખલ કરો. પાસવર્ડ રીસેટ કરવા માટે અમે ૬-અંકનો OTP મોકલીશું.",
  "OTP sent to your registered number!": "તમારા નોંધાયેલ નંબર પર OTP મોકલવામાં આવ્યો છે!",
  "We sent a 6-digit verification code to": "અમે ૬-અંકનો ચકાસણી કોડ આ નંબર પર મોકલ્યો છે",
  "Your password has been successfully reset. You can now sign in with your new password.": "તમારો પાસવર્ડ સફળતાપૂર્વક બદલાઈ ગયો છે. હવે તમે તમારા નવા પાસવર્ડથી સાઇન ઇન કરી શકો છો.",
  "Student Registered!": "વિદ્યાર્થી નોંધાઈ ગયા!",
  "Ahmed Bilal has been successfully enrolled. Login credentials sent to guardian's phone.": "અહેમદ બિલાલ સફળતાપૂર્વક પ્રવેશ પામ્યા છે. લૉગિન વિગતો વાલીના ફોન પર મોકલવામાં આવી છે.",
  "Personal Information": "વ્યક્તિગત માહિતી",
  "Upload Student Photo": "વિદ્યાર્થીનો ફોટો અપલોડ કરો",
  "Tap to choose from gallery": "ગેલેરીમાંથી પસંદ કરવા માટે ટેપ કરો",
  "Academic Information": "શૈક્ષણિક માહિતી",
  "Class / Level": "વર્ગ / સ્તર",
  "Admission Date": "પ્રવેશ તારીખ",
  "Review & Confirm": "સમીક્ષા કરો અને ખાતરી કરો",
  "Login credentials & roll number will be sent via SMS to the guardian's registered phone number.": "વાલીના નોંધાયેલ ફોન નંબર પર SMS દ્વારા લૉગિન વિગતો અને રોલ નંબર મોકલવામાં આવશે.",
  "How it works": "તે કેવી રીતે કાર્ય કરે છે",
  "Generate a shift-specific QR code → Print & mount on madrasa wall → Teachers scan to mark attendance. Code is GPS + time verified.": "શિફ્ટ મુજબનો QR કોડ બનાવો → પ્રિન્ટ કરી મદરેસાની દીવાલ પર લગાવો → શિક્ષકો હાજરી નોંધવા સ્કેન કરે છે. કોડ GPS અને સમય ચકાસાયેલ છે.",
  "Ahmed Bilal was marked absent today": "અહેમદ બિલાલ આજે ગેરહાજર નોંધાયા હતા",
  "New homework assigned: Tajweed Rules": "નવું હોમવર્ક સોંપાયું: તજવીદ નિયમો",
  "Exam results published for July assessment": "જુલાઈ મૂલ્યાંકન માટે પરીક્ષા પરિણામો જાહેર થયા",
  "Fee payment reminder: August fees due": "ફી ચુકવણી સ્મૃતિપત્ર: ઓગસ્ટની ફી બાકી છે",
  "New announcement: Eid Holiday Notice": "નવી સૂચના: ઈદ રજાની સૂચના",
  "Room 1": "રૂમ ૧",
  "Room 2": "રૂમ ૨",
  "Room 3": "રૂમ ૩",
  "Library": "પુસ્તકાલય",
  "Morning & Afternoon": "સવાર અને બપોર",
  "Morning & Evening": "સવાર અને સાંજ",
  "High Class 1": "ઉચ્ચ વર્ગ ૧",
  "High Class 2": "ઉચ્ચ વર્ગ ૨",
  "High Class 1 & 2": "ઉચ્ચ વર્ગ ૧ અને ૨",
  "High C 1": "ઉચ્ચ વર્ગ ૧",
  "High C 2": "ઉચ્ચ વર્ગ ૨",
  "Para 1-10": "પારો ૧-૧૦",
  "Para 1-3": "પારો ૧-૩",
  "Para 4-10": "પારો ૪-૧૦",
  "Para 11-20": "પારો ૧૧-૨૦",
  "Para 21-30": "પારો ૨૧-૩૦",
  "Para 11–30": "પારો ૧૧–૩૦",
  "Quran Para 1–3": "કુરાન પારો ૧–૩",
  "Quran Para 11–20": "કુરાન પારો ૧૧–૨૦",
  "Quran Para 21–30": "કુરાન પારો ૨૧–૩૦",
  "Qaida 1 & 2, Takhti": "કાયદો ૧ અને ૨, તખ્તી",
  "4 years": "૪ વર્ષ",
  "6 years": "૬ વર્ષ",
  "8 years": "૮ વર્ષ",
  "9 years": "૯ વર્ષ",
  "12 years": "૧૨ વર્ષ",
  "Memorization": "યાદશક્તિ / હિફ્ઝ",
  "Memoriz.": "હિફ્ઝ",
  "Behavior": "વર્તણૂક",
  "January": "જાન્યુઆરી",
  "February": "ફેબ્રુઆરી",
  "March": "માર્ચ",
  "April": "એપ્રિલ",
  "May": "મે",
  "June": "જૂન",
  "July": "જુલાઈ",
  "August": "ઓગસ્ટ",
  "September": "સપ્ટેમ્બર",
  "October": "ઓક્ટોબર",
  "November": "નવેમ્બર",
  "December": "ડિસેમ્બર",
  "Jan": "જાન્યુ",
  "Feb": "ફેબ્રુ",
  "Mar": "માર્ચ",
  "Apr": "એપ્રિલ",
  "Jun": "જૂન",
  "Jul": "જુલાઈ",
  "Aug": "ઓગસ્ટ",
  "Sep": "સપ્ટે",
  "Oct": "ઓક્ટો",
  "Nov": "નવે",
  "Dec": "ડિસે",
  "₹1,200": "₹૧,૨૦૦",
  "₹1,000": "₹૧,૦૦૦",
  "₹1,500": "₹૧,૫૦૦",
  "₹900": "₹૯૦૦",
  "₹800": "₹૮૦૦",
  "₹1,100": "₹૧,૧૦૦",
  "₹700": "₹૭૦૦",
  "₹850": "₹૮૫૦",
  "₹25,000": "₹૨૫,૦૦૦",
  "₹35,000": "₹૩૫,૦૦૦",
  "₹20,000": "₹૨૦,૦૦૦",
  "₹18,000": "₹૧૮,૦૦૦",
  "₹28,000": "₹૨૮,૦૦૦",
  "₹2,45,000": "₹૨,૪૫,૦૦૦",
  "₹42,000": "₹૪૨,૦૦૦",
  "MD-001": "MD-૦૦૧",
  "MD-002": "MD-૦૦૨",
  "MD-003": "MD-૦૦૩",
  "MD-004": "MD-૦૦૪",
  "MD-005": "MD-૦૦૫",
  "MD-006": "MD-૦૦૬",
  "MD-007": "MD-૦૦૭",
  "MD-008": "MD-૦૦૮",
  "Q-101": "Q-૧૦૧",
  "Q-102": "Q-૧૦૨",
  "Q-103": "Q-૧૦૩",
  "Q-104": "Q-૧૦૪",
  "Q-105": "Q-૧૦૫",
  "Q-106": "Q-૧૦૬",
  "Q-107": "Q-૧૦૭",
  "Q-108": "Q-૧૦૮",
  "Q-109": "Q-૧૦૯",
  "Q-110": "Q-૧૧૦",
  "Q-111": "Q-૧૧૧",
  "Q-112": "Q-૧૧૨",
  "Student": "વિદ્યાર્થી",
  "Experience": "અનુભવ",
  "Fees": "ફી",
  "Total": "કુલ",
  "Marks": "ગુણ",
  "Result": "પરિણામ",
  "Notice": "સૂચના",
  "Book": "પુસ્તક",
  "Books": "પુસ્તકો",
  "Catalog": "કેટલોગ",
  "Issue": "આપો",
  "Return": "પરત",
  "QR Code": "QR કોડ",
  "Scan": "સ્કેન",
  "Generate": "જનરેટ કરો",
  "Verified": "ચકાસાયેલ",
  "Success": "સફળ",
  "Failed": "નિષ્ફળ",
  "Error": "ભૂલ",
  "Calendar": "કેલેન્ડર",
  "Academic": "શૈક્ષણિક",
  "Diary": "ડાયરી",
  "Progress": "પ્રગતિ",
  "Ayah": "આયત",
  "Para": "પારો",
  "Surah": "સુરહ",
  "Juz": "પારો / જુઝ",
  "Mistakes": "ભૂલો",
  "Pauses": "અટકન",
  "Quality": "ગુણવત્તા",
  "Rating": "રેટિંગ",
  "Done": "પૂર્ણ",
  "Very Good": "ખૂબ સરસ",
  "Fair": "સાધારણ",
  "Repeat": "પુનરાવર્તન",
  "Needs Repeat": "સુધારો જરૂરી",
  "Confirm": "ખાતરી કરો",
  "Next": "આગળ",
  "View": "જુઓ",
  "Close": "બંધ કરો",
  "Al-Fatiha": "અલ-ફાતિહા",
  "Surah Al-Fatiha": "સુરહ અલ-ફાતિહા",
  "Al-Baqarah": "અલ-બકરહ",
  "Surah Al-Baqarah": "સુરહ અલ-બકરહ",
  "Ali 'Imran": "આલે ઇમરાન",
  "Surah Ali 'Imran": "સુરહ આલે ઇમરાન",
  "An-Nisa": "અન્-નિસા",
  "Surah An-Nisa": "સુરહ અન્-નિસા",
  "Al-Ma'idah": "અલ-માઇદાહ",
  "Surah Al-Ma'idah": "સુરહ અલ-માઇદાહ",
  "Al-An'am": "અલ-અનઆમ",
  "Surah Al-An'am": "સુરહ અલ-અનઆમ",
  "Al-A'raf": "અલ-અઅરાફ",
  "Surah Al-A'raf": "સુરહ અલ-અઅરાફ",
  "Al-Anfal": "અલ-અનફાલ",
  "Surah Al-Anfal": "સુરહ અલ-અનફાલ",
  "At-Tawbah": "અત્-તૌબહ",
  "Surah At-Tawbah": "સુરહ અત્-તૌબહ",
  "Yunus": "યૂનુસ",
  "Surah Yunus": "સુરહ યૂનુસ",
  "Hud": "હૂદ",
  "Surah Hud": "સુરહ હૂદ",
  "Yusuf": "યૂસુફ",
  "Surah Yusuf": "સુરહ યૂસુફ",
  "Ar-Ra'd": "અર્-રાદ",
  "Surah Ar-Ra'd": "સુરહ અર્-રાદ",
  "Ibrahim": "ઇબ્રાહીમ",
  "Surah Ibrahim": "સુરહ ઇબ્રાહીમ",
  "Al-Hijr": "અલ-હિજ્ર",
  "Surah Al-Hijr": "સુરહ અલ-હિજ્ર",
  "An-Nahl": "અન્-નહલ",
  "Surah An-Nahl": "સુરહ અન્-નહલ",
  "Al-Isra": "અલ-ઇસ્રા",
  "Surah Al-Isra": "સુરહ અલ-ઇસ્રા",
  "Al-Kahf": "અલ-કહ્ફ",
  "Surah Al-Kahf": "સુરહ અલ-કહ્ફ",
  "Maryam": "મરિયમ",
  "Surah Maryam": "સુરહ મરિયમ",
  "Ta-Ha": "તા-હા",
  "Surah Ta-Ha": "સુરહ તા-હા",
  "Al-Anbiya": "અલ-અંબિયા",
  "Surah Al-Anbiya": "સુરહ અલ-અંબિયા",
  "Al-Hajj": "અલ-હજ",
  "Surah Al-Hajj": "સુરહ અલ-હજ",
  "Al-Mu'minun": "અલ-મોમિનોન",
  "Surah Al-Mu'minun": "સુરહ અલ-મોમિનોન",
  "An-Nur": "અન્-નૂર",
  "Surah An-Nur": "સુરહ અન્-નૂર",
  "Al-Furqan": "અલ-ફુરકાન",
  "Surah Al-Furqan": "સુરહ અલ-ફુરકાન",
  "Ash-Shu'ara": "અશ્-શુઅરા",
  "Surah Ash-Shu'ara": "સુરહ અશ્-શુઅરા",
  "An-Naml": "અન્-નમ્લ",
  "Surah An-Naml": "સુરહ અન્-નમ્લ",
  "Al-Qasas": "અલ-કસસ",
  "Surah Al-Qasas": "સુરહ અલ-કસસ",
  "Al-Ankabut": "અલ-અંકબૂત",
  "Surah Al-Ankabut": "સુરહ અલ-અંકબૂત",
  "Ar-Rum": "અર્-રૂમ",
  "Surah Ar-Rum": "સુરહ અર્-રૂમ",
  "Luqman": "લુકમાન",
  "Surah Luqman": "સુરહ લુકમાન",
  "As-Sajdah": "અસ્-સજદાહ",
  "Surah As-Sajdah": "સુરહ અસ્-સજદાહ",
  "Al-Ahzab": "અલ-અહઝાબ",
  "Surah Al-Ahzab": "સુરહ અલ-અહઝાબ",
  "Saba": "સબા",
  "Surah Saba": "સુરહ સબા",
  "Fatir": "ફાતિર",
  "Surah Fatir": "સુરહ ફાતિર",
  "Ya-Sin": "યા-સીન",
  "Surah Ya-Sin": "સુરહ યા-સીન",
  "As-Saffat": "અસ્-સાફ્ફાત",
  "Surah As-Saffat": "સુરહ અસ્-સાફ્ફાત",
  "Sad": "સાદ",
  "Surah Sad": "સુરહ સાદ",
  "Az-Zumar": "અઝ-ઝુમર",
  "Surah Az-Zumar": "સુરહ અઝ-ઝુમર",
  "Ghafir": "ગાફિર",
  "Surah Ghafir": "સુરહ ગાફિર",
  "Fussilat": "ફુસ્સિલાત",
  "Surah Fussilat": "સુરહ ફુસ્સિલાત",
  "Ash-Shura": "અશ્-શૂરા",
  "Surah Ash-Shura": "સુરહ અશ્-શૂરા",
  "Az-Zukhruf": "અઝ-ઝુખરુફ",
  "Surah Az-Zukhruf": "સુરહ અઝ-ઝુખરુફ",
  "Ad-Dukhan": "અદ્-દુખાન",
  "Surah Ad-Dukhan": "સુરહ અદ્-દુખાન",
  "Al-Jathiyah": "અલ-જાસિયાહ",
  "Surah Al-Jathiyah": "સુરહ અલ-જાસિયાહ",
  "Al-Ahqaf": "અલ-અહકાફ",
  "Surah Al-Ahqaf": "સુરહ અલ-અહકાફ",
  "Muhammad": "મુહમ્મદ",
  "Surah Muhammad": "સુરહ મુહમ્મદ",
  "Al-Fath": "અલ-ફતહ",
  "Surah Al-Fath": "સુરહ અલ-ફતહ",
  "Al-Hujurat": "અલ-હુજુરાત",
  "Surah Al-Hujurat": "સુરહ અલ-હુજુરાત",
  "Qaf": "કાફ",
  "Surah Qaf": "સુરહ કાફ",
  "Adh-Dhariyat": "અદ્-દારિયાત",
  "Surah Adh-Dhariyat": "સુરહ અદ્-દારિયાત",
  "At-Tur": "અત્-તૂર",
  "Surah At-Tur": "સુરહ અત્-તૂર",
  "An-Najm": "અન્-નજ્મ",
  "Surah An-Najm": "સુરહ અન્-નજ્મ",
  "Al-Qamar": "અલ-કમર",
  "Surah Al-Qamar": "સુરહ અલ-કમર",
  "Ar-Rahman": "અર્-રહમાન",
  "Surah Ar-Rahman": "સુરહ અર્-રહમાન",
  "Al-Waqi'ah": "અલ-વાકિઅહ",
  "Surah Al-Waqi'ah": "સુરહ અલ-વાકિઅહ",
  "Al-Hadid": "અલ-હદીદ",
  "Surah Al-Hadid": "સુરહ અલ-હદીદ",
  "Al-Mujadila": "અલ-મુજાદિલાહ",
  "Surah Al-Mujadila": "સુરહ અલ-મુજાદિલાહ",
  "Al-Hashr": "અલ-હશ્ર",
  "Surah Al-Hashr": "સુરહ અલ-હશ્ર",
  "Al-Mumtahanah": "અલ-મુમ્તહનાહ",
  "Surah Al-Mumtahanah": "સુરહ અલ-મુમ્તહનાહ",
  "As-Saff": "અસ્-સફ",
  "Surah As-Saff": "સુરહ અસ્-સફ",
  "Al-Jumu'ah": "અલ-જુમુઅહ",
  "Surah Al-Jumu'ah": "સુરહ અલ-જુમુઅહ",
  "Al-Munafiqun": "અલ-મુનાફિકૂન",
  "Surah Al-Munafiqun": "સુરહ અલ-મુનાફિકૂન",
  "At-Taghabun": "અત્-તગાબુન",
  "Surah At-Taghabun": "સુરહ અત્-તગાબુન",
  "At-Talaq": "અત્-તલાક",
  "Surah At-Talaq": "સુરહ અત્-તલાક",
  "At-Tahrim": "અત્-તહરીમ",
  "Surah At-Tahrim": "સુરહ અત્-તહરીમ",
  "Al-Mulk": "અલ-મુલ્ક",
  "Surah Al-Mulk": "સુરહ અલ-મુલ્ક",
  "Al-Qalam": "અલ-કલમ",
  "Surah Al-Qalam": "સુરહ અલ-કલમ",
  "Al-Haqqah": "અલ-હાક્કાહ",
  "Surah Al-Haqqah": "સુરહ અલ-હાક્કાહ",
  "Al-Ma'arij": "અલ-મઆરિજ",
  "Surah Al-Ma'arij": "સુરહ અલ-મઆરિજ",
  "Nuh": "નૂહ",
  "Surah Nuh": "સુરહ નૂહ",
  "Al-Jinn": "અલ-જિન્ન",
  "Surah Al-Jinn": "સુરહ અલ-જિન્ન",
  "Al-Muzzammil": "અલ-મુઝ્ઝમ્મિલ",
  "Surah Al-Muzzammil": "સુરહ અલ-મુઝ્ઝમ્મિલ",
  "Al-Muddaththir": "અલ-મુદ્દસ્સિર",
  "Surah Al-Muddaththir": "સુરહ અલ-મુદ્દસ્સિર",
  "Al-Qiyamah": "અલ-કિયામહ",
  "Surah Al-Qiyamah": "સુરહ અલ-કિયામહ",
  "Al-Insan": "અલ-ઇન્સાન",
  "Surah Al-Insan": "સુરહ અલ-ઇન્સાન",
  "Al-Mursalat": "અલ-મુર્સલાત",
  "Surah Al-Mursalat": "સુરહ અલ-મુર્સલાત",
  "An-Naba": "અન્-નબા",
  "Surah An-Naba": "સુરહ અન્-નબા",
  "An-Nazi'at": "અન્-નાઝિઆત",
  "Surah An-Nazi'at": "સુરહ અન્-નાઝિઆત",
  "Abasa": "અબસા",
  "Surah Abasa": "સુરહ અબસા",
  "At-Takwir": "અત્-તકવીર",
  "Surah At-Takwir": "સુરહ અત્-તકવીર",
  "Al-Infitar": "અલ-ઇન્ફિતાર",
  "Surah Al-Infitar": "સુરહ અલ-ઇન્ફિતાર",
  "Al-Mutaffifin": "અલ-મુતફ્ફિફીન",
  "Surah Al-Mutaffifin": "સુરહ અલ-મુતફ્ફિફીન",
  "Al-Inshiqaq": "અલ-ઇન્શિકાક",
  "Surah Al-Inshiqaq": "સુરહ અલ-ઇન્શિકાક",
  "Al-Buruj": "અલ-બુરૂજ",
  "Surah Al-Buruj": "સુરહ અલ-બુરૂજ",
  "At-Tariq": "અત્-તારિક",
  "Surah At-Tariq": "સુરહ અત્-તારિક",
  "Al-A'la": "અલ-અઅલા",
  "Surah Al-A'la": "સુરહ અલ-અઅલા",
  "Al-Ghashiyah": "અલ-ગાશિયાહ",
  "Surah Al-Ghashiyah": "સુરહ અલ-ગાશિયાહ",
  "Al-Fajr": "અલ-ફજર",
  "Surah Al-Fajr": "સુરહ અલ-ફજર",
  "Al-Balad": "અલ-બલદ",
  "Surah Al-Balad": "સુરહ અલ-બલદ",
  "Ash-Shams": "અશ્-શમ્સ",
  "Surah Ash-Shams": "સુરહ અશ્-શમ્સ",
  "Al-Layl": "અલ-લય્લ",
  "Surah Al-Layl": "સુરહ અલ-લય્લ",
  "Ad-Duha": "અદ્-દુહા",
  "Surah Ad-Duha": "સુરહ અદ્-દુહા",
  "Ash-Sharh": "અશ્-શર્હ",
  "Surah Ash-Sharh": "સુરહ અશ્-શર્હ",
  "At-Tin": "અત્-તીન",
  "Surah At-Tin": "સુરહ અત્-તીન",
  "Al-Alaq": "અલ-અલક",
  "Surah Al-Alaq": "સુરહ અલ-અલક",
  "Al-Qadr": "અલ-કદર",
  "Surah Al-Qadr": "સુરહ અલ-કદર",
  "Al-Bayyinah": "અલ-બય્યિનાહ",
  "Surah Al-Bayyinah": "સુરહ અલ-બય્યિનાહ",
  "Az-Zalzalah": "અઝ-ઝલઝલાહ",
  "Surah Az-Zalzalah": "સુરહ અઝ-ઝલઝલાહ",
  "Al-Adiyat": "અલ-આદિયાત",
  "Surah Al-Adiyat": "સુરહ અલ-આદિયાત",
  "Al-Qari'ah": "અલ-કારિઅહ",
  "Surah Al-Qari'ah": "સુરહ અલ-કારિઅહ",
  "At-Takathur": "અત્-તકાસુર",
  "Surah At-Takathur": "સુરહ અત્-તકાસુર",
  "Al-Asr": "અલ-અસ્ર",
  "Surah Al-Asr": "સુરહ અલ-અસ્ર",
  "Al-Humazah": "અલ-હુમઝાહ",
  "Surah Al-Humazah": "સુરહ અલ-હુમઝાહ",
  "Al-Fil": "અલ-ફીલ",
  "Surah Al-Fil": "સુરહ અલ-ફીલ",
  "Quraysh": "કુરેશ",
  "Surah Quraysh": "સુરહ કુરેશ",
  "Al-Ma'un": "અલ-માઊન",
  "Surah Al-Ma'un": "સુરહ અલ-માઊન",
  "Al-Kawthar": "અલ-કૌસર",
  "Surah Al-Kawthar": "સુરહ અલ-કૌસર",
  "Al-Kafirun": "અલ-કાફિરૂન",
  "Surah Al-Kafirun": "સુરહ અલ-કાફિરૂન",
  "An-Nasr": "અન્-નસ્ર",
  "Surah An-Nasr": "સુરહ અન્-નસ્ર",
  "Al-Masad": "અલ-મસદ",
  "Surah Al-Masad": "સુરહ અલ-મસદ",
  "Al-Ikhlas": "અલ-ઇખ્લાસ",
  "Surah Al-Ikhlas": "સુરહ અલ-ઇખ્લાસ",
  "Al-Falaq": "અલ-ફલક",
  "Surah Al-Falaq": "સુરહ અલ-ફલક",
  "An-Nas": "અન્-નાસ",
  "Surah An-Nas": "સુરહ અન્-નાસ",
  "Madrasa Operations": "મદરેસા સંચાલન",
  "Quick Navigation": "ઝડપી નેવિગેશન",
  "Menu": "મેનુ",
  "Back to Home": "હોમ પર પાછા જાઓ",
  "Full Name": "પૂરું નામ",
  "Guardian Name": "વાલીનું નામ",
  "Emergency Contact": "ઇમરજન્સી સંપર્ક",
  "Date of Birth": "જન્મ તારીખ",
  "Blood Group": "બ્લડ ગ્રૂપ",
  "Gender": "જાતિ",
  "Male": "પુરુષ",
  "Female": "સ્ત્રી",
  "Select Class / Level": "વર્ગ / સ્તર પસંદ કરો",
  "Select Shift": "શિફ્ટ પસંદ કરો",
  "Enter phone number": "ફોન નંબર દાખલ કરો",
  "Enter password": "પાસવર્ડ દાખલ કરો",
  "Confirm password": "પાસવર્ડની ખાતરી કરો",
  "Create Account": "ખાતું બનાવો",
  "Remember Me": "મને યાદ રાખો",
  "Late Today": "આજે મોડા",
  "On Leave": "રજા પર",
  "Active Student": "સક્રિય વિદ્યાર્થી",
  "Inactive Student": "નિષ્ક્રિય વિદ્યાર્થી",
  "Total Enrolled": "કુલ નોંધાયેલ",
  "Attendance Rate": "હાજરી દર",
  "Average Score": "સરેરાશ ગુણ",
  "Rank in Class": "વર્ગમાં ક્રમાંક",
  "Class Teacher": "વર્ગ શિક્ષક",
  "Room No": "રૂમ નંબર",
  "Kaifiyat Diary": "કૈફિયત ડાયરી",
  "Term 1 Kaifiyat": "સત્ર ૧ કૈફિયત",
  "Term 2 Kaifiyat": "સત્ર ૨ કૈફિયત",
  "Term 3 Kaifiyat": "સત્ર ૩ કૈફિયત",
  "Session 1": "સત્ર ૧",
  "Session 2": "સત્ર ૨",
  "Session 3": "સત્ર ૩",
  "Fajr Session": "ફજર સત્ર",
  "Zohr Session": "ઝોહર સત્ર",
  "Asr Session": "અસર સત્ર",
  "Maghrib Session": "મગરીબ સત્ર",
  "Isha Session": "ઇશા સત્ર",
  "Madrasa Annual Result": "મદરેસા વાર્ષિક રીઝલ્ટ",
  "Annual Examination Result": "વાર્ષિક પરીક્ષા પરિણામ",
  "Student Progress Card": "વિદ્યાર્થી પ્રગતિ પત્રક",
  "Total Marks": "કુલ ગુણ",
  "Percentage": "ટકાવારી",
  "Grade Obtained": "મેળવેલ ગ્રેડ",
  "Overall Performance": "એકંદર પ્રદર્શન",
  "Teacher's Remarks": "શિક્ષકનો અભિપ્રાય",
  "Principal's Signature": "આચાર્યની સહી",
  "Passed with Distinction": "વિશેષ યોગ્યતા સાથે પાસ",
  "Promoted to Next Class": "આગળના વર્ગમાં બઢતી",
  "Scan QR Code": "QR કોડ સ્કેન કરો",
  "Position QR inside the frame": "QR કોડને ફ્રેમની અંદર રાખો",
  "Scanning...": "સ્કેન થઈ રહ્યું છે...",
  "Attendance Recorded Successfully": "હાજરી સફળતાપૂર્વક નોંધાઈ ગઈ",
  "Time In": "આવવાનો સમય",
  "Time Out": "જવાનો સમય",
  "GPS Location Verified": "GPS સ્થાન ચકાસાયેલ છે",
  "Book Title": "પુસ્તકનું શીર્ષક",
  "Author": "લેખક",
  "ISBN / Code": "ISBN / કોડ",
  "Available Copies": "ઉપલબ્ધ નકલો",
  "Issued To": "કોને આપેલ છે",
  "Issue Date": "આપ્યા તારીખ",
  "Return Date": "પરત તારીખ",
  "Days Overdue": "વીતી ગયેલા દિવસો",
  "Fine Amount": "દંડની રકમ",
  "Payment Details": "ચુકવણી વિગતો",
  "Transaction ID": "ટ્રાન્ઝેક્શન આઈડી",
  "Collected By": "ઉઘરાવનાર",
  "Download PDF": "PDF ડાઉનલોડ કરો",
  "Share Receipt": "પહોંચ શેર કરો",
  "App Version": "એપ આવૃત્તિ",
  "Clear Cache": "કેશ સાફ કરો",
  "Terms of Service": "સેવાની શરતો",
  "Privacy Policy": "ગોપનીયતા નીતિ",
  "Help & Support": "મદદ અને સહાય",
  "Contact Us": "અમારો સંપર્ક કરો",
  "Log Out": "લૉગ આઉટ",
  "Are you sure you want to log out?": "શું તમે ખરેખર લૉગ આઉટ કરવા માંગો છો?",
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
  "Enrolled": "નોંધાયેલ",
  "Compose": "લખો",
  "PTM": "વાલી-શિક્ષક બેઠક",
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
  "Shaban": "શાબાન",
  "Day": "દિવસ",
  "Days": "દિવસો",
  "AM": "સવારે",
  "PM": "સાંજે",
  "out of": "માંથી",
  "out": "માંથી",
  "UPI": "યુપીઆઈ",
  "PhonePe": "ફોનપે",
  "Hifz": "હિફ્ઝ",
  "Qaida": "કાયદો",
  "Admin": "સંચાલક",
  "Paras": "પારાઓ",
  "Ayahs": "આયતો",
  "Surahs": "સુરતો",
  "found": "મળ્યા",
  "In": "માં",
  "in": "માં",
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
  "JazakAllah": "જઝાકલ્લાહ",
  // ── Added: screens and strings that were still English in Gujarati mode ──
  "+ Custom Category": "+ નવી કેટેગરી",
  "+ Outsider (Visitor)": "+ બહારની વ્યક્તિ (મુલાકાતી)",
  "Outsider": "બહારની વ્યક્તિ",
  "Add New Teacher": "નવા શિક્ષક ઉમેરો",
  "Teacher Added!": "શિક્ષક ઉમેરાયા!",
  "Admins": "સંચાલકો",
  "Annual Exam": "વાર્ષિક પરીક્ષા",
  "Term Exam": "સત્ર પરીક્ષા",
  "Monthly Test": "માસિક ટેસ્ટ",
  "Annual Analytics Report": "વાર્ષિક વિશ્લેષણ અહેવાલ",
  "Applied on": "અરજી તારીખ",
  "Approve": "મંજૂર કરો",
  "Approved": "મંજૂર",
  "Approved by": "મંજૂર કરનાર",
  "Decline": "નામંજૂર કરો",
  "Declined": "નામંજૂર",
  "Declined by": "નામંજૂર કરનાર",
  "Waiting for class teacher's approval": "વર્ગ શિક્ષકની મંજૂરીની રાહ",
  "At-Risk Students": "જોખમમાં વિદ્યાર્થીઓ",
  "Attach Medical Certificate": "મેડિકલ પ્રમાણપત્ર જોડો",
  "Supporting Document (Optional)": "સહાયક દસ્તાવેજ (વૈકલ્પિક)",
  "Avail:": "ઉપલબ્ધ:",
  "Rack:": "રેક:",
  "Borrowed": "ઉધાર",
  "Borrowers": "લેનારાઓ",
  "Active Borrowers": "સક્રિય લેનારાઓ",
  "Active Loan": "સક્રિય ઉધાર",
  "Active & Overdue Loans": "સક્રિય અને મુદત વીતેલ ઉધાર",
  "Late Returns": "મોડું પરત",
  "In Rack": "રેકમાં",
  "Volumes": "ગ્રંથો",
  "Total Copies": "કુલ નકલો",
  "Category": "કેટેગરી",
  "Checked in": "હાજરી નોંધાઈ",
  "City": "શહેર",
  "Collect": "વસૂલ કરો",
  "Condition / Remark (Optional)": "સ્થિતિ / નોંધ (વૈકલ્પિક)",
  "Create": "બનાવો",
  "Schedule Exam": "પરીક્ષા નક્કી કરો",
  "Exam Scheduled!": "પરીક્ષા નક્કી થઈ!",
  "Exam Name": "પરીક્ષાનું નામ",
  "Exam Type": "પરીક્ષાનો પ્રકાર",
  "Exam Date": "પરીક્ષા તારીખ",
  "Exam Avg": "પરીક્ષા સરેરાશ",
  "Current:": "હાલ:",
  "Da'if": "નબળું",
  "Emergency": "કટોકટી",
  "Emergency Leave": "કટોકટી રજા",
  "Personal Leave": "અંગત રજા",
  "Personal": "અંગત",
  "Family Function": "કૌટુંબિક પ્રસંગ",
  "Travel / Out of Town": "મુસાફરી / બહારગામ",
  "Enabled": "ચાલુ",
  "Enroll New Student": "નવા વિદ્યાર્થીની નોંધણી",
  "Student Updated!": "વિદ્યાર્થીની માહિતી સચવાઈ!",
  "Save Changes ✓": "ફેરફાર સાચવો ✓",
  "Error: Network request failed": "ભૂલ: નેટવર્ક વિનંતી નિષ્ફળ",
  "Established": "સ્થાપના",
  "Fiqh": "ફિકહ",
  "Fiqh (Masail)": "ફિકહ (મસાઇલ)",
  "Hadith": "હદીસ",
  "Hadith Sharif": "હદીસ શરીફ",
  "Seerah": "સીરત",
  "Seerat-un-Nabi": "સીરતુન્નબી",
  "Quran & Tafseer": "કુરાન અને તફસીર",
  "General Islamic Literature": "સામાન્ય ઇસ્લામી સાહિત્ય",
  "Arabic Language & Grammar": "અરબી ભાષા અને વ્યાકરણ",
  "Quran Majeed (Nazira / Hifz)": "કુરાન મજીદ (નાઝરા / હિફ્ઝ)",
  "Tajweed & Qira'at": "તજવીદ અને કિરાઅત",
  "Diniyat (Aqaid / Islamic Studies)": "દીનિયાત (અકાઇદ / ઇસ્લામિક અભ્યાસ)",
  "Subjects": "વિષયો",
  "subjects": "વિષયો",
  "Add Subject": "વિષય ઉમેરો",
  "Subject Name": "વિષયનું નામ",
  "Fluency needed": "રવાની જરૂરી",
  "Good speed": "સારી ઝડપ",
  "Makhraj practice": "મખરજની પ્રેક્ટિસ",
  "From": "થી",
  "To": "સુધી",
  "GPS Location": "GPS સ્થાન",
  "GPS: Detecting location...": "GPS: સ્થાન શોધી રહ્યું છે...",
  "Location": "સ્થાન",
  "Islamic": "ઇસ્લામી",
  "Joining Date": "જોડાવાની તારીખ",
  "Jumada I": "જમાદિલ અવ્વલ",
  "AH": "હિજરી",
  "Jumu'ah – approved leave": "જુમ્આ – મંજૂર રજા",
  "Latest Note:": "છેલ્લી નોંધ:",
  "Maktabah Portal": "મક્તબાહ પોર્ટલ",
  "Maktabah": "મક્તબાહ",
  "Manage Islamic Books, Tafseer, Hadith & Student Circulation": "ઇસ્લામી પુસ્તકો, તફસીર, હદીસ અને વિદ્યાર્થી વિતરણનું સંચાલન",
  "Mark Daily Sabak & Lines": "દૈનિક સબક અને લીટીઓ નોંધો",
  "Mark All Present": "બધાને હાજર કરો",
  "Mark as Completed": "પૂર્ણ થયું તરીકે નોંધો",
  "Marksheets": "માર્કશીટ",
  "MashaAllah": "માશાઅલ્લાહ",
  "Name": "નામ",
  "Needs follow-up": "ફોલો-અપ જરૂરી",
  "No Update": "કોઈ અપડેટ નથી",
  "No information from guardian": "વાલી તરફથી કોઈ માહિતી નથી",
  "No information given": "કોઈ માહિતી આપી નથી",
  "Notify Via": "આ રીતે જાણ કરો",
  "Now": "હમણાં",
  "On Time": "સમયસર",
  "Parent of": "વાલી –",
  "Parents": "વાલીઓ",
  "Pay": "ચૂકવો",
  "Pay Fee": "ફી ચૂકવો",
  "Fee Details": "ફીની વિગતો",
  "Pay Monthly Fee": "માસિક ફી ચૂકવો",
  "Payment History": "ચુકવણીનો ઇતિહાસ",
  "Debit Card": "ડેબિટ કાર્ડ",
  "Net Banking": "નેટ બેન્કિંગ",
  "Fee Receipt": "ફી રસીદ",
  "Download Receipt": "રસીદ ડાઉનલોડ કરો",
  "Per Shift": "દરેક શિફ્ટ",
  "Perfect Qira'at.": "ઉત્તમ કિરાઅત.",
  "Point camera at the QR code": "કેમેરા QR કોડ તરફ રાખો",
  "on the madrasa wall": "મદરેસાની દીવાલ પર",
  "Process Return": "પરત નોંધો",
  "Push Notification": "પુશ નોટિફિકેશન",
  "In-App": "એપમાં",
  "SMS": "SMS",
  "Rack / Shelf": "રેક / છાજલી",
  "Ready to Generate": "બનાવવા માટે તૈયાર",
  "Reason": "કારણ",
  "Renew": "મુદત વધારો",
  "Return / Renew Book": "પુસ્તક પરત / મુદત વધારો",
  "Review": "સમીક્ષા",
  "Schedule": "નક્કી કરો",
  "Select Borrower (Student, Teacher or Outsider)": "લેનાર પસંદ કરો (વિદ્યાર્થી, શિક્ષક અથવા બહારની વ્યક્તિ)",
  "Select an active issued loan to record return or extend due date:": "પરત નોંધવા અથવા મુદત વધારવા સક્રિય ઉધાર પસંદ કરો:",
  "Select Book": "પુસ્તક પસંદ કરો",
  "Send Now": "હમણાં મોકલો",
  "Send OTP": "OTP મોકલો",
  "Send To": "કોને મોકલવું",
  "Show Only Missing Today": "આજના બાકી જ બતાવો",
  "Sick Leave (informed)": "બીમારીની રજા (જાણ કરેલ)",
  "Sick leave (informed)": "બીમારીની રજા (જાણ કરેલ)",
  "Simulate Invalid QR": "અમાન્ય QR અજમાવો",
  "Tap + or - to count recitation errors": "કિરાઅતની ભૂલો ગણવા + અથવા - દબાવો",
  "The QR code could not be verified. Please check the following:": "QR કોડ ચકાસી શકાયો નહીં. કૃપા કરીને નીચેનું તપાસો:",
  "Title": "શીર્ષક",
  "Top Class": "શ્રેષ્ઠ વર્ગ",
  "Top Students": "શ્રેષ્ઠ વિદ્યાર્થીઓ",
  "Try Again": "ફરી પ્રયાસ કરો",
  "Upcoming": "આગામી",
  "upcoming": "આગામી",
  "Updated Today": "આજે અપડેટ થયું",
  "✓ Updated Today": "✓ આજે અપડેટ થયું",
  "Urgent": "તાત્કાલિક",
  "Verification Failed": "ચકાસણી નિષ્ફળ",
  "graded": "ગ્રેડ આપ્યો",
  "Graded": "ગ્રેડ આપ્યો",
  "min": "મિનિટ",
  "minutes": "મિનિટ",
  "meters": "મીટર",
  "hours": "કલાક",
  "ago": "પહેલાં",
  "Starts": "શરૂ",
  "Late by": "મોડું",
  "min in total": "મિનિટ કુલ",
  "Due by": "છેલ્લી તારીખ",
  "High Class": "હાઈ ક્લાસ",
  "HCl": "હાઈ ક્લાસ",
  "Grammar": "વ્યાકરણ",
  "automatically assigned": "આપમેળે સોંપાયેલ",
  "JazakAllah Khair.": "જઝાકલ્લાહ ખૈર.",
  "Your attendance has been recorded for today's": "તમારી હાજરી નોંધાઈ ગઈ છે – આજની",
  "Outside shift hours": "શિફ્ટના સમય બહાર",
  "Code has expired": "કોડની મુદત પૂરી થઈ",
  "Location mismatch": "સ્થાન મેળ ખાતું નથી",
  "Today's date": "આજની તારીખ",
  "Date Match": "તારીખ મેળ",
  "Time Window": "સમય મર્યાદા",
  "Time Marked": "નોંધાયેલ સમય",
  "Attendance Marked!": "હાજરી નોંધાઈ!",
  "Markaz Maktab verifies: QR validity · Date · Time · GPS · Identity": "મરકઝ મક્તબ ચકાસે છે: QR માન્યતા · તારીખ · સમય · GPS · ઓળખ",
  "Lines Read Today": "આજે વાંચેલી લીટીઓ",
  "View Physical Result Card": "વાર્ષિક રીઝલ્ટ પત્રક જુઓ",
  "30 Supara Grid": "૩૦ સિપારા ગ્રીડ",
  "Grading Scale": "ગ્રેડિંગ માપદંડ",
  "Reference": "સંદર્ભ",
  "All Classrooms": "બધા વર્ગખંડો",
  "Feedback": "અભિપ્રાય",
  "Notes": "નોંધ",
  "Recent Revision": "તાજું પુનરાવર્તન",
  "Surah & Ayah Range (Daily Sabak)": "સૂરહ અને આયત (દૈનિક સબક)",
  "Daily Sabak": "દૈનિક સબક",
  "Daily": "દૈનિક",
  "Breakdown": "વિગત",
  "Para-wise completion": "પારા પ્રમાણે પૂર્ણતા",
  "Para Completion": "પારો પૂર્ણતા",
  "Progress Report": "પ્રગતિ અહેવાલ",
  "Monthly analytics": "માસિક વિશ્લેષણ",
  "Request & track leave": "રજા માંગો અને સ્થિતિ જુઓ",
  "Mufti Salman (Principal & Admin)": "મુફ્તી સલમાન (આચાર્ય અને સંચાલક)",
  "Anand, Gujarat": "આણંદ, ગુજરાત",
  "Near Gujarati Chowk, Anand, Gujarat": "ગુજરાતી ચોક પાસે, આણંદ, ગુજરાત",
  "Islamic Books": "ઇસ્લામી પુસ્તકો",
  "Volume": "ગ્રંથ",
  "Set": "સેટ",
  "First Half": "પહેલો અડધો",
  "Second Half": "બીજો અડધો",
  "Pages": "પાનાં",
  "Library Actions": "પુસ્તકાલય કામગીરી",
  "Class-wise Student Count": "વર્ગ પ્રમાણે વિદ્યાર્થી સંખ્યા",
  "6-Month Attendance Trend": "૬ મહિનાનો હાજરી ટ્રેન્ડ",
  "Attendance Trend": "હાજરી ટ્રેન્ડ",
  "Monthly Attendance Report": "માસિક હાજરી અહેવાલ",
  "Student Progress Summary": "વિદ્યાર્થી પ્રગતિ સારાંશ",
  "Teacher Attendance Report": "શિક્ષક હાજરી અહેવાલ",
  "Exam Results Report": "પરીક્ષા પરિણામ અહેવાલ",
  "Fee Collection Report": "ફી વસૂલાત અહેવાલ",
  "Download CSV": "CSV ડાઉનલોડ કરો",
  "Students Tested": "પરીક્ષા આપનાર વિદ્યાર્થીઓ",
  "coverage": "આવરી લીધા",
  "avg score": "સરેરાશ ગુણ",
  "rate": "દર",
  "vs yesterday": "ગઈકાલની સરખામણીએ",
  "MoM": "માસિક",
  "Hifz Progress Test": "હિફ્ઝ પ્રગતિ ટેસ્ટ",
  "Edit Timing": "સમય બદલો",
  "Save Timing": "સમય સાચવો",
  "Timing": "સમય",
  "Mistakes Count": "ભૂલોની સંખ્યા",
  "Save Draft": "ડ્રાફ્ટ સાચવો",
  "Draft saved": "ડ્રાફ્ટ સચવાયો",
  "Save to Catalog": "કેટેલોગમાં સાચવો",
  "Save Sabak Entry": "સબક નોંધ સાચવો",
  "Submit Request": "વિનંતી મોકલો",
  "Leave Type": "રજાનો પ્રકાર",
  "Leave requests must be submitted at least 24 hours in advance unless it's an emergency.": "કટોકટી સિવાય રજાની વિનંતી ઓછામાં ઓછા ૨૪ કલાક અગાઉ મોકલવી.",
  "Principal Mufti Salman will review your request.": "આચાર્ય મુફ્તી સલમાન તમારી વિનંતી તપાસશે.",
  "Explain your reason for leave...": "રજાનું કારણ લખો...",
  "Announcement title...": "સૂચનાનું શીર્ષક...",
  "Write your announcement here...": "તમારી સૂચના અહીં લખો...",
  "Type optional short note...": "વૈકલ્પિક ટૂંકી નોંધ લખો...",
  "DD/MM/YYYY": "દિવસ/મહિનો/વર્ષ",
  "Father's / Guardian's Name": "પિતા / વાલીનું નામ",
  "Search title, author, or ISBN...": "શીર્ષક, લેખક અથવા ISBN શોધો...",
  "Search student name or roll no...": "વિદ્યાર્થીનું નામ અથવા રોલ નંબર શોધો...",
  "e.g.": "દા.ત.",
  "Good condition, Volume 1": "સારી સ્થિતિ, ગ્રંથ ૧",
  "Author Name": "લેખકનું નામ",
  "Muharram": "મુહર્રમ",
  "Safar": "સફર",
  "Rabi' al-Awwal": "રબીઉલ અવ્વલ",
  "Rabi' al-Thani": "રબીઉસ્સાની",
  "Jumada al-Awwal": "જમાદિલ અવ્વલ",
  "Jumada al-Thani": "જમાદિસ્સાની",
  "Rajab": "રજબ",
  "Sha'ban": "શાબાન",
  "Ramadan": "રમઝાન",
  "Shawwal": "શવ્વાલ",
  "Dhu al-Qi'dah": "ઝીલકઅદ",
  "Dhu al-Hijjah": "ઝિલહિજ્જા",
  "Wa Law Annana": "વલૌ અન્નના",
  "Wa Iza Sami'u": "વ ઇઝા સમિઉ",
  "Tafsir Ibn Kathir": "તફસીર ઇબ્ને કસીર",
  "Sahih al-Bukhari": "સહીહ અલ-બુખારી",
  "Full Set": "આખો સેટ",
  "Riyad as-Salihin": "રિયાદુસ્સાલિહીન",
  "Al-Hidayah (Fiqh Hanafi)": "અલ-હિદાયા (ફિકહ હનફી)",
  "Al-Ajurrumiyyah & Sharh": "અલ-આજુર્રુમિય્યાહ અને શરહ",
  "Hafiz Ibn Kathir": "હાફિઝ ઇબ્ને કસીર",
  "Imam Al-Bukhari": "ઇમામ અલ-બુખારી",
  "Imam An-Nawawi": "ઇમામ અન-નવવી",
  "Burhan al-Din al-Marghinani": "બુરહાનુદ્દીન અલ-મરગીનાની",
  "Ibn Adjurrum": "ઇબ્ને આજુર્રુમ",
  "Ibn Hisham": "ઇબ્ને હિશામ",
  "Vol": "ગ્રંથ",
  "Cousin's Nikah in Surat.": "સુરતમાં પિતરાઈના નિકાહ.",
  "Fever and cold, doctor advised rest.": "તાવ અને શરદી, ડૉક્ટરે આરામની સલાહ આપી.",
  "Going to Ahmedabad for grandmother's treatment.": "દાદીમાની સારવાર માટે અમદાવાદ જવાનું છે.",
  "Elder sister's wedding.": "મોટી બહેનના લગ્ન.",
  "Stomach ache.": "પેટમાં દુખાવો.",
  "Family function (informed)": "કૌટુંબિક પ્રસંગ (જાણ કરેલ)",
  "Travelling out of town": "બહારગામ ગયા છે",
  "Fever (informed)": "તાવ (જાણ કરેલ)",
  "Read zabar as zer in ayah 52 (Harakat mistake).": "આયત ૫૨ માં ઝબરને ઝેર વાંચ્યું (હરકતની ભૂલ).",
  "Stopped at wrong place (Waqf) in ayah 78, repeated it correctly.": "આયત ૭૮ માં ખોટી જગ્યાએ વક્ફ કર્યો, પછી સાચું ફરી વાંચ્યું.",
  "Forgot ghunnah on noon mushaddad in ayah 70.": "આયત ૭૦ માં નૂન મુશદ્દદ પર ગુન્નહ ભૂલી ગયા.",
  "Hesitated at start of Ruku 4 in Para 2.": "પારો ૨ ના રુકૂ ૪ ની શરૂઆતમાં અટક્યા.",
  "Skipped one line in Surah An-Nisa ayah 135; mixed up similar ending (mutashabihat).": "સૂરહ અન-નિસા આયત ૧૩૫ માં એક લીટી છૂટી; મળતા અંત (મુતશાબિહાત) ગૂંચવાયા.",
  "Needs slight practice on Makhraj of Qaaf.": "કાફના મખરજની થોડી પ્રેક્ટિસ જરૂરી.",
  "Needs slight practice on Makhraj of Qaaf and Taa.": "કાફ અને તાના મખરજની થોડી પ્રેક્ટિસ જરૂરી.",
  "MashaAllah excellent pronunciation and tajweed rules followed on Ghunnah.": "માશાઅલ્લાહ ઉત્તમ ઉચ્ચારણ અને ગુન્નહ પર તજવીદના નિયમોનું પાલન.",
  "Minor hesitation on Waqf signs. Revised twice.": "વક્ફના ચિહ્નો પર સામાન્ય અચકાટ. બે વાર પુનરાવર્તન કર્યું.",
  "Abdullah": "અબ્દુલ્લાહ", "Aisha": "આઇશા", "Amina": "આમિના", "Hafsa": "હફસા", "Huzaifa": "હુઝૈફા",
  "Idris": "ઇદ્રીસ", "Ismail": "ઇસ્માઇલ", "Mariya": "મારિયા", "Ruqayyah": "રુકૈયા", "Safiyyah": "સફિય્યા",
  "Sumayyah": "સુમૈયા", "Usman": "ઉસ્માન", "Salim": "સલીમ", "Rashid": "રાશિદ", "Iqbal": "ઇકબાલ",
  "Asif": "આસિફ", "Javed": "જાવેદ", "Yakub": "યાકુબ", "Hanif": "હનીફ", "Aslam": "અસલમ", "Ayub": "અય્યુબ",
  "Imran": "ઇમરાન", "Rafiq": "રફીક", "Nasir": "નાસિર", "Sabir": "સાબિર",
  "Patel": "પટેલ", "Vohra": "વોહરા", "Shaikh": "શેખ", "Mansuri": "મન્સુરી", "Malek": "મલેક",
  "Saiyed": "સૈયદ", "Ghanchi": "ઘાંચી", "Memon": "મેમણ",
  "Principal": "આચાર્ય",
  "Bilal": "બિલાલ",
  "My Child's Profile": "મારા બાળકની પ્રોફાઇલ",
  "My Classes": "મારા વર્ગો",
  "Resend in": "ફરી મોકલો",
  "Syllabus": "અભ્યાસક્રમ",
  "Monday": "સોમવાર", "Tuesday": "મંગળવાર", "Wednesday": "બુધવાર", "Thursday": "ગુરુવાર",
  "Friday": "શુક્રવાર", "Saturday": "શનિવાર", "Sunday": "રવિવાર",
  "MashaAllah recited with sharp memory, exact vocal makharij, and clear Ghunnah.": "માશાઅલ્લાહ તેજ યાદશક્તિ, ચોક્કસ મખારિજ અને સ્પષ્ટ ગુન્નહ સાથે પઢ્યું.",
  "Ahmed is performing exceptionally well in Memorization (95%). Focus more on Arabic to improve overall score. Keep attending regularly!": "અહેમદ યાદશક્તિ / હિફ્ઝમાં (૯૫%) ખૂબ સારું પ્રદર્શન કરે છે. એકંદર ગુણ સુધારવા અરબી પર વધુ ધ્યાન આપો. નિયમિત હાજર રહો!",
  "Reset Demo Data": "ડેમો ડેટા રીસેટ કરો",
  "Already saved – changes will update it": "પહેલેથી સાચવેલ – ફેરફાર કરવાથી અપડેટ થશે",
  "Update Attendance": "હાજરી અપડેટ કરો",
  "Attendance Saved!": "હાજરી સચવાઈ!",
  "Attendance not marked yet": "હાજરી હજી નોંધાઈ નથી",
  "Not marked": "નોંધાયેલ નથી",
  "Last 30 days": "છેલ્લા ૩૦ દિવસ",
  "Sunday is the weekly holiday – no attendance is taken.": "રવિવાર સાપ્તાહિક રજા છે – હાજરી લેવાતી નથી.",
  "Due on the 10th of each month · unpaid after that becomes Overdue": "ફી દર મહિનાની ૧૦ તારીખ સુધીમાં ભરવી · ત્યાર પછી બાકી ફી મુદત વીતેલ ગણાશે",
  "Shift-wise Collection": "શિફ્ટ મુજબ વસૂલાત",
  "still due": "હજી બાકી",
  "Fully collected": "પૂરેપૂરી વસૂલ",
  "Was due by": "છેલ્લી તારીખ હતી",
  "Reason (optional), e.g. Sick leave (informed)": "કારણ (વૈકલ્પિક), દા.ત. બીમારીની રજા (જાણ કરેલ)",
  "Paid on": "ચૂકવણી તારીખ",
  "Paid On": "ચૂકવણી તારીખ",
};

// Case-insensitive lookup map
const gujaratiLowerMap: Record<string, string> = {};
Object.entries(gujaratiDictionary).forEach(([k, v]) => {
  gujaratiLowerMap[k.toLowerCase()] = v;
});

// One regex that matches any dictionary phrase (longest first) as whole words only,
// or else a single English word. Replacing in a single pass means a phrase is never
// matched inside another word ("Mar" in "Mark") and translated output is never re-translated.
const escapeRe = (t: string) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const sortedPhrases = Object.keys(gujaratiDictionary)
  .filter((k) => k.length >= 3 && !/^[0-9\s]+$/.test(k))
  .sort((a, b) => b.length - a.length);
const phraseRegex = new RegExp(
  `(?<![A-Za-z])(?:${sortedPhrases.map(escapeRe).join("|")})(?![A-Za-z])|[A-Za-z]+`,
  "g"
);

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
  const parenMatch = trimmed.match(/^(.+?)\s*\((\d+)\)$/);
  if (parenMatch) {
    const base = parenMatch[1].trim();
    const count = toGujaratiDigits(parenMatch[2]);
    const trans = gujaratiDictionary[base] || gujaratiLowerMap[base.toLowerCase()] || base;
    return `${trans} (${count})`;
  }

  // "X students found" -> "X વિદ્યાર્થીઓ મળ્યા"
  const studentFoundMatch = trimmed.match(/^(\d+)\s+students\s+found$/i);
  if (studentFoundMatch) {
    return `${toGujaratiDigits(studentFoundMatch[1])} વિદ્યાર્થીઓ મળ્યા`;
  }

  // "X books found" -> "X પુસ્તકો મળ્યા"
  const booksFoundMatch = trimmed.match(/^(\d+)\s+books\s+found$/i);
  if (booksFoundMatch) {
    return `${toGujaratiDigits(booksFoundMatch[1])} પુસ્તકો મળ્યા`;
  }

  // "X% present" -> "X% હાજર"
  const presentPctMatch = trimmed.match(/^(\d+)%\s+present$/i);
  if (presentPctMatch) {
    return `${toGujaratiDigits(presentPctMatch[1])}% હાજર`;
  }

  // "X students enrolled" -> "X વિદ્યાર્થીઓ નોંધાયેલ"
  const enrolledMatch = trimmed.match(/^(\d+)\s+students\s+enrolled$/i);
  if (enrolledMatch) {
    return `${toGujaratiDigits(enrolledMatch[1])} વિદ્યાર્થીઓ નોંધાયેલ`;
  }

  // "Due: X" -> "અંતિમ તારીખ: X"
  if (trimmed.startsWith("Due:")) {
    const rest = trimmed.replace("Due:", "").trim();
    return `અંતિમ તારીખ: ${translateText(rest, "gu")}`;
  }

  // Single pass: whole-word phrases first, then leftover single words
  let translated = keyOrText.replace(phraseRegex, (m) =>
    gujaratiDictionary[m] ?? (m.length > 2 ? gujaratiLowerMap[m.toLowerCase()] : undefined) ?? m
  );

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
