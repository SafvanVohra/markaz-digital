import { useState, useEffect, useRef, createContext, useContext } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Home, Users, Bell, MoreHorizontal, Menu, X, ChevronRight,
  QrCode, CheckCircle, XCircle, Clock, Award, FileText,
  Settings, LogOut, User, ChevronDown, Search,
  Plus, Camera, Download, Share2, Star, Calendar, BarChart2, Layers,
  Shield, ArrowRight, CheckSquare, AlertCircle, Info, Sun, Moon,
  Scan, Battery, Signal, ChevronLeft, Edit2, Trash2,
  Phone, GraduationCap, BookMarked, Printer, Eye, Send,
  Wifi, RefreshCw, BookOpen, TrendingUp, Map, Zap,
  MessageCircle, UploadCloud, Lock, Key, UserPlus, Activity,
  AlignLeft, PieChart as PieIcon, Grid, List, Filter, SlidersHorizontal,
  WifiOff, AlertTriangle, Heart, Bookmark, MoreVertical, ArrowUpRight,
  CheckCheck, Paperclip, Image as ImageIcon, Video, Mic,
  Play, RotateCcw, Sliders, Globe, Table, Tag, Wallet, FileSpreadsheet
} from "lucide-react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line,
  RadarChart, Radar, PolarGrid, PolarAngleAxis, AreaChart, Area
} from "recharts";
import {
  LanguageProvider,
  useLanguage,
  LanguageToggle,
  LanguageModal,
  GujaratiDomObserver,
  toGujaratiNum,
  type Language
} from "./translations";

// ─── Helpers ────────────────────────────────────────────────────────────────
function getIslamicDate(lang?: Language): string {
  try {
    const today = new Date();
    const formatter = new Intl.DateTimeFormat("en-TN-u-ca-islamic-umalqura", {
      day: "numeric",
      month: "long",
      year: "numeric"
    });
    const str = formatter.format(today);
    const dateStr = str.includes("AH") ? str : str + " AH";
    if (lang === "gu") {
      return toGujaratiNum(
        dateStr
          .replace("AH", "હિજરી")
          .replace("Rabi' I", "રબીઉલ અવ્વલ")
          .replace("Rabi' II", "રબીઉસ્સાની")
          .replace("Jumada I", "જમાદિલ અવ્વલ")
          .replace("Jumada II", "જમાદિસ્સાની")
          .replace("Rajab", "રજબ")
          .replace("Sha'ban", "શાબાન")
          .replace("Ramadan", "રમઝાન")
          .replace("Shawwal", "શવ્વાલ")
          .replace("Dhu'l-Qi'dah", "ઝુલ કાદહ")
          .replace("Dhu'l-Hijjah", "ઝુલ હિજ્જહ")
          .replace("Muharram", "મુહર્રમ")
          .replace("Safar", "સફર")
      );
    }
    return dateStr;
  } catch (e) {
    return lang === "gu" ? "૧૩ રબીઉલ અવ્વલ ૧૪૪૮ હિજરી" : "13 Rabi' I 1448 AH";
  }
}

// ─── Types ─────────────────────────────────────────────────────────────────
type Screen =
  | "splash" | "onboarding" | "welcome" | "login" | "forgot_password"
  | "otp_verify" | "reset_success"
  | "admin_dashboard" | "student_list" | "add_student" | "student_profile" | "edit_student"
  | "teacher_list" | "add_teacher" | "teacher_profile"
  | "class_management" | "batch_management"
  | "attendance_dashboard" | "student_attendance" | "teacher_attendance_admin"
  | "qr_generator" | "qr_scan" | "qr_success" | "qr_error"
  | "exam_dashboard" | "create_exam" | "subject_management" | "marks_entry" | "marksheet"
  | "announcements" | "compose_announcement" | "reports" | "analytics"
  | "school_settings"
  | "teacher_dashboard" | "teacher_attendance" | "teacher_homework"
  | "homework_detail" | "leave_request" | "teacher_profile_screen"
  | "parent_dashboard" | "parent_attendance" | "homework" | "homework_detail_parent"
  | "timetable" | "progress_analytics" | "student_profile_parent"
  | "settings" | "profile"
  | "loading_skeleton" | "empty_state" | "error_state" | "notifications"
  | "library_dashboard" | "library_books" | "issue_book" | "return_book" | "borrowers_list" | "add_book"
  | "quran_sabak_entry" | "quran_progress" | "today_quran_teacher" | "admin_quran_progress"
  | "fee_dashboard" | "collect_fee" | "student_fees"
  | "academic_calendar"
  | "hifz_kaifiyat" | "teacher_attendance_record" | "attendance_list_present" | "attendance_list_absent"
  | "teacher_fees" | "teacher_collect_fee" | "teacher_absent_list" | "student_leave" | "teacher_leave_requests"
  | "parent_fees" | "attendance_list_filtered" | "class_attendance_report";

type Role = "admin" | "principal" | "teacher" | "parent" | null;

// ─── QURAN MASTER DATASET ───────────────────────────────────────────────────
export interface QuranSurah {
  id: number;
  name: string;
  arabic: string;
  totalAyahs: number;
  juz: number;
}

export const quranSurahs: QuranSurah[] = [
  { id: 1, name: "Al-Fatiha", arabic: "الفاتحة", totalAyahs: 7, juz: 1 },
  { id: 2, name: "Al-Baqarah", arabic: "البقرة", totalAyahs: 286, juz: 1 },
  { id: 3, name: "Ali 'Imran", arabic: "آل عمران", totalAyahs: 200, juz: 3 },
  { id: 4, name: "An-Nisa", arabic: "النساء", totalAyahs: 176, juz: 4 },
  { id: 5, name: "Al-Ma'idah", arabic: "المائدة", totalAyahs: 120, juz: 6 },
  { id: 6, name: "Al-An'am", arabic: "الأنعام", totalAyahs: 165, juz: 7 },
  { id: 7, name: "Al-A'raf", arabic: "الأعراف", totalAyahs: 206, juz: 8 },
  { id: 8, name: "Al-Anfal", arabic: "الأنفال", totalAyahs: 75, juz: 9 },
  { id: 9, name: "At-Tawbah", arabic: "التوبة", totalAyahs: 129, juz: 10 },
  { id: 10, name: "Yunus", arabic: "يونس", totalAyahs: 109, juz: 11 },
  { id: 11, name: "Hud", arabic: "هود", totalAyahs: 123, juz: 11 },
  { id: 12, name: "Yusuf", arabic: "يوسف", totalAyahs: 111, juz: 12 },
  { id: 13, name: "Ar-Ra'd", arabic: "الرعد", totalAyahs: 43, juz: 13 },
  { id: 14, name: "Ibrahim", arabic: "إبراهيم", totalAyahs: 52, juz: 13 },
  { id: 15, name: "Al-Hijr", arabic: "الحجر", totalAyahs: 99, juz: 14 },
  { id: 16, name: "An-Nahl", arabic: "النحل", totalAyahs: 128, juz: 14 },
  { id: 17, name: "Al-Isra", arabic: "الإسراء", totalAyahs: 111, juz: 15 },
  { id: 18, name: "Al-Kahf", arabic: "الكهف", totalAyahs: 110, juz: 15 },
  { id: 19, name: "Maryam", arabic: "مريم", totalAyahs: 98, juz: 16 },
  { id: 20, name: "Ta-Ha", arabic: "طه", totalAyahs: 135, juz: 16 },
  { id: 21, name: "Al-Anbiya", arabic: "الأنبياء", totalAyahs: 112, juz: 17 },
  { id: 22, name: "Al-Hajj", arabic: "الحج", totalAyahs: 78, juz: 17 },
  { id: 23, name: "Al-Mu'minun", arabic: "المؤمنون", totalAyahs: 118, juz: 18 },
  { id: 24, name: "An-Nur", arabic: "النور", totalAyahs: 64, juz: 18 },
  { id: 25, name: "Al-Furqan", arabic: "الفرقان", totalAyahs: 77, juz: 18 },
  { id: 26, name: "Ash-Shu'ara", arabic: "الشعراء", totalAyahs: 227, juz: 19 },
  { id: 27, name: "An-Naml", arabic: "النمل", totalAyahs: 93, juz: 19 },
  { id: 28, name: "Al-Qasas", arabic: "القصص", totalAyahs: 88, juz: 20 },
  { id: 29, name: "Al-Ankabut", arabic: "العنكبوت", totalAyahs: 69, juz: 20 },
  { id: 30, name: "Ar-Rum", arabic: "الروم", totalAyahs: 60, juz: 21 },
  { id: 31, name: "Luqman", arabic: "لقمان", totalAyahs: 34, juz: 21 },
  { id: 32, name: "As-Sajdah", arabic: "السجدة", totalAyahs: 30, juz: 21 },
  { id: 33, name: "Al-Ahzab", arabic: "الأحزاب", totalAyahs: 73, juz: 21 },
  { id: 34, name: "Saba", arabic: "سبإ", totalAyahs: 54, juz: 22 },
  { id: 35, name: "Fatir", arabic: "فاطر", totalAyahs: 45, juz: 22 },
  { id: 36, name: "Ya-Sin", arabic: "يس", totalAyahs: 83, juz: 22 },
  { id: 37, name: "As-Saffat", arabic: "الصافات", totalAyahs: 182, juz: 23 },
  { id: 38, name: "Sad", arabic: "ص", totalAyahs: 88, juz: 23 },
  { id: 39, name: "Az-Zumar", arabic: "الزمر", totalAyahs: 75, juz: 23 },
  { id: 40, name: "Ghafir", arabic: "غافر", totalAyahs: 85, juz: 24 },
  { id: 41, name: "Fussilat", arabic: "فصلت", totalAyahs: 54, juz: 24 },
  { id: 42, name: "Ash-Shura", arabic: "الشورى", totalAyahs: 53, juz: 25 },
  { id: 43, name: "Az-Zukhruf", arabic: "الزخرف", totalAyahs: 89, juz: 25 },
  { id: 44, name: "Ad-Dukhan", arabic: "الدخان", totalAyahs: 59, juz: 25 },
  { id: 45, name: "Al-Jathiyah", arabic: "الجاثية", totalAyahs: 37, juz: 25 },
  { id: 46, name: "Al-Ahqaf", arabic: "الأحقاف", totalAyahs: 35, juz: 26 },
  { id: 47, name: "Muhammad", arabic: "محمد", totalAyahs: 38, juz: 26 },
  { id: 48, name: "Al-Fath", arabic: "الفتح", totalAyahs: 29, juz: 26 },
  { id: 49, name: "Al-Hujurat", arabic: "الحجرات", totalAyahs: 18, juz: 26 },
  { id: 50, name: "Qaf", arabic: "ق", totalAyahs: 45, juz: 26 },
  { id: 51, name: "Adh-Dhariyat", arabic: "الذاريات", totalAyahs: 60, juz: 26 },
  { id: 52, name: "At-Tur", arabic: "الطور", totalAyahs: 49, juz: 27 },
  { id: 53, name: "An-Najm", arabic: "النجم", totalAyahs: 62, juz: 27 },
  { id: 54, name: "Al-Qamar", arabic: "القمر", totalAyahs: 55, juz: 27 },
  { id: 55, name: "Ar-Rahman", arabic: "الرحمن", totalAyahs: 78, juz: 27 },
  { id: 56, name: "Al-Waqi'ah", arabic: "الواقعة", totalAyahs: 96, juz: 27 },
  { id: 57, name: "Al-Hadid", arabic: "الحديد", totalAyahs: 29, juz: 27 },
  { id: 58, name: "Al-Mujadila", arabic: "المجادلة", totalAyahs: 22, juz: 28 },
  { id: 59, name: "Al-Hashr", arabic: "الحشر", totalAyahs: 24, juz: 28 },
  { id: 60, name: "Al-Mumtahanah", arabic: "الممتحنة", totalAyahs: 13, juz: 28 },
  { id: 61, name: "As-Saff", arabic: "الصف", totalAyahs: 14, juz: 28 },
  { id: 62, name: "Al-Jumu'ah", arabic: "الجمعة", totalAyahs: 11, juz: 28 },
  { id: 63, name: "Al-Munafiqun", arabic: "المنافقون", totalAyahs: 11, juz: 28 },
  { id: 64, name: "At-Taghabun", arabic: "التغابن", totalAyahs: 18, juz: 28 },
  { id: 65, name: "At-Talaq", arabic: "الطلاق", totalAyahs: 12, juz: 28 },
  { id: 66, name: "At-Tahrim", arabic: "التحريم", totalAyahs: 12, juz: 28 },
  { id: 67, name: "Al-Mulk", arabic: "الملك", totalAyahs: 30, juz: 29 },
  { id: 68, name: "Al-Qalam", arabic: "القلم", totalAyahs: 52, juz: 29 },
  { id: 69, name: "Al-Haqqah", arabic: "الحاقة", totalAyahs: 52, juz: 29 },
  { id: 70, name: "Al-Ma'arij", arabic: "المعارج", totalAyahs: 44, juz: 29 },
  { id: 71, name: "Nuh", arabic: "نوح", totalAyahs: 28, juz: 29 },
  { id: 72, name: "Al-Jinn", arabic: "الجن", totalAyahs: 28, juz: 29 },
  { id: 73, name: "Al-Muzzammil", arabic: "المزمل", totalAyahs: 20, juz: 29 },
  { id: 74, name: "Al-Muddaththir", arabic: "المدثر", totalAyahs: 56, juz: 29 },
  { id: 75, name: "Al-Qiyamah", arabic: "القيامة", totalAyahs: 40, juz: 29 },
  { id: 76, name: "Al-Insan", arabic: "الإنسان", totalAyahs: 31, juz: 29 },
  { id: 77, name: "Al-Mursalat", arabic: "المرسلات", totalAyahs: 50, juz: 29 },
  { id: 78, name: "An-Naba", arabic: "النبإ", totalAyahs: 40, juz: 30 },
  { id: 79, name: "An-Nazi'at", arabic: "النازعات", totalAyahs: 46, juz: 30 },
  { id: 80, name: "Abasa", arabic: "عبس", totalAyahs: 42, juz: 30 },
  { id: 81, name: "At-Takwir", arabic: "التكوير", totalAyahs: 29, juz: 30 },
  { id: 82, name: "Al-Infitar", arabic: "الانفطار", totalAyahs: 19, juz: 30 },
  { id: 83, name: "Al-Mutaffifin", arabic: "المطففين", totalAyahs: 36, juz: 30 },
  { id: 84, name: "Al-Inshiqaq", arabic: "الانشقاق", totalAyahs: 25, juz: 30 },
  { id: 85, name: "Al-Buruj", arabic: "البروج", totalAyahs: 22, juz: 30 },
  { id: 86, name: "At-Tariq", arabic: "الطارق", totalAyahs: 17, juz: 30 },
  { id: 87, name: "Al-A'la", arabic: "الأعلى", totalAyahs: 19, juz: 30 },
  { id: 88, name: "Al-Ghashiyah", arabic: "الغاشية", totalAyahs: 26, juz: 30 },
  { id: 89, name: "Al-Fajr", arabic: "الفجر", totalAyahs: 30, juz: 30 },
  { id: 90, name: "Al-Balad", arabic: "البلد", totalAyahs: 20, juz: 30 },
  { id: 91, name: "Ash-Shams", arabic: "الشمس", totalAyahs: 15, juz: 30 },
  { id: 92, name: "Al-Layl", arabic: "الليل", totalAyahs: 21, juz: 30 },
  { id: 93, name: "Ad-Duha", arabic: "الضحى", totalAyahs: 11, juz: 30 },
  { id: 94, name: "Ash-Sharh", arabic: "الشرح", totalAyahs: 8, juz: 30 },
  { id: 95, name: "At-Tin", arabic: "التين", totalAyahs: 8, juz: 30 },
  { id: 96, name: "Al-Alaq", arabic: "العلق", totalAyahs: 19, juz: 30 },
  { id: 97, name: "Al-Qadr", arabic: "القدر", totalAyahs: 5, juz: 30 },
  { id: 98, name: "Al-Bayyinah", arabic: "البينة", totalAyahs: 8, juz: 30 },
  { id: 99, name: "Az-Zalzalah", arabic: "الزلزلة", totalAyahs: 8, juz: 30 },
  { id: 100, name: "Al-Adiyat", arabic: "العاديات", totalAyahs: 11, juz: 30 },
  { id: 101, name: "Al-Qari'ah", arabic: "القارعة", totalAyahs: 11, juz: 30 },
  { id: 102, name: "At-Takathur", arabic: "التكاثر", totalAyahs: 8, juz: 30 },
  { id: 103, name: "Al-Asr", arabic: "العصر", totalAyahs: 3, juz: 30 },
  { id: 104, name: "Al-Humazah", arabic: "الهمزة", totalAyahs: 9, juz: 30 },
  { id: 105, name: "Al-Fil", arabic: "الفيل", totalAyahs: 5, juz: 30 },
  { id: 106, name: "Quraysh", arabic: "قريش", totalAyahs: 4, juz: 30 },
  { id: 107, name: "Al-Ma'un", arabic: "الماعون", totalAyahs: 7, juz: 30 },
  { id: 108, name: "Al-Kawthar", arabic: "الكوثر", totalAyahs: 3, juz: 30 },
  { id: 109, name: "Al-Kafirun", arabic: "الكافرون", totalAyahs: 6, juz: 30 },
  { id: 110, name: "An-Nasr", arabic: "النصر", totalAyahs: 3, juz: 30 },
  { id: 111, name: "Al-Masad", arabic: "المسد", totalAyahs: 5, juz: 30 },
  { id: 112, name: "Al-Ikhlas", arabic: "الإخلاص", totalAyahs: 4, juz: 30 },
  { id: 113, name: "Al-Falaq", arabic: "الفلق", totalAyahs: 5, juz: 30 },
  { id: 114, name: "An-Nas", arabic: "الناس", totalAyahs: 6, juz: 30 }
];

export interface StudentQuranProfile {
  studentId: number;
  studentName: string;
  roll: string;
  class: string;
  teacherId: number;
  teacherName: string;
  currentJuz: number;
  currentSurahId: number;
  currentSurahName: string;
  lastStartAyah: number;
  lastCompletedAyah: number;
  totalSurahAyahs: number;
  updatedToday: boolean;
  lastUpdatedDate: string;
}

export const initialStudentQuranProfiles: StudentQuranProfile[] = [
  {
    studentId: 1,
    studentName: "Ahmed Bilal",
    roll: "MD-001",
    class: "Quran Para 4–10",
    teacherId: 1,
    teacherName: "Qari Saeed Ahmed",
    currentJuz: 7,
    currentSurahId: 5,
    currentSurahName: "Al-Ma'idah",
    lastStartAyah: 83,
    lastCompletedAyah: 96,
    totalSurahAyahs: 120,
    updatedToday: true,
    lastUpdatedDate: "2026-08-26"
  },
  {
    studentId: 2,
    studentName: "Fatimah Siddiqui",
    roll: "MD-002",
    class: "Amma",
    teacherId: 3,
    teacherName: "Maulana Zubair Hussain",
    currentJuz: 30,
    currentSurahId: 78,
    currentSurahName: "An-Naba",
    lastStartAyah: 1,
    lastCompletedAyah: 20,
    totalSurahAyahs: 40,
    updatedToday: true,
    lastUpdatedDate: "2026-08-26"
  },
  {
    studentId: 3,
    studentName: "Umar Farooq",
    roll: "MD-003",
    class: "High Class 1",
    teacherId: 2,
    teacherName: "Hafiz Tariq Mehmood",
    currentJuz: 12,
    currentSurahId: 11,
    currentSurahName: "Hud",
    lastStartAyah: 25,
    lastCompletedAyah: 50,
    totalSurahAyahs: 123,
    updatedToday: false,
    lastUpdatedDate: "2026-08-25"
  },
  {
    studentId: 4,
    studentName: "Zainab Khalid",
    roll: "MD-004",
    class: "Quran Para 1–3",
    teacherId: 1,
    teacherName: "Qari Saeed Ahmed",
    currentJuz: 2,
    currentSurahId: 2,
    currentSurahName: "Al-Baqarah",
    lastStartAyah: 142,
    lastCompletedAyah: 152,
    totalSurahAyahs: 286,
    updatedToday: false,
    lastUpdatedDate: "2026-08-25"
  },
  {
    studentId: 5,
    studentName: "Hassan Raza",
    roll: "MD-005",
    class: "Qaida 1",
    teacherId: 4,
    teacherName: "Ustad Bilal Khan",
    currentJuz: 1,
    currentSurahId: 1,
    currentSurahName: "Al-Fatiha",
    lastStartAyah: 1,
    lastCompletedAyah: 7,
    totalSurahAyahs: 7,
    updatedToday: true,
    lastUpdatedDate: "2026-08-26"
  },
  {
    studentId: 6,
    studentName: "Maryam Anwar",
    roll: "MD-006",
    class: "Quran Para 11–20",
    teacherId: 5,
    teacherName: "Qari Noman Farooqi",
    currentJuz: 15,
    currentSurahId: 17,
    currentSurahName: "Al-Isra",
    lastStartAyah: 1,
    lastCompletedAyah: 15,
    totalSurahAyahs: 111,
    updatedToday: false,
    lastUpdatedDate: "2026-08-24"
  },
  {
    studentId: 7,
    studentName: "Ibrahim Yusuf",
    roll: "MD-007",
    class: "Takhti",
    teacherId: 4,
    teacherName: "Ustad Bilal Khan",
    currentJuz: 1,
    currentSurahId: 1,
    currentSurahName: "Al-Fatiha",
    lastStartAyah: 1,
    lastCompletedAyah: 4,
    totalSurahAyahs: 7,
    updatedToday: false,
    lastUpdatedDate: "2026-08-25"
  },
  {
    studentId: 8,
    studentName: "Khadijah Omar",
    roll: "MD-008",
    class: "Qaida 2",
    teacherId: 4,
    teacherName: "Ustad Bilal Khan",
    currentJuz: 30,
    currentSurahId: 112,
    currentSurahName: "Al-Ikhlas",
    lastStartAyah: 1,
    lastCompletedAyah: 4,
    totalSurahAyahs: 4,
    updatedToday: true,
    lastUpdatedDate: "2026-08-26"
  },
  // Remaining students: [id, name, roll, class, teacherId, teacher, juz, surahId, surah, from, to, surahAyahs, updatedToday, lastDate]
  ...([
    [9, "Yusuf Patel", "MD-009", "Takhti", 4, "Ustad Bilal Khan", 1, 1, "Al-Fatiha", 1, 3, 7, true, "2026-08-26"],
    [10, "Aisha Vohra", "MD-010", "Takhti", 4, "Ustad Bilal Khan", 1, 1, "Al-Fatiha", 1, 5, 7, false, "2026-08-25"],
    [11, "Bilal Shaikh", "MD-011", "Qaida 1", 4, "Ustad Bilal Khan", 30, 114, "An-Nas", 1, 6, 6, true, "2026-08-26"],
    [12, "Ruqayyah Mansuri", "MD-012", "Qaida 1", 4, "Ustad Bilal Khan", 30, 113, "Al-Falaq", 1, 5, 5, true, "2026-08-26"],
    [13, "Hamza Malek", "MD-013", "Qaida 2", 4, "Ustad Bilal Khan", 30, 108, "Al-Kawthar", 1, 3, 3, false, "2026-08-25"],
    [14, "Sumayyah Saiyed", "MD-014", "Qaida 2", 4, "Ustad Bilal Khan", 30, 103, "Al-Asr", 1, 3, 3, true, "2026-08-26"],
    [15, "Abdullah Ghanchi", "MD-015", "Amma", 3, "Maulana Zubair Hussain", 30, 79, "An-Nazi'at", 1, 26, 46, true, "2026-08-26"],
    [16, "Hafsa Memon", "MD-016", "Amma", 3, "Maulana Zubair Hussain", 30, 78, "An-Naba", 21, 40, 40, false, "2026-08-25"],
    [17, "Usman Vohra", "MD-017", "Quran Para 1–3", 1, "Qari Saeed Ahmed", 3, 3, "Al-Imran", 1, 20, 200, true, "2026-08-26"],
    [18, "Mariya Patel", "MD-018", "Quran Para 4–10", 1, "Qari Saeed Ahmed", 5, 4, "An-Nisa", 24, 35, 176, true, "2026-08-26"],
    [19, "Ismail Shaikh", "MD-019", "Quran Para 11–20", 5, "Qari Noman Farooqi", 16, 18, "Al-Kahf", 75, 98, 110, false, "2026-08-25"],
    [20, "Zubair Malek", "MD-020", "Quran Para 21–30", 5, "Qari Noman Farooqi", 23, 36, "Ya-Sin", 28, 60, 83, true, "2026-08-26"],
    [21, "Safiyyah Mansuri", "MD-021", "Quran Para 21–30", 5, "Qari Noman Farooqi", 26, 46, "Al-Ahqaf", 1, 14, 35, true, "2026-08-26"],
    [22, "Idris Saiyed", "MD-022", "High Class 1", 2, "Hafiz Tariq Mehmood", 13, 12, "Yusuf", 53, 75, 111, true, "2026-08-26"],
    [23, "Huzaifa Memon", "MD-023", "High Class 2", 2, "Hafiz Tariq Mehmood", 18, 23, "Al-Mu'minun", 1, 50, 118, false, "2026-08-24"],
    [24, "Amina Ghanchi", "MD-024", "High Class 2", 2, "Hafiz Tariq Mehmood", 19, 26, "Ash-Shu'ara", 1, 51, 227, true, "2026-08-26"],
  ] as const).map(([studentId, studentName, roll, cls, teacherId, teacherName, currentJuz, currentSurahId, currentSurahName, lastStartAyah, lastCompletedAyah, totalSurahAyahs, updatedToday, lastUpdatedDate]): StudentQuranProfile => ({
    studentId, studentName, roll, class: cls, teacherId, teacherName, currentJuz, currentSurahId, currentSurahName, lastStartAyah, lastCompletedAyah, totalSurahAyahs, updatedToday, lastUpdatedDate,
  })),
];

export interface QuranDailyLog {
  id: number;
  studentId: number;
  studentName: string;
  teacherId: number;
  teacherName: string;
  date: string;
  juz: number;
  surahId: number;
  surahName: string;
  startAyah: number;
  endAyah: number;
  lessonType: "continue" | "repeat" | "custom";
  performance: "Excellent" | "Good" | "Needs Practice";
  mistakes: number;
  notes: string;
  timestamp: string;
}

export const initialQuranDailyLogs: QuranDailyLog[] = [
  {
    id: 101,
    studentId: 1,
    studentName: "Ahmed Bilal",
    teacherId: 1,
    teacherName: "Qari Saeed Ahmed",
    date: "2026-08-26",
    juz: 7,
    surahId: 5,
    surahName: "Al-Ma'idah",
    startAyah: 83,
    endAyah: 96,
    lessonType: "continue",
    performance: "Excellent",
    mistakes: 1,
    notes: "MashaAllah excellent recitation with clear tajweed.",
    timestamp: "2026-08-26 10:15 AM"
  },
  {
    id: 102,
    studentId: 2,
    studentName: "Fatimah Siddiqui",
    teacherId: 3,
    teacherName: "Maulana Zubair Hussain",
    date: "2026-08-26",
    juz: 30,
    surahId: 78,
    surahName: "An-Naba",
    startAyah: 1,
    endAyah: 20,
    lessonType: "continue",
    performance: "Good",
    mistakes: 2,
    notes: "Needs slight practice on Makhraj of Qaaf.",
    timestamp: "2026-08-26 11:30 AM"
  },
  {
    id: 103,
    studentId: 5,
    studentName: "Hassan Raza",
    teacherId: 4,
    teacherName: "Ustad Bilal Khan",
    date: "2026-08-26",
    juz: 1,
    surahId: 1,
    surahName: "Al-Fatiha",
    startAyah: 1,
    endAyah: 7,
    lessonType: "repeat",
    performance: "Excellent",
    mistakes: 0,
    notes: "Perfect recitation.",
    timestamp: "2026-08-26 09:00 AM"
  }
];

// ─── Mock Data ──────────────────────────────────────────────────────────────
const quranSabakData = [
  {
    id: 1,
    studentId: 1,
    studentName: "Ahmed Bilal",
    roll: "MD-001",
    class: "Quran Para 4–10",
    currentPara: 7,
    paraName: "Para 7 - Wa Iza Sami'u",
    currentSurah: "Surah Al-Ma'idah",
    linesReadToday: 18,
    totalLinesInPara: 240,
    linesCompletedTotal: 145,
    sabak: "Para 7, Surah Al-Ma'idah (Ayah 83-96)",
    sabki: "Para 6 (Wa Law Annana) - Full",
    manzil: "Para 1 & Para 2 Revision",
    grade: "Mumtaz (Excellent)",
    gradeColor: "bg-emerald-100 text-emerald-800 border-emerald-300",
    teacherNotes: "MashaAllah excellent pronunciation and tajweed rules followed on Ghunnah.",
    date: "Today, 4 Aug 2026",
    teacherName: "Qari Saeed Ahmed"
  },
  {
    id: 2,
    studentId: 2,
    studentName: "Fatimah Siddiqui",
    roll: "MD-002",
    class: "Amma",
    currentPara: 30,
    paraName: "Para 30 - Amma Yatasa'alun",
    currentSurah: "Surah An-Naba",
    linesReadToday: 12,
    totalLinesInPara: 240,
    linesCompletedTotal: 180,
    sabak: "Surah An-Naba (Ayah 1-20)",
    sabki: "Surah An-Nazi'at",
    manzil: "Surah Abasa to An-Nas",
    grade: "Jayyid (Good)",
    gradeColor: "bg-blue-100 text-blue-800 border-blue-300",
    teacherNotes: "Needs slight practice on Makhraj of Qaaf and Taa.",
    date: "Today, 4 Aug 2026",
    teacherName: "Maulana Zubair Hussain"
  },
  {
    id: 3,
    studentId: 3,
    studentName: "Umar Farooq",
    roll: "MD-003",
    class: "High Class 1",
    currentPara: 12,
    paraName: "Para 12 - Wa Ma Min Dabbah",
    currentSurah: "Surah Hud",
    linesReadToday: 22,
    totalLinesInPara: 240,
    linesCompletedTotal: 210,
    sabak: "Para 12, Surah Hud (Ayah 25-50)",
    sabki: "Para 11 (Yatazeron)",
    manzil: "Para 3 & 4",
    grade: "Mumtaz (Excellent)",
    gradeColor: "bg-emerald-100 text-emerald-800 border-emerald-300",
    teacherNotes: "Fluency is very good.",
    date: "Today, 4 Aug 2026",
    teacherName: "Hafiz Tariq Mehmood"
  }
];

const feeRecordsData = [
  { id: 1, studentId: 1, name: "Ahmed Bilal", roll: "MD-001", class: "Quran Para 4–10", amount: 1200, month: "August 2026", status: "Pending", paidDate: "-", receiptNo: "-", phone: "+91 98765 43210" },
  { id: 2, studentId: 2, name: "Fatimah Siddiqui", roll: "MD-002", class: "Amma", amount: 1000, month: "August 2026", status: "Paid", paidDate: "01 Aug 2026", receiptNo: "REC-9915", phone: "+91 98765 43211" },
  { id: 3, studentId: 3, name: "Umar Farooq", roll: "MD-003", class: "High Class 1", amount: 1500, month: "August 2026", status: "Pending", paidDate: "-", receiptNo: "-", phone: "+91 98765 43212" },
  { id: 4, studentId: 4, name: "Zainab Khalid", roll: "MD-004", class: "Quran Para 1–3", amount: 900, month: "August 2026", status: "Overdue", paidDate: "-", receiptNo: "-", phone: "+91 98765 43213" },
  { id: 5, studentId: 5, name: "Hassan Raza", roll: "MD-005", class: "Qaida 1", amount: 800, month: "August 2026", status: "Paid", paidDate: "03 Aug 2026", receiptNo: "REC-9940", phone: "+91 98765 43214" },
  { id: 6, studentId: 6, name: "Maryam Anwar", roll: "MD-006", class: "Quran Para 11–20", amount: 1100, month: "August 2026", status: "Pending", paidDate: "-", receiptNo: "-", phone: "+91 98765 43215" },
  { id: 7, studentId: 7, name: "Ibrahim Yusuf", roll: "MD-007", class: "Takhti", amount: 700, month: "August 2026", status: "Overdue", paidDate: "-", receiptNo: "-", phone: "+91 98765 43216" },
];

type FeeRecord = typeof feeRecordsData[number];

const libraryBooks = [
  { id: 1, title: "Tafsir Ibn Kathir (Vol 1-10)", author: "Hafiz Ibn Kathir", category: "Quran & Tafseer", isbn: "LIB-101", rack: "A-01", total: 5, available: 3, copies: "5 Sets", bg: "bg-emerald-50 text-emerald-700 border-emerald-200" },
  { id: 2, title: "Sahih al-Bukhari (Full Set)", author: "Imam Al-Bukhari", category: "Hadith", isbn: "LIB-202", rack: "B-03", total: 4, available: 1, copies: "4 Sets", bg: "bg-amber-50 text-amber-700 border-amber-200" },
  { id: 3, title: "Riyad as-Salihin", author: "Imam An-Nawawi", category: "Hadith", isbn: "LIB-205", rack: "B-05", total: 10, available: 7, copies: "10 Copies", bg: "bg-blue-50 text-blue-700 border-blue-200" },
  { id: 4, title: "Al-Hidayah (Fiqh Hanafi)", author: "Burhan al-Din al-Marghinani", category: "Fiqh", isbn: "LIB-301", rack: "C-02", total: 6, available: 2, copies: "6 Copies", bg: "bg-purple-50 text-purple-700 border-purple-200" },
  { id: 5, title: "Seerat Ibn Hisham", author: "Ibn Hisham", category: "Seerah", isbn: "LIB-401", rack: "D-01", total: 8, available: 6, copies: "8 Copies", bg: "bg-rose-50 text-rose-700 border-rose-200" },
  { id: 6, title: "Al-Ajurrumiyyah & Sharh", author: "Ibn Adjurrum", category: "Arabic Language", isbn: "LIB-502", rack: "E-04", total: 12, available: 9, copies: "12 Copies", bg: "bg-indigo-50 text-indigo-700 border-indigo-200" },
];

const borrowedBooksData = [
  { id: 101, bookTitle: "Sahih al-Bukhari (Vol 2)", borrowerName: "Ahmed Bilal", borrowerRole: "Student (MD-001)", issueDate: "10 Aug 2026", dueDate: "24 Aug 2026", status: "overdue", daysOverdue: 2 },
  { id: 102, bookTitle: "Al-Hidayah (Vol 1)", borrowerName: "Qari Saeed Ahmed", borrowerRole: "Teacher", issueDate: "18 Aug 2026", dueDate: "01 Sep 2026", status: "active", daysOverdue: 0 },
  { id: 103, bookTitle: "Seerat Ibn Hisham", borrowerName: "Umar Farooq", borrowerRole: "Student (MD-003)", issueDate: "20 Aug 2026", dueDate: "03 Sep 2026", status: "active", daysOverdue: 0 },
  { id: 104, bookTitle: "Tafsir Ibn Kathir (Vol 3)", borrowerName: "Hafiz Tariq Mehmood", borrowerRole: "Teacher", issueDate: "05 Aug 2026", dueDate: "19 Aug 2026", status: "overdue", daysOverdue: 7 },
];

const students = [
  { id: 1, name: "Ahmed Bilal", class: "Quran Para 4–10", roll: "MD-001", attendance: 94, photo: "AB", guardian: "Muhammad Bilal", phone: "+91 98765 43210", shift: "Morning", fee: "₹1,200", status: "active" },
  { id: 2, name: "Fatimah Siddiqui", class: "Amma", roll: "MD-002", attendance: 88, photo: "FS", guardian: "Abdul Siddiqui", phone: "+91 98765 43211", shift: "Morning", fee: "₹1,000", status: "active" },
  { id: 3, name: "Umar Farooq", class: "High Class 1", roll: "MD-003", attendance: 97, photo: "UF", guardian: "Farooq Ahmed", phone: "+91 98765 43212", shift: "Evening", fee: "₹1,500", status: "active" },
  { id: 4, name: "Zainab Khalid", class: "Quran Para 1–3", roll: "MD-004", attendance: 79, photo: "ZK", guardian: "Khalid Mahmood", phone: "+91 98765 43213", shift: "Afternoon", fee: "₹900", status: "warning" },
  { id: 5, name: "Hassan Raza", class: "Qaida 1", roll: "MD-005", attendance: 91, photo: "HR", guardian: "Raza Ali", phone: "+91 98765 43214", shift: "Morning", fee: "₹800", status: "active" },
  { id: 6, name: "Maryam Anwar", class: "Quran Para 11–20", roll: "MD-006", attendance: 85, photo: "MA", guardian: "Anwar Hussain", phone: "+91 98765 43215", shift: "Evening", fee: "₹1,100", status: "active" },
  { id: 7, name: "Ibrahim Yusuf", class: "Takhti", roll: "MD-007", attendance: 72, photo: "IY", guardian: "Yusuf Ali", phone: "+91 98765 43216", shift: "Morning", fee: "₹700", status: "warning" },
  { id: 8, name: "Khadijah Omar", class: "Qaida 2", roll: "MD-008", attendance: 95, photo: "KO", guardian: "Omar Farhan", phone: "+91 98765 43217", shift: "Afternoon", fee: "₹850", status: "active" },
  { id: 9, name: "Yusuf Patel", class: "Takhti", roll: "MD-009", attendance: 92, photo: "YP", guardian: "Ismail Patel", phone: "+91 98765 43209", shift: "Morning", fee: "₹700", status: "active" },
  { id: 10, name: "Aisha Vohra", class: "Takhti", roll: "MD-010", attendance: 96, photo: "AV", guardian: "Salim Vohra", phone: "+91 98765 43210", shift: "Morning", fee: "₹700", status: "active" },
  { id: 11, name: "Bilal Shaikh", class: "Qaida 1", roll: "MD-011", attendance: 89, photo: "BS", guardian: "Rashid Shaikh", phone: "+91 98765 43211", shift: "Morning", fee: "₹800", status: "active" },
  { id: 12, name: "Ruqayyah Mansuri", class: "Qaida 1", roll: "MD-012", attendance: 93, photo: "RM", guardian: "Iqbal Mansuri", phone: "+91 98765 43212", shift: "Morning", fee: "₹800", status: "active" },
  { id: 13, name: "Hamza Malek", class: "Qaida 2", roll: "MD-013", attendance: 86, photo: "HM", guardian: "Asif Malek", phone: "+91 98765 43213", shift: "Afternoon", fee: "₹850", status: "active" },
  { id: 14, name: "Sumayyah Saiyed", class: "Qaida 2", roll: "MD-014", attendance: 98, photo: "SS", guardian: "Javed Saiyed", phone: "+91 98765 43214", shift: "Afternoon", fee: "₹850", status: "active" },
  { id: 15, name: "Abdullah Ghanchi", class: "Amma", roll: "MD-015", attendance: 90, photo: "AG", guardian: "Yakub Ghanchi", phone: "+91 98765 43215", shift: "Morning", fee: "₹1,000", status: "active" },
  { id: 16, name: "Hafsa Memon", class: "Amma", roll: "MD-016", attendance: 94, photo: "HM", guardian: "Farooq Memon", phone: "+91 98765 43216", shift: "Morning", fee: "₹1,000", status: "active" },
  { id: 17, name: "Usman Vohra", class: "Quran Para 1–3", roll: "MD-017", attendance: 87, photo: "UV", guardian: "Hanif Vohra", phone: "+91 98765 43217", shift: "Afternoon", fee: "₹900", status: "active" },
  { id: 18, name: "Mariya Patel", class: "Quran Para 4–10", roll: "MD-018", attendance: 95, photo: "MP", guardian: "Aslam Patel", phone: "+91 98765 43218", shift: "Morning", fee: "₹1,200", status: "active" },
  { id: 19, name: "Ismail Shaikh", class: "Quran Para 11–20", roll: "MD-019", attendance: 91, photo: "IS", guardian: "Ayub Shaikh", phone: "+91 98765 43219", shift: "Evening", fee: "₹1,100", status: "active" },
  { id: 20, name: "Zubair Malek", class: "Quran Para 21–30", roll: "MD-020", attendance: 93, photo: "ZM", guardian: "Imran Malek", phone: "+91 98765 43220", shift: "Evening", fee: "₹1,100", status: "active" },
  { id: 21, name: "Safiyyah Mansuri", class: "Quran Para 21–30", roll: "MD-021", attendance: 97, photo: "SM", guardian: "Rafiq Mansuri", phone: "+91 98765 43221", shift: "Evening", fee: "₹1,100", status: "active" },
  { id: 22, name: "Idris Saiyed", class: "High Class 1", roll: "MD-022", attendance: 88, photo: "IS", guardian: "Nasir Saiyed", phone: "+91 98765 43222", shift: "Evening", fee: "₹1,500", status: "active" },
  { id: 23, name: "Huzaifa Memon", class: "High Class 2", roll: "MD-023", attendance: 92, photo: "HM", guardian: "Saeed Memon", phone: "+91 98765 43223", shift: "Evening", fee: "₹1,500", status: "active" },
  { id: 24, name: "Amina Ghanchi", class: "High Class 2", roll: "MD-024", attendance: 99, photo: "AG", guardian: "Sabir Ghanchi", phone: "+91 98765 43224", shift: "Evening", fee: "₹1,500", status: "active" },
];

// Every student gets an August fee record (sample statuses for those without one)
students.forEach(st => {
  if (feeRecordsData.some(f => f.studentId === st.id)) return;
  const status = st.id % 5 === 0 ? "Overdue" : st.id % 3 === 0 ? "Pending" : "Paid";
  feeRecordsData.push({
    id: feeRecordsData.length + 1, studentId: st.id, name: st.name, roll: st.roll, class: st.class,
    amount: Number(st.fee.replace(/[^0-9]/g, "")), month: "August 2026", status,
    paidDate: status === "Paid" ? `0${1 + (st.id % 8)} Aug 2026` : "-",
    receiptNo: status === "Paid" ? `REC-${9900 + st.id}` : "-",
    phone: st.phone,
  });
});

// July 2026: most families paid; those flagged "Overdue" above still owe July
students.forEach(st => {
  const aug = feeRecordsData.find(f => f.studentId === st.id && f.month === "August 2026");
  const owesJuly = aug?.status === "Overdue";
  feeRecordsData.push({
    id: feeRecordsData.length + 1, studentId: st.id, name: st.name, roll: st.roll, class: st.class,
    amount: Number(st.fee.replace(/[^0-9]/g, "")), month: "July 2026", status: owesJuly ? "Pending" : "Paid",
    paidDate: owesJuly ? "-" : `0${1 + (st.id % 8)} Jul 2026`,
    receiptNo: owesJuly ? "-" : st.id === 1 ? "REC-9812" : `REC-97${String(st.id).padStart(2, "0")}`,
    phone: st.phone,
  });
});
// August isn't due until the 10th, so nothing for August can be overdue yet
feeRecordsData.forEach(f => { if (f.month === "August 2026" && f.status === "Overdue") f.status = "Pending"; });

// Fees are due on the 10th of their month; after that an unpaid fee is Overdue
const FEE_DUE_DAY = 10;
const FEE_TODAY = "2026-08-04";
const feeDueDate = (month: string) => {
  const d = new Date(`1 ${month}`);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(FEE_DUE_DAY).padStart(2, "0")}`;
};
const withDueStatus = (f: typeof feeRecordsData[number]) =>
  f.status === "Paid" ? f : { ...f, status: FEE_TODAY > feeDueDate(f.month) ? "Overdue" : "Pending" };
const CURRENT_FEE_MONTH = "August 2026";

const teachers = [
  { id: 1, name: "Qari Saeed Ahmed", subject: "Quran Recitation", class: "Para 1-10", attendance: 96, phone: "+91 98100 12345", experience: "8 years", shift: "Morning & Afternoon", initials: "QS" },
  { id: 2, name: "Hafiz Tariq Mehmood", subject: "Hifz & Memorization", class: "High Class 1 & 2", attendance: 98, phone: "+91 98100 12346", experience: "12 years", shift: "Evening", initials: "HT" },
  { id: 3, name: "Maulana Zubair Hussain", subject: "Islamic Studies", class: "Amma", attendance: 92, phone: "+91 98100 12347", experience: "6 years", shift: "Morning", initials: "MZ" },
  { id: 4, name: "Ustad Bilal Khan", subject: "Qaida & Basics", class: "Qaida 1 & 2, Takhti", attendance: 88, phone: "+91 98100 12348", experience: "4 years", shift: "Morning & Afternoon", initials: "UB" },
  { id: 5, name: "Qari Noman Farooqi", subject: "Tajweed", class: "Para 11–30", attendance: 94, phone: "+91 98100 12349", experience: "9 years", shift: "Evening", initials: "QN" },
];

const attendanceData = [
  { day: "Mon", absent: 3 }, { day: "Tue", absent: 2 }, { day: "Wed", absent: 4 },
  { day: "Thu", absent: 1 }, { day: "Fri", absent: 3 }, { day: "Sat", absent: 2 },
].map(d => ({ ...d, present: students.length - d.absent }));

const monthlyTrend = [
  { month: "Mar", rate: 86 }, { month: "Apr", rate: 89 }, { month: "May", rate: 84 },
  { month: "Jun", rate: 91 }, { month: "Jul", rate: 88 }, { month: "Aug", rate: 94 },
];

const examResults = [
  { subject: "Quran Recitation", marks: 88, total: 100 },
  { subject: "Tajweed", marks: 76, total: 100 },
  { subject: "Islamic Studies", marks: 92, total: 100 },
  { subject: "Arabic", marks: 65, total: 100 },
  { subject: "Memorization", marks: 95, total: 100 },
];

const radarData = [
  { subject: "Recitation", A: 88, fullMark: 100 },
  { subject: "Tajweed", A: 76, fullMark: 100 },
  { subject: "Memoriz.", A: 95, fullMark: 100 },
  { subject: "Arabic", A: 65, fullMark: 100 },
  { subject: "Behavior", A: 90, fullMark: 100 },
];

const pieData = [
  { name: "Present", value: 312 },
  { name: "Absent", value: 38 },
];

const classSizes = [
  { name: "Takhti", students: 28 }, { name: "Qaida 1", students: 38 }, { name: "Qaida 2", students: 35 },
  { name: "Amma", students: 52 }, { name: "Para 1-3", students: 42 }, { name: "Para 4-10", students: 45 },
  { name: "Para 11-20", students: 38 }, { name: "Para 21-30", students: 30 },
  { name: "High C 1", students: 24 }, { name: "High C 2", students: 16 },
];

const COLORS = ["#0D6B4E", "#E8F5EE"];
const COLORS_MULTI = ["#0D6B4E", "#C9A227", "#2563EB", "#DC2626", "#7C3AED"];

const announcements = [
  { id: 1, title: "Eid-ul-Adha Holiday Notice", body: "Madrasa will remain closed from 15th to 20th June on account of Eid-ul-Adha. All classes resume on 21st June InshaAllah.", time: "2 hours ago", type: "holiday", author: "Mufti Salman", read: false },
  { id: 2, title: "Annual Quran Recitation Competition", body: "Annual competition will be held on 30th June. All students are encouraged to participate. Registration closes on 25th June.", time: "Yesterday", type: "event", author: "Admin", read: true },
  { id: 3, title: "Parent-Teacher Meeting", body: "Monthly PTM scheduled for this Saturday at 10:00 AM. Parents are requested to bring ward's progress card.", time: "3 days ago", type: "meeting", author: "Mufti Salman", read: true },
  { id: 4, title: "New Shift Timings", body: "Evening extra classes timing updated to 7:30 PM – 9:30 PM effective immediately.", time: "1 week ago", type: "info", author: "Admin", read: true },
  { id: 5, title: "Fee Collection Reminder", body: "Monthly fees for August are now due. Please submit by 10th August to avoid late charges.", time: "2 weeks ago", type: "info", author: "Admin", read: true },
];

const classesData = [
  { id: 1, name: "Takhti", teacher: "Ustad Bilal Khan", shift: "Morning", room: "Room 1" },
  { id: 2, name: "Qaida 1", teacher: "Ustad Bilal Khan", shift: "Morning", room: "Room 2" },
  { id: 3, name: "Qaida 2", teacher: "Ustad Bilal Khan", shift: "Afternoon", room: "Room 2" },
  { id: 4, name: "Amma", teacher: "Maulana Zubair Hussain", shift: "Morning", room: "Hall A" },
  { id: 5, name: "Quran Para 1–3", teacher: "Qari Saeed Ahmed", shift: "Afternoon", room: "Hall B" },
  { id: 6, name: "Quran Para 4–10", teacher: "Qari Saeed Ahmed", shift: "Morning", room: "Hall B" },
  { id: 7, name: "Quran Para 11–20", teacher: "Qari Noman Farooqi", shift: "Evening", room: "Hall A" },
  { id: 8, name: "Quran Para 21–30", teacher: "Qari Noman Farooqi", shift: "Evening", room: "Room 3" },
  { id: 9, name: "High Class 1", teacher: "Hafiz Tariq Mehmood", shift: "Evening", room: "Library" },
  { id: 10, name: "High Class 2", teacher: "Hafiz Tariq Mehmood", shift: "Evening", room: "Library" },
].map(c => ({ ...c, students: students.filter(st => st.class === c.name).length }));

const homeworkList = [
  { id: 1, title: "Surah Al-Baqarah – Verses 1–10", class: "Quran Para 4–10", teacher: "Qari Saeed Ahmed", due: "Tomorrow", status: "pending", desc: "Read and memorize verses 1 to 10 with proper tajweed. Practice at least 3 times before submission.", submitted: 34, total: 42 },
  { id: 2, title: "Tajweed Rules – Ikhfa & Idgham", class: "Amma", teacher: "Maulana Zubair", due: "Today", status: "submitted", desc: "Complete the worksheet on Ikhfa rules. Write 5 examples for each rule.", submitted: 48, total: 52 },
  { id: 3, title: "Arabic Vocabulary – Chapter 5", class: "High Class 1", teacher: "Hafiz Tariq", due: "3 Aug", status: "graded", grade: "A", desc: "Learn all 30 words from Chapter 5. Write each word 5 times.", submitted: 22, total: 24 },
  { id: 4, title: "Qaida Practice Sheet", class: "Qaida 1", teacher: "Ustad Bilal", due: "5 Aug", status: "pending", desc: "Complete all exercises on pages 12–15 of the Qaida book.", submitted: 20, total: 38 },
];

const notifications = [
  { id: 1, type: "attendance", text: "Ahmed Bilal was marked absent today", time: "10 min ago", icon: XCircle, color: "text-red-500" },
  { id: 2, type: "homework", text: "New homework assigned: Tajweed Rules", time: "2 hours ago", icon: BookOpen, color: "text-blue-500" },
  { id: 3, type: "result", text: "Exam results published for July assessment", time: "Yesterday", icon: Award, color: "text-amber-500" },
  { id: 4, type: "payment", text: "Fee payment reminder: August fees due", time: "2 days ago", icon: AlertTriangle, color: "text-orange-500" },
  { id: 5, type: "announcement", text: "New announcement: Eid Holiday Notice", time: "3 days ago", icon: Bell, color: "text-primary" },
];

// ─── Academic Calendar Dataset ───────────────────────────────────────────────
export interface CustomEventCategory {
  id: string;
  name: string;
  nameGu: string;
  isHoliday: boolean;
  colorId: string;
  badgeColor: string;
  colorDot: string;
  isDefault?: boolean;
}

export const categoryColorPalettes = [
  { id: "rose", name: "Red / Rose", badge: "bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/40 dark:text-rose-300 dark:border-rose-800", dot: "bg-rose-500" },
  { id: "amber", name: "Amber / Gold", badge: "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/40 dark:text-amber-300 dark:border-amber-800", dot: "bg-amber-500" },
  { id: "emerald", name: "Emerald Green", badge: "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-300 dark:border-emerald-800", dot: "bg-emerald-500" },
  { id: "blue", name: "Royal Blue", badge: "bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950/40 dark:text-blue-300 dark:border-blue-800", dot: "bg-blue-500" },
  { id: "purple", name: "Purple / Violet", badge: "bg-purple-50 text-purple-700 border-purple-200 dark:bg-purple-950/40 dark:text-purple-300 dark:border-purple-800", dot: "bg-purple-500" },
  { id: "teal", name: "Teal / Cyan", badge: "bg-teal-50 text-teal-700 border-teal-200 dark:bg-teal-950/40 dark:text-teal-300 dark:border-teal-800", dot: "bg-teal-500" },
  { id: "orange", name: "Orange / Sunset", badge: "bg-orange-50 text-orange-700 border-orange-200 dark:bg-orange-950/40 dark:text-orange-300 dark:border-orange-800", dot: "bg-orange-500" },
  { id: "indigo", name: "Indigo / Navy", badge: "bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-950/40 dark:text-indigo-300 dark:border-indigo-800", dot: "bg-indigo-500" },
];

export const initialCalendarCategories: CustomEventCategory[] = [
  {
    id: "cat_holidays",
    name: "General Holidays",
    nameGu: "સામાન્ય રજાઓ",
    isHoliday: true,
    colorId: "rose",
    badgeColor: "bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/40 dark:text-rose-300 dark:border-rose-800",
    colorDot: "bg-rose-500",
    isDefault: true,
  },
  {
    id: "cat_ramadan_eid",
    name: "Ramadan & Eid Holidays",
    nameGu: "રમઝાન અને ઈદની રજાઓ",
    isHoliday: true,
    colorId: "amber",
    badgeColor: "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/40 dark:text-amber-300 dark:border-amber-800",
    colorDot: "bg-amber-500",
    isDefault: false,
  },
  {
    id: "cat_exams",
    name: "Exams",
    nameGu: "પરીક્ષાઓ",
    isHoliday: false,
    colorId: "purple",
    badgeColor: "bg-purple-50 text-purple-700 border-purple-200 dark:bg-purple-950/40 dark:text-purple-300 dark:border-purple-800",
    colorDot: "bg-purple-500",
    isDefault: true,
  },
  {
    id: "cat_islamic",
    name: "Islamic Events",
    nameGu: "ઇસ્લામિક કાર્યક્રમો",
    isHoliday: false,
    colorId: "emerald",
    badgeColor: "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-300 dark:border-emerald-800",
    colorDot: "bg-emerald-500",
    isDefault: true,
  },
  {
    id: "cat_madrasa",
    name: "Madrasa Events",
    nameGu: "મદરેસા કાર્યક્રમો",
    isHoliday: false,
    colorId: "blue",
    badgeColor: "bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950/40 dark:text-blue-300 dark:border-blue-800",
    colorDot: "bg-blue-500",
    isDefault: true,
  },
  {
    id: "cat_vacation",
    name: "Vacation / Break",
    nameGu: "વેકેશન / સત્ર વિરામ",
    isHoliday: true,
    colorId: "orange",
    badgeColor: "bg-orange-50 text-orange-700 border-orange-200 dark:bg-orange-950/40 dark:text-orange-300 dark:border-orange-800",
    colorDot: "bg-orange-500",
    isDefault: false,
  },
];

export interface CalendarEvent {
  id: number;
  title: string;
  date: string;
  day: string;
  month: string;
  category: string;
  description: string;
  location?: string;
  badgeColor: string;
}

const initialAcademicCalendarData: CalendarEvent[] = [
  {
    id: 1,
    title: "Independence Day & Madrasa Assembly",
    date: "15 Aug 2026",
    day: "Sat",
    month: "August 2026",
    category: "Holidays",
    description: "National celebration, flag hoisting and student speech competition.",
    location: "Main Ground",
    badgeColor: "bg-rose-50 text-rose-700 border-rose-200",
  },
  {
    id: 2,
    title: "Monthly Assessment – August 2026",
    date: "25 Aug 2026",
    day: "Tue",
    month: "August 2026",
    category: "Exams",
    description: "Oral and written evaluation for Tajweed, Quran memorization, and Deeniyat.",
    location: "All Classrooms",
    badgeColor: "bg-purple-50 text-purple-700 border-purple-200",
  },
  {
    id: 3,
    title: "Milad-un-Nabi Observance & Naat Mehfil",
    date: "04 Sep 2026",
    day: "Fri",
    month: "September 2026",
    category: "Islamic Events",
    description: "Special gathering commemorating Seerah of Prophet Muhammad (PBUH) with Naat recital.",
    location: "Auditorium Hall",
    badgeColor: "bg-emerald-50 text-emerald-700 border-emerald-200",
  },
  {
    id: 4,
    title: "Quarterly Tajweed & Hifz Board Evaluation",
    date: "18 Sep 2026",
    day: "Fri",
    month: "September 2026",
    category: "Exams",
    description: "External Qari board inspection and performance certification.",
    location: "Hall B",
    badgeColor: "bg-purple-50 text-purple-700 border-purple-200",
  },
  {
    id: 5,
    title: "Gandhi Jayanti (National Holiday)",
    date: "02 Oct 2026",
    day: "Fri",
    month: "October 2026",
    category: "Holidays",
    description: "Madrasa holiday. Classes remain closed.",
    badgeColor: "bg-rose-50 text-rose-700 border-rose-200",
  },
  {
    id: 6,
    title: "Parent-Teacher Meeting (Term 1 Review)",
    date: "20 Oct 2026",
    day: "Tue",
    month: "October 2026",
    category: "Madrasa Events",
    description: "Discussion on student progress, attendance, and quarterly marks.",
    location: "Admin Block",
    badgeColor: "bg-blue-50 text-blue-700 border-blue-200",
  },
  {
    id: 7,
    title: "Mid-Term Examination Week",
    date: "10 Nov 2026",
    day: "Tue",
    month: "November 2026",
    category: "Exams",
    description: "Comprehensive mid-year examinations across all classes and subjects.",
    location: "Examination Halls",
    badgeColor: "bg-purple-50 text-purple-700 border-purple-200",
  },
  {
    id: 8,
    title: "Winter Vacation Begins",
    date: "25 Dec 2026",
    day: "Fri",
    month: "December 2026",
    category: "Holidays",
    description: "Winter break starts; madrasa resumes on 04 January 2027 InshaAllah.",
    badgeColor: "bg-rose-50 text-rose-700 border-rose-200",
  },
  {
    id: 9,
    title: "Shab-e-Miraj Observance Program",
    date: "15 Jan 2027",
    day: "Fri",
    month: "January 2027",
    category: "Islamic Events",
    description: "Special night lecture on Salah, Miraj event and evening prayers.",
    location: "Madrasa Mosque",
    badgeColor: "bg-emerald-50 text-emerald-700 border-emerald-200",
  },
  {
    id: 10,
    title: "Shab-e-Barat (Night of Salvation)",
    date: "18 Feb 2027",
    day: "Thu",
    month: "February 2027",
    category: "Islamic Events",
    description: "Night of worship, Quran recitation and collective Dua.",
    location: "Madrasa Mosque",
    badgeColor: "bg-emerald-50 text-emerald-700 border-emerald-200",
  },
  {
    id: 11,
    title: "Holy Ramadan Schedule & Daur-e-Quran",
    date: "10 Mar 2027",
    day: "Wed",
    month: "March 2027",
    category: "Islamic Events",
    description: "Ramadan shift timings, Taraweeh practice, and intensive Quran revision.",
    location: "Main Hall",
    badgeColor: "bg-emerald-50 text-emerald-700 border-emerald-200",
  },
  {
    id: 12,
    title: "Eid-ul-Fitr Holidays",
    date: "10 Apr 2027",
    day: "Sat",
    month: "April 2027",
    category: "Holidays",
    description: "Eid-ul-Fitr holidays for students, teachers, and staff.",
    badgeColor: "bg-rose-50 text-rose-700 border-rose-200",
  },
  {
    id: 13,
    title: "Annual Jalsa & Dastar-Bandi Convocation",
    date: "01 May 2027",
    day: "Sat",
    month: "May 2027",
    category: "Madrasa Events",
    description: "Grand graduation convocation for Huffaz-e-Quran with honorary turbans and awards.",
    location: "Madrasa Grand Pavilion",
    badgeColor: "bg-blue-50 text-blue-700 border-blue-200",
  },
];

// ─── Hifz 3-Term Kaifiyat Dataset (Sabak, Sabak Para, Daur) ─────────────────
export type HifzRating = "Mumtaz" | "Jayyid Jiddan" | "Jayyid" | "Maqbool" | "Rasib";

export interface HifzTermLog {
  title: string;
  portion: string;
  lines: number;
  rating: HifzRating;
  stars: number;
  mistakes: number;
  atkan: number;
  tajweedScore: number;
  kaifiyat: string;
  sessionTime: string;
}

export interface HifzDiaryEntry {
  id: number;
  dayLabel: string; // e.g. "Day 15"
  date: string; // "04 Aug 2026"
  hijriDate: string; // "13 Rabi' I 1448"
  // Sabak (New Lesson)
  sabakPara: number;
  sabakSurah: string;
  sabakAyahRange: string;
  sabakLines: number;
  sabakRating: HifzRating;
  sabakStars: number;
  sabakMistakes: number;
  sabakMistakeNote?: string; // what the mistakes were, written by the teacher
  sabakAtkan: number;
  // Sabak Para (Recent Revision)
  sabkiPortion: string;
  sabkiRating: HifzRating;
  sabkiStars: number;
  sabkiMistakes: number;
  sabkiMistakeNote?: string;
  // Daur (Old Revision)
  daurPortion: string;
  daurRating: HifzRating;
  daurStars: number;
  daurMistakes: number;
  daurMistakeNote?: string;
  // Summary
  totalMistakes: number;
  dayRating: HifzRating;
  dayStars: number;
  kaifiyatNote: string;
  teacherSig: string;
}

export interface StudentHifzKaifiyat {
  studentId: number;
  studentName: string;
  roll: string;
  class: string;
  shiftMode: "3_shifts" | "2_shifts";
  // Student Dossier Information
  joiningDate: string;
  currentPara: number;
  paraStartDate: string;
  currentSurah: string;
  currentAyah: string;
  teacherName: string;
  completedParasCount: number;
  targetCompletionDate: string;
  // Today's 3 terms
  sabak: HifzTermLog;
  sabakPara: HifzTermLog;
  daur: HifzTermLog;
  date: string;
  hijriDate: string;
  overallGrade: HifzRating;
  overallKaifiyat: string;
  teacherVerified: boolean;
  principalVerified: boolean;
  // Day-by-Day Historical Progress Diary
  diary: HifzDiaryEntry[];
}

const initialHifzKaifiyatData: StudentHifzKaifiyat[] = [
  {
    studentId: 1,
    studentName: "Ahmed Bilal",
    roll: "H-101",
    class: "Hifz - Batch A",
    shiftMode: "3_shifts",
    joiningDate: "15 Jul 2024",
    currentPara: 7,
    paraStartDate: "20 Jul 2026",
    currentSurah: "Surah Al-Ma'idah",
    currentAyah: "Ayah 96",
    teacherName: "Qari Saeed Ahmed",
    completedParasCount: 6,
    targetCompletionDate: "Shaban 1449 AH (Mar 2028)",
    sabak: {
      title: "Sabak (New Lesson)",
      portion: "Para 7 - Surah Al-Ma'idah (Ayah 83-96)",
      lines: 18,
      rating: "Mumtaz",
      stars: 5,
      mistakes: 0,
      atkan: 1,
      tajweedScore: 96,
      kaifiyat: "MashaAllah recited with sharp memory, exact vocal makharij, and clear Ghunnah.",
      sessionTime: "Morning / Fajr (7:00 AM - 9:00 AM)"
    },
    sabakPara: {
      title: "Sabak Para (Recent Revision)",
      portion: "Para 6 (Wa Law Annana) - First Half (10 Pages)",
      lines: 120,
      rating: "Jayyid Jiddan",
      stars: 4,
      mistakes: 1,
      atkan: 2,
      tajweedScore: 92,
      kaifiyat: "Good flow throughout. Minor pause at Surah Al-An'am Ayah 142.",
      sessionTime: "Afternoon / Zohr-Asr (2:30 PM - 4:30 PM)"
    },
    daur: {
      title: "Daur (Old Revision)",
      portion: "Para 1 (Alif Lam Meem) & Para 2 (Sayaqool) - 1 Full Para",
      lines: 240,
      rating: "Mumtaz",
      stars: 5,
      mistakes: 0,
      atkan: 0,
      tajweedScore: 98,
      kaifiyat: "Old revision is very solid. Recited continuously with high speed and zero mistakes.",
      sessionTime: "Evening / Maghrib-Isha (6:30 PM - 8:30 PM)"
    },
    date: "04 Aug 2026",
    hijriDate: "13 Rabi' I 1448 AH",
    overallGrade: "Mumtaz",
    overallKaifiyat: "MashaAllah excellent performance in all 3 sessions today. Keep up the high standard!",
    teacherVerified: true,
    principalVerified: true,
    diary: [
      {
        id: 15,
        dayLabel: "Day 15",
        date: "04 Aug 2026",
        hijriDate: "13 Rabi' I 1448",
        sabakPara: 7,
        sabakSurah: "Al-Ma'idah",
        sabakAyahRange: "Ayah 83-96",
        sabakLines: 18,
        sabakRating: "Mumtaz",
        sabakStars: 5,
        sabakMistakes: 0,
        sabakAtkan: 1,
        sabkiPortion: "Para 6 (Wa Law Annana) - 1st Half",
        sabkiRating: "Jayyid Jiddan",
        sabkiStars: 4,
        sabkiMistakes: 1,
        sabkiMistakeNote: "Read zabar as zer in ayah 52 (Harakat mistake).",
        daurPortion: "Para 1 & 2 - 1 Full Para",
        daurRating: "Mumtaz",
        daurStars: 5,
        daurMistakes: 0,
        totalMistakes: 1,
        dayRating: "Mumtaz",
        dayStars: 5,
        kaifiyatNote: "Flawless memory and pronunciation in new lesson.",
        teacherSig: "Qari Saeed"
      },
      {
        id: 14,
        dayLabel: "Day 14",
        date: "03 Aug 2026",
        hijriDate: "12 Rabi' I 1448",
        sabakPara: 7,
        sabakSurah: "Al-Ma'idah",
        sabakAyahRange: "Ayah 65-82",
        sabakLines: 16,
        sabakRating: "Mumtaz",
        sabakStars: 5,
        sabakMistakes: 0,
        sabakAtkan: 0,
        sabkiPortion: "Para 5 (Wal Muhsanat) - 2nd Half",
        sabkiRating: "Mumtaz",
        sabkiStars: 5,
        sabkiMistakes: 0,
        daurPortion: "Para 30 (Amma) - Full Revision",
        daurRating: "Mumtaz",
        daurStars: 5,
        daurMistakes: 0,
        totalMistakes: 0,
        dayRating: "Mumtaz",
        dayStars: 5,
        kaifiyatNote: "Exceptional day, zero mistakes in all 3 sessions.",
        teacherSig: "Qari Saeed"
      },
      {
        id: 13,
        dayLabel: "Day 13",
        date: "02 Aug 2026",
        hijriDate: "11 Rabi' I 1448",
        sabakPara: 7,
        sabakSurah: "Al-Ma'idah",
        sabakAyahRange: "Ayah 48-64",
        sabakLines: 15,
        sabakRating: "Jayyid Jiddan",
        sabakStars: 4,
        sabakMistakes: 1,
        sabakMistakeNote: "Stopped at wrong place (Waqf) in ayah 78, repeated it correctly.",
        sabakAtkan: 2,
        sabkiPortion: "Para 5 (Wal Muhsanat) - 1st Half",
        sabkiRating: "Jayyid Jiddan",
        sabkiStars: 4,
        sabkiMistakes: 1,
        sabkiMistakeNote: "Forgot ghunnah on noon mushaddad in ayah 70.",
        daurPortion: "Para 29 (Tabarak) - Full",
        daurRating: "Jayyid Jiddan",
        daurStars: 4,
        daurMistakes: 1,
        daurMistakeNote: "Hesitated at start of Ruku 4 in Para 2.",
        totalMistakes: 3,
        dayRating: "Jayyid Jiddan",
        dayStars: 4,
        kaifiyatNote: "Minor hesitation on Waqf signs. Revised twice.",
        teacherSig: "Qari Saeed"
      },
      {
        id: 12,
        dayLabel: "Day 12",
        date: "01 Aug 2026",
        hijriDate: "10 Rabi' I 1448",
        sabakPara: 7,
        sabakSurah: "Al-Ma'idah",
        sabakAyahRange: "Ayah 30-47",
        sabakLines: 18,
        sabakRating: "Mumtaz",
        sabakStars: 5,
        sabakMistakes: 0,
        sabakAtkan: 1,
        sabkiPortion: "Para 4 (Lan Tanalu) - Last Quarter",
        sabkiRating: "Mumtaz",
        sabkiStars: 5,
        sabkiMistakes: 0,
        daurPortion: "Para 28 (Qad Sami'a)",
        daurRating: "Mumtaz",
        daurStars: 5,
        daurMistakes: 0,
        totalMistakes: 1,
        dayRating: "Mumtaz",
        dayStars: 5,
        kaifiyatNote: "Started Para 7 with great zeal and clear Tajweed.",
        teacherSig: "Qari Saeed"
      },
      {
        id: 11,
        dayLabel: "Day 11",
        date: "31 Jul 2026",
        hijriDate: "09 Rabi' I 1448",
        sabakPara: 6,
        sabakSurah: "Al-An'am",
        sabakAyahRange: "Ayah 151-165",
        sabakLines: 14,
        sabakRating: "Mumtaz",
        sabakStars: 5,
        sabakMistakes: 0,
        sabakAtkan: 0,
        sabkiPortion: "Para 6 Full Revision Exam",
        sabkiRating: "Mumtaz",
        sabkiStars: 5,
        sabkiMistakes: 0,
        daurPortion: "Para 27 (Qala Fama Khatbukum)",
        daurRating: "Jayyid Jiddan",
        daurStars: 4,
        daurMistakes: 2,
        daurMistakeNote: "Skipped one line in Surah An-Nisa ayah 135; mixed up similar ending (mutashabihat).",
        totalMistakes: 2,
        dayRating: "Mumtaz",
        dayStars: 5,
        kaifiyatNote: "Alhamdulillah completed Para 6 successfully today!",
        teacherSig: "Qari Saeed"
      }
    ]
  },
  {
    studentId: 2,
    studentName: "Mohammed Zaid",
    roll: "H-102",
    class: "Hifz - Batch A",
    shiftMode: "3_shifts",
    joiningDate: "10 Nov 2024",
    currentPara: 5,
    paraStartDate: "25 Jul 2026",
    currentSurah: "Surah An-Nisa",
    currentAyah: "Ayah 156",
    teacherName: "Qari Saeed Ahmed",
    completedParasCount: 4,
    targetCompletionDate: "Shawwal 1449 AH (Apr 2028)",
    sabak: {
      title: "Sabak (New Lesson)",
      portion: "Para 5 - Surah An-Nisa (Ayah 148-156)",
      lines: 16,
      rating: "Jayyid Jiddan",
      stars: 4,
      mistakes: 1,
      atkan: 2,
      tajweedScore: 89,
      kaifiyat: "Memorized well, minor pause in Ikhfa nasalization.",
      sessionTime: "Morning / Fajr (7:00 AM - 9:00 AM)"
    },
    sabakPara: {
      title: "Sabak Para (Recent Revision)",
      portion: "Para 4 (Lan Tanalu) - Last Quarter",
      lines: 70,
      rating: "Jayyid",
      stars: 3,
      mistakes: 2,
      atkan: 3,
      tajweedScore: 85,
      kaifiyat: "Needs more revision on Waqf (stopping signs).",
      sessionTime: "Afternoon / Zohr-Asr (2:30 PM - 4:30 PM)"
    },
    daur: {
      title: "Daur (Old Revision)",
      portion: "Para 1 - Full 20 Pages",
      lines: 240,
      rating: "Jayyid Jiddan",
      stars: 4,
      mistakes: 1,
      atkan: 1,
      tajweedScore: 91,
      kaifiyat: "Strong memory, recited smoothly without hesitation.",
      sessionTime: "Evening / Maghrib-Isha (6:30 PM - 8:30 PM)"
    },
    date: "04 Aug 2026",
    hijriDate: "13 Rabi' I 1448 AH",
    overallGrade: "Jayyid Jiddan",
    overallKaifiyat: "Good progress today. Needs 1 extra sitting for Sabak Para tonight.",
    teacherVerified: true,
    principalVerified: true,
    diary: [
      {
        id: 15,
        dayLabel: "Day 15",
        date: "04 Aug 2026",
        hijriDate: "13 Rabi' I 1448",
        sabakPara: 5,
        sabakSurah: "An-Nisa",
        sabakAyahRange: "Ayah 148-156",
        sabakLines: 16,
        sabakRating: "Jayyid Jiddan",
        sabakStars: 4,
        sabakMistakes: 1,
        sabakAtkan: 2,
        sabkiPortion: "Para 4 (Lan Tanalu) - Last Quarter",
        sabkiRating: "Jayyid",
        sabkiStars: 3,
        sabkiMistakes: 2,
        daurPortion: "Para 1 - Full 20 Pages",
        daurRating: "Jayyid Jiddan",
        daurStars: 4,
        daurMistakes: 1,
        totalMistakes: 4,
        dayRating: "Jayyid Jiddan",
        dayStars: 4,
        kaifiyatNote: "Good consistency; advised to focus on Waqf rules.",
        teacherSig: "Qari Saeed"
      },
      {
        id: 14,
        dayLabel: "Day 14",
        date: "03 Aug 2026",
        hijriDate: "12 Rabi' I 1448",
        sabakPara: 5,
        sabakSurah: "An-Nisa",
        sabakAyahRange: "Ayah 135-147",
        sabakLines: 15,
        sabakRating: "Mumtaz",
        sabakStars: 5,
        sabakMistakes: 0,
        sabakAtkan: 1,
        sabkiPortion: "Para 4 (Lan Tanalu) - 3rd Quarter",
        sabkiRating: "Jayyid Jiddan",
        sabkiStars: 4,
        sabkiMistakes: 1,
        daurPortion: "Para 2 (Sayaqool) - First Half",
        daurRating: "Jayyid Jiddan",
        daurStars: 4,
        daurMistakes: 1,
        totalMistakes: 2,
        dayRating: "Mumtaz",
        dayStars: 5,
        kaifiyatNote: "Recited very well in morning session.",
        teacherSig: "Qari Saeed"
      }
    ]
  },
  {
    studentId: 3,
    studentName: "Zubair Khan",
    roll: "H-103",
    class: "Hifz - Batch B",
    shiftMode: "3_shifts",
    joiningDate: "01 Mar 2024",
    currentPara: 12,
    paraStartDate: "18 Jul 2026",
    currentSurah: "Surah Hud",
    currentAyah: "Ayah 20",
    teacherName: "Qari Saeed Ahmed",
    completedParasCount: 11,
    targetCompletionDate: "Dhul Hijjah 1448 AH (May 2027)",
    sabak: {
      title: "Sabak (New Lesson)",
      portion: "Para 12 - Surah Hud (Ayah 6-20)",
      lines: 20,
      rating: "Mumtaz",
      stars: 5,
      mistakes: 0,
      atkan: 0,
      tajweedScore: 97,
      kaifiyat: "Outstanding delivery. Word-by-word flawless memorization.",
      sessionTime: "Morning / Fajr (7:00 AM - 9:00 AM)"
    },
    sabakPara: {
      title: "Sabak Para (Recent Revision)",
      portion: "Para 11 (Yatazeroon) - Half Para",
      lines: 120,
      rating: "Mumtaz",
      stars: 5,
      mistakes: 0,
      atkan: 1,
      tajweedScore: 95,
      kaifiyat: "Extremely fluent and melodious recitation.",
      sessionTime: "Afternoon / Zohr-Asr (2:30 PM - 4:30 PM)"
    },
    daur: {
      title: "Daur (Old Revision)",
      portion: "Para 3 & Para 4 - 1.5 Paras",
      lines: 360,
      rating: "Jayyid Jiddan",
      stars: 4,
      mistakes: 2,
      atkan: 2,
      tajweedScore: 90,
      kaifiyat: "Very satisfactory. Retention is commendable.",
      sessionTime: "Evening / Maghrib-Isha (6:30 PM - 8:30 PM)"
    },
    date: "04 Aug 2026",
    hijriDate: "13 Rabi' I 1448 AH",
    overallGrade: "Mumtaz",
    overallKaifiyat: "Top performer in Hifz class today. MashaAllah!",
    teacherVerified: true,
    principalVerified: true,
    diary: [
      {
        id: 15,
        dayLabel: "Day 15",
        date: "04 Aug 2026",
        hijriDate: "13 Rabi' I 1448",
        sabakPara: 12,
        sabakSurah: "Hud",
        sabakAyahRange: "Ayah 6-20",
        sabakLines: 20,
        sabakRating: "Mumtaz",
        sabakStars: 5,
        sabakMistakes: 0,
        sabakAtkan: 0,
        sabkiPortion: "Para 11 (Yatazeroon) - Half Para",
        sabkiRating: "Mumtaz",
        sabkiStars: 5,
        sabkiMistakes: 0,
        daurPortion: "Para 3 & Para 4 - 1.5 Paras",
        daurRating: "Jayyid Jiddan",
        daurStars: 4,
        daurMistakes: 2,
        totalMistakes: 2,
        dayRating: "Mumtaz",
        dayStars: 5,
        kaifiyatNote: "Flawless Sabak and Sabki. MashaAllah!",
        teacherSig: "Qari Saeed"
      }
    ]
  },
  {
    studentId: 4,
    studentName: "Hamza Farooq",
    roll: "H-104",
    class: "Hifz - Batch B",
    shiftMode: "2_shifts",
    joiningDate: "05 Jan 2025",
    currentPara: 3,
    paraStartDate: "28 Jul 2026",
    currentSurah: "Surah Al-Baqarah",
    currentAyah: "Ayah 267",
    teacherName: "Qari Saeed Ahmed",
    completedParasCount: 2,
    targetCompletionDate: "Ramadan 1450 AH (Dec 2028)",
    sabak: {
      title: "Sabak (New Lesson)",
      portion: "Para 3 - Surah Al-Baqarah (Ayah 260-267)",
      lines: 14,
      rating: "Jayyid",
      stars: 3,
      mistakes: 2,
      atkan: 3,
      tajweedScore: 84,
      kaifiyat: "Stumbled in middle verses; instructed to repeat 3 times.",
      sessionTime: "Morning Session (7:00 AM - 10:00 AM)"
    },
    sabakPara: {
      title: "Sabak Para (Recent Revision)",
      portion: "Para 2 (Sayaqool) - Last 5 Pages",
      lines: 65,
      rating: "Jayyid Jiddan",
      stars: 4,
      mistakes: 1,
      atkan: 2,
      tajweedScore: 88,
      kaifiyat: "Good revision, confident recitation.",
      sessionTime: "Morning Session (7:00 AM - 10:00 AM)"
    },
    daur: {
      title: "Daur (Old Revision)",
      portion: "Para 1 (Alif Lam Meem) - First 10 Pages",
      lines: 120,
      rating: "Mumtaz",
      stars: 5,
      mistakes: 0,
      atkan: 1,
      tajweedScore: 96,
      kaifiyat: "Solid grasp of Para 1.",
      sessionTime: "Evening Session (5:30 PM - 8:00 PM)"
    },
    date: "04 Aug 2026",
    hijriDate: "13 Rabi' I 1448 AH",
    overallGrade: "Jayyid Jiddan",
    overallKaifiyat: "Overall good. Advised to spend 20 minutes extra on today's new Sabak.",
    teacherVerified: true,
    principalVerified: true,
    diary: [
      {
        id: 15,
        dayLabel: "Day 15",
        date: "04 Aug 2026",
        hijriDate: "13 Rabi' I 1448",
        sabakPara: 3,
        sabakSurah: "Al-Baqarah",
        sabakAyahRange: "Ayah 260-267",
        sabakLines: 14,
        sabakRating: "Jayyid",
        sabakStars: 3,
        sabakMistakes: 2,
        sabakAtkan: 3,
        sabkiPortion: "Para 2 (Sayaqool) - Last 5 Pages",
        sabkiRating: "Jayyid Jiddan",
        sabkiStars: 4,
        sabkiMistakes: 1,
        daurPortion: "Para 1 (Alif Lam Meem) - First 10 Pages",
        daurRating: "Mumtaz",
        daurStars: 5,
        daurMistakes: 0,
        totalMistakes: 3,
        dayRating: "Jayyid Jiddan",
        dayStars: 4,
        kaifiyatNote: "Advised to repeat Sabak 3 times tonight.",
        teacherSig: "Qari Saeed"
      }
    ]
  }
];

// ─── Sub-components ─────────────────────────────────────────────────────────

function StatusBar({ light = false }: { light?: boolean }) {
  const { language } = useLanguage();
  const c = light ? "text-white/70" : "text-foreground/60";
  return (
    <div className={`flex items-center justify-between px-6 py-2 text-[11px] font-semibold ${c}`}>
      <span>{language === "gu" ? "૯:૪૧" : "9:41"}</span>
      <div className="flex items-center gap-1.5">
        <Signal size={12} /><Wifi size={12} /><Battery size={14} />
      </div>
    </div>
  );
}

function Avatar({ initials, size = "md", bg = "primary" }: { initials: string; size?: "xs" | "sm" | "md" | "lg" | "xl"; bg?: string }) {
  const sz = { xs: "w-6 h-6 text-[9px]", sm: "w-8 h-8 text-xs", md: "w-10 h-10 text-sm", lg: "w-14 h-14 text-base", xl: "w-20 h-20 text-xl" }[size];
  const colors: Record<string, string> = { primary: "bg-primary/10 text-primary", accent: "bg-amber-50 text-amber-700", blue: "bg-blue-50 text-blue-700", purple: "bg-purple-50 text-purple-700", green: "bg-emerald-50 text-emerald-700", red: "bg-red-50 text-red-600" };
  return <div className={`${sz} ${colors[bg] || colors.primary} rounded-full flex items-center justify-center font-bold flex-shrink-0`}>{initials}</div>;
}

function Chip({ label, active, onClick }: { label: string; active?: boolean; onClick?: () => void }) {
  const { t } = useLanguage();
  return (
    <button onClick={onClick} className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap flex-shrink-0 transition-all ${active ? "bg-primary text-white shadow-sm" : "bg-card border border-border text-muted-foreground"}`}>
      {t(label)}
    </button>
  );
}

function SectionHeader({ title, action, onAction }: { title: string; action?: string; onAction?: () => void }) {
  const { t } = useLanguage();
  return (
    <div className="flex items-center justify-between mb-3">
      <h3 className="text-sm font-semibold text-foreground">{t(title)}</h3>
      {action && <button onClick={onAction} className="text-xs text-primary font-semibold">{t(action)}</button>}
    </div>
  );
}

function StatCard({ label, value, sub, icon: Icon, iconBg, trend, onClick }: { label: string; value: string; sub?: string; icon: React.ElementType; iconBg: string; trend?: string; onClick?: () => void }) {
  const { t } = useLanguage();
  return (
    <div onClick={onClick} className={`bg-card rounded-2xl p-4 shadow-sm border border-border ${onClick ? "cursor-pointer active:scale-[0.97] transition-transform" : ""}`}>
      <div className={`w-10 h-10 ${iconBg} rounded-2xl flex items-center justify-center mb-3`}>
        <Icon size={18} className="text-white" />
      </div>
      <p className="text-2xl font-bold text-foreground">{value}</p>
      <p className="text-xs text-muted-foreground mt-0.5">{t(label)}</p>
      {sub && <p className="text-[10px] text-primary font-semibold mt-1">{t(sub)}</p>}
      {trend && <p className="text-[10px] text-emerald-600 font-semibold mt-1">{trend}</p>}
    </div>
  );
}

function AppBar({ title, onBack, onMenu, right }: { title: string; onBack?: () => void; onMenu?: () => void; right?: React.ReactNode }) {
  const { t } = useLanguage();
  return (
    <div className="flex items-center gap-3 px-4 py-3 bg-card border-b border-border flex-shrink-0">
      {onBack && <button onClick={onBack} className="p-2 -ml-1 rounded-full hover:bg-muted transition-colors active:scale-90"><ChevronLeft size={22} /></button>}
      {onMenu && <button onClick={onMenu} className="p-2 -ml-1 rounded-full hover:bg-muted transition-colors active:scale-90"><Menu size={22} /></button>}
      <span className="font-semibold text-base text-foreground flex-1 truncate">{t(title)}</span>
      {right}
    </div>
  );
}

function SearchBar({ placeholder, value, onChange }: { placeholder: string; value: string; onChange: (v: string) => void }) {
  const { t } = useLanguage();
  return (
    <div className="bg-input-background rounded-2xl px-4 py-3 flex items-center gap-3">
      <Search size={16} className="text-muted-foreground flex-shrink-0" />
      <input value={value} onChange={e => onChange(e.target.value)} placeholder={t(placeholder)} className="flex-1 bg-transparent outline-none text-sm text-foreground placeholder:text-muted-foreground" />
      {value && <button onClick={() => onChange("")}><X size={14} className="text-muted-foreground" /></button>}
    </div>
  );
}

function PrimaryBtn({ label, onClick, icon: Icon, loading, fullWidth = true, type = "button" }: { label: string; onClick?: () => void; icon?: React.ElementType; loading?: boolean; fullWidth?: boolean; type?: "button" | "submit" }) {
  const { t } = useLanguage();
  return (
    <button type={type} onClick={onClick} className={`${fullWidth ? "w-full" : ""} bg-primary text-white rounded-2xl py-4 font-semibold text-sm flex items-center justify-center gap-2 active:scale-[0.98] transition-transform shadow-lg shadow-primary/20`}>
      {loading ? <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 0.8, ease: "linear" }} className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full" /> : <>{Icon && <Icon size={18} />}{t(label)}</>}
    </button>
  );
}

function OutlineBtn({ label, onClick, icon: Icon }: { label: string; onClick?: () => void; icon?: React.ElementType }) {
  const { t } = useLanguage();
  return (
    <button onClick={onClick} className="flex-1 border border-border bg-card rounded-2xl py-3.5 text-sm font-semibold text-foreground flex items-center justify-center gap-2 active:scale-[0.98] transition-transform">
      {Icon && <Icon size={16} />}{t(label)}
    </button>
  );
}

type NavTarget = Screen;
function AdminBottomNav({ active, onNav, onMore }: { active: string; onNav: (s: NavTarget) => void; onMore?: () => void }) {
  const { t } = useLanguage();
  const items = [
    { icon: Home, label: t("navHome"), s: "admin_dashboard" as NavTarget },
    { icon: Users, label: t("navStudents"), s: "student_list" as NavTarget },
    { icon: CheckSquare, label: t("navAttendance"), s: "attendance_dashboard" as NavTarget },
    { icon: Bell, label: t("navNotices"), s: "announcements" as NavTarget },
    { icon: MoreHorizontal, label: t("navMore"), s: "settings" as NavTarget },
  ];
  return (
    <div className="absolute bottom-0 left-0 right-0 bg-card border-t border-border px-1 pb-4 pt-2 z-20 flex-shrink-0">
      <div className="flex justify-around">
        {items.map(({ icon: I, label, s }) => {
          const on = active === s;
          return (
            <button key={s} onClick={() => s === "settings" && onMore ? onMore() : onNav(s)} className="flex flex-col items-center gap-0.5 px-2 py-1">
              <div className={`p-1.5 rounded-xl ${on ? "bg-primary" : ""}`}><I size={20} className={on ? "text-white" : "text-muted-foreground"} /></div>
              <span className={`text-[10px] font-medium ${on ? "text-primary" : "text-muted-foreground"}`}>{label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function TeacherBottomNav({ active, onNav }: { active: string; onNav: (s: NavTarget) => void }) {
  const { t } = useLanguage();
  const items = [
    { icon: Home, label: t("navHome"), s: "teacher_dashboard" as NavTarget },
    { icon: CheckSquare, label: t("navAttendance"), s: "teacher_attendance" as NavTarget },
    { icon: BookOpen, label: t("navHW"), s: "teacher_homework" as NavTarget },
    { icon: Award, label: t("navExams"), s: "exam_dashboard" as NavTarget },
    { icon: Bell, label: t("navNotices"), s: "announcements" as NavTarget },
  ];
  return (
    <div className="absolute bottom-0 left-0 right-0 bg-card border-t border-border px-1 pb-4 pt-2 z-20">
      <div className="flex justify-around">
        {items.map(({ icon: I, label, s }) => {
          const on = active === s;
          return (
            <button key={s} onClick={() => onNav(s)} className="flex flex-col items-center gap-0.5 px-2 py-1">
              <div className={`p-1.5 rounded-xl ${on ? "bg-primary" : ""}`}><I size={20} className={on ? "text-white" : "text-muted-foreground"} /></div>
              <span className={`text-[10px] font-medium ${on ? "text-primary" : "text-muted-foreground"}`}>{label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function ParentBottomNav({ active, onNav }: { active: string; onNav: (s: NavTarget) => void }) {
  const { t } = useLanguage();
  const items = [
    { icon: Home, label: t("navHome"), s: "parent_dashboard" as NavTarget },
    { icon: CheckSquare, label: t("navAttendance"), s: "parent_attendance" as NavTarget },
    { icon: BookOpen, label: t("navHW"), s: "homework" as NavTarget },
    { icon: Award, label: t("navExams"), s: "marksheet" as NavTarget },
    { icon: Bell, label: t("navNotices"), s: "announcements" as NavTarget },
  ];
  return (
    <div className="absolute bottom-0 left-0 right-0 bg-card border-t border-border px-1 pb-4 pt-2 z-20">
      <div className="flex justify-around">
        {items.map(({ icon: I, label, s }) => {
          const on = active === s;
          return (
            <button key={s} onClick={() => onNav(s)} className="flex flex-col items-center gap-0.5 px-2 py-1">
              <div className={`p-1.5 rounded-xl ${on ? "bg-primary" : ""}`}><I size={20} className={on ? "text-white" : "text-muted-foreground"} /></div>
              <span className={`text-[10px] font-medium ${on ? "text-primary" : "text-muted-foreground"}`}>{label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}


function NavDrawer({ open, onClose, onNav, role }: { open: boolean; onClose: () => void; onNav: (s: Screen) => void; role: Role }) {
  const { t, language } = useLanguage();
  const groups = [
    { label: language === "gu" ? "મુખ્ય" : "Main", items: [{ icon: Home, label: t("navHome"), s: "admin_dashboard" as Screen }, { icon: Bell, label: t("recentAnnouncements"), s: "announcements" as Screen }, { icon: Bell, label: t("pushNotifications"), s: "notifications" as Screen }] },
    { label: language === "gu" ? "સંચાલન" : "Management", items: [{ icon: Users, label: t("navStudents"), s: "student_list" as Screen }, { icon: GraduationCap, label: language === "gu" ? "શિક્ષકો" : "Teachers", s: "teacher_list" as Screen }, { icon: FileText, label: t("navFees"), s: "fee_dashboard" as Screen }, { icon: Grid, label: language === "gu" ? "વર્ગો" : "Classes", s: "class_management" as Screen }, { icon: Layers, label: language === "gu" ? "બેચ" : "Batches", s: "batch_management" as Screen }] },
    { label: language === "gu" ? "હાજરી" : "Attendance", items: [{ icon: CheckSquare, label: t("navAttendance"), s: "attendance_dashboard" as Screen }, { icon: QrCode, label: t("generateQR"), s: "qr_generator" as Screen }, { icon: Users, label: language === "gu" ? "વિદ્યાર્થી હાજરી" : "Student Attend.", s: "student_attendance" as Screen }, { icon: FileSpreadsheet, label: language === "gu" ? "વર્ગવાર હાજરી અહેવાલ" : "Class Attendance Report", s: "class_attendance_report" as Screen }] },
    { label: language === "gu" ? "અભ્યાસ" : "Academics", items: [{ icon: Star, label: language === "gu" ? "હિફ્ઝ ૩-સત્ર કૈફિયત" : "Hifz 3-Term Kaifiyat", s: "hifz_kaifiyat" as Screen }, { icon: BookOpen, label: t("navQuran"), s: "quran_sabak_entry" as Screen }, { icon: TrendingUp, label: language === "gu" ? "કુરાન પ્રગતિ અહેવાલ" : "Quran Progress Report", s: "admin_quran_progress" as Screen }, { icon: Award, label: t("navExams"), s: "exam_dashboard" as Screen }, { icon: Calendar, label: language === "gu" ? "શૈક્ષણિક કેલેન્ડર" : "Academic Calendar", s: "academic_calendar" as Screen }, { icon: FileText, label: language === "gu" ? "માર્કશીટ" : "Marksheets", s: "marksheet" as Screen }, { icon: BookOpen, label: language === "gu" ? "વિષયો" : "Subjects", s: "subject_management" as Screen }, { icon: BookMarked, label: t("navLibrary"), s: "library_dashboard" as Screen }] },
    { label: language === "gu" ? "વિશ્લેષણ" : "Insights", items: [{ icon: BarChart2, label: language === "gu" ? "અહેવાલો" : "Reports", s: "reports" as Screen }, { icon: Activity, label: language === "gu" ? "એનાલિટિક્સ" : "Analytics", s: "analytics" as Screen }] },
    { label: language === "gu" ? "સિસ્ટમ" : "System", items: [{ icon: Settings, label: t("schoolSettings" as any) || (language === "gu" ? "શાળા સેટિંગ્સ" : "School Settings"), s: "school_settings" as Screen }, { icon: User, label: t("editProfile"), s: "profile" as Screen }] },
  ];
  return (
    <AnimatePresence>
      {open && <>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} className="absolute inset-0 bg-black/50 z-40 backdrop-blur-[2px]" />
        <motion.div initial={{ x: -300 }} animate={{ x: 0 }} exit={{ x: -300 }} transition={{ type: "spring", damping: 28, stiffness: 280 }} className="absolute inset-y-0 left-0 w-72 bg-sidebar z-50 flex flex-col shadow-2xl overflow-hidden">
          <div className="px-5 pt-8 pb-5 border-b border-sidebar-border">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 bg-white/10 rounded-2xl flex items-center justify-center border border-white/20"><span className="text-2xl font-black text-accent" style={{ fontFamily: "Amiri, serif" }}>م</span></div>
              <div className="flex-1"><p className="text-white font-bold text-sm">{t("appName")}</p><p className="text-white/40 text-[10px]">v2.0</p></div>
              <button onClick={onClose} className="p-1.5 rounded-xl bg-white/10 active:scale-90"><X size={16} className="text-white/70" /></button>
            </div>
            <div className="flex items-center gap-3 bg-white/8 rounded-2xl p-3">
              <div className="w-10 h-10 bg-accent rounded-xl flex items-center justify-center flex-shrink-0"><span className="text-sm font-bold text-foreground">MS</span></div>
              <div className="flex-1 min-w-0">
                <p className="text-white text-sm font-semibold">Mufti Salman</p>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <p className="text-white/40 text-xs capitalize">{role === "admin" ? t("adminRole") : role === "principal" ? t("principalRole") : role || "Administrator"}</p>
                  <span className="text-white/30 text-xs">•</span>
                  <span className="text-amber-300 text-[10px] font-medium flex items-center gap-0.5"><Moon size={9} className="fill-amber-300" /> {getIslamicDate()}</span>
                </div>
              </div>
            </div>
          </div>
          <div className="flex-1 overflow-y-auto py-3 px-3">
            {groups.map(g => (
              <div key={g.label} className="mb-1">
                <p className="text-white/30 text-[9px] font-bold uppercase tracking-widest px-3 py-2">{g.label}</p>
                {g.items.map(item => (
                  <button key={item.label} onClick={() => { onNav(item.s); onClose(); }} className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-white transition-colors text-sm font-medium active:scale-[0.98]">
                    <item.icon size={17} />{item.label}
                  </button>
                ))}
              </div>
            ))}
          </div>
          <div className="px-3 pb-8 border-t border-sidebar-border pt-3 space-y-2">
            <div className="flex items-center justify-between px-3 py-2 bg-white/5 rounded-xl">
              <div className="flex items-center gap-2 text-white/80 text-xs font-semibold">
                <Globe size={15} className="text-accent" />
                <span>{t("language")}</span>
              </div>
              <LanguageToggle compact variant="glass" />
            </div>
            <button onClick={onClose} className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-red-400 hover:bg-white/5 text-sm font-medium">
              <LogOut size={17} />{t("signOut")}
            </button>
          </div>
        </motion.div>
      </>}
    </AnimatePresence>
  );
}

// ─── SCREENS ─────────────────────────────────────────────────────────────────

function SplashScreen({ onDone }: { onDone: () => void }) {
  const { t } = useLanguage();
  useEffect(() => { const timer = setTimeout(onDone, 2800); return () => clearTimeout(timer); }, [onDone]);
  return (
    <div className="absolute inset-0 bg-primary flex flex-col items-center justify-center overflow-hidden">
      {/* Language Toggle on First Page (Splash) */}
      <div className="absolute top-10 right-4 z-30">
        <LanguageToggle compact variant="glass" />
      </div>
      <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse at 20% 20%, rgba(201,162,39,0.12) 0%, transparent 55%), radial-gradient(ellipse at 80% 80%, rgba(255,255,255,0.04) 0%, transparent 55%)" }} />
      <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")" }} />
      <motion.div initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }} className="flex flex-col items-center gap-5">
        <div className="w-28 h-28 bg-white/10 rounded-[32px] flex items-center justify-center border border-white/15 shadow-2xl">
          <div className="w-20 h-20 flex flex-col items-center justify-center">
            <span className="text-6xl font-black text-accent leading-none" style={{ fontFamily: "Amiri, serif" }}>م</span>
          </div>
        </div>
        <div className="text-center">
          <motion.h1 initial={{ y: 10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.3, duration: 0.6 }} className="text-4xl font-bold text-white tracking-tight">{t("appName")}</motion.h1>
          <motion.p initial={{ y: 8, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.5, duration: 0.6 }} className="text-white/50 text-sm mt-1.5 font-medium">{t("appSubtitle")}</motion.p>
        </div>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }} className="flex gap-1.5 mt-4">
          {[0, 0.25, 0.5].map((d, i) => (
            <motion.div key={i} className="w-2 h-2 bg-white/30 rounded-full" animate={{ opacity: [0.3, 1, 0.3], scale: [0.8, 1.2, 0.8] }} transition={{ repeat: Infinity, duration: 1.4, delay: d }} />
          ))}
        </motion.div>
      </motion.div>
      <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }} className="absolute bottom-10 text-white/25 text-[11px] font-medium tracking-widest uppercase">{t("poweredBy")}</motion.p>
    </div>
  );
}

function OnboardingScreen({ onDone }: { onDone: () => void }) {
  const { t, language } = useLanguage();
  const [step, setStep] = useState(0);
  const slides = [
    {
      icon: "🕌",
      title: language === "gu" ? "મરકઝ મક્તબમાં\nસ્વાગત છે" : "Welcome to\nMarkaz Maktab",
      desc: language === "gu"
        ? "તખ્તી અને કાયદાથી લઈને કુરાન નાઝરા, હિફ્ઝ અને હાઈ ક્લાસ સુધી — આપણા મક્તબનું સંપૂર્ણ સંચાલન એક જ એપમાં."
        : "From Takhti and Qaida to Quran Nazira, Hifz and High Class — run your whole maktab from one app.",
      color: "from-primary/5 to-primary/0"
    },
    {
      icon: "📱",
      title: language === "gu" ? "દરેક શિફ્ટની\nહાજરી" : "Attendance for\nEvery Shift",
      desc: language === "gu"
        ? "સવાર, બપોર અને સાંજની શિફ્ટમાં દરેક વર્ગની હાજરી લો. ઉસ્તાદ QR કોડ સ્કેન કરીને પોતાની હાજરી નોંધે."
        : "Take class-wise attendance across Morning, Afternoon and Evening shifts. Ustads check in by scanning the maktab QR code.",
      color: "from-amber-50 to-amber-50/0"
    },
    {
      icon: "📖",
      title: language === "gu" ? "સબક, ફી અને\nવાલીઓ સાથે જોડાણ" : "Sabak, Fees &\nParents Connected",
      desc: language === "gu"
        ? "રોજનો સબક અને હિફ્ઝ પ્રગતિ નોંધો, ફી વસૂલ કરો અને હાજરી તથા અહેવાલો વાલીઓ સાથે શેર કરો."
        : "Record daily sabak and Hifz progress, collect fees, and keep parents updated with attendance and reports.",
      color: "from-blue-50 to-blue-50/0"
    },
  ];
  const slide = slides[step];
  return (
    <div className="absolute inset-0 flex flex-col bg-background">
      <div className="flex items-center justify-between px-5 pt-4 z-20">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 bg-primary rounded-lg flex items-center justify-center">
            <span className="text-white text-xs font-bold" style={{ fontFamily: "Amiri, serif" }}>م</span>
          </div>
          <span className="text-xs font-bold text-foreground">{t("appName")}</span>
        </div>
        <div className="flex items-center gap-2">
          <LanguageToggle compact variant="pill" />
          <button onClick={onDone} className="text-xs font-semibold text-muted-foreground px-3 py-1.5 rounded-full bg-muted active:scale-95">{t("skip")}</button>
        </div>
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={step} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }} transition={{ duration: 0.35 }} className="flex-1 flex flex-col items-center justify-center px-8 text-center">
          <div className={`w-48 h-48 rounded-3xl bg-gradient-to-b ${slide.color} flex items-center justify-center mb-8 border border-border/40 shadow-sm`}>
            <span className="text-8xl leading-none">{slide.icon}</span>
          </div>
          <h2 className="text-2xl font-bold text-foreground mb-3 whitespace-pre-line leading-tight">
            {slide.title}
          </h2>
          <p className="text-muted-foreground text-sm leading-relaxed">
            {slide.desc}
          </p>
        </motion.div>
      </AnimatePresence>
      <div className="px-6 pb-10 space-y-5">
        <div className="flex gap-2 justify-center">
          {slides.map((_, i) => <div key={i} className={`h-1.5 rounded-full transition-all ${i === step ? "w-8 bg-primary" : "w-2 bg-muted"}`} />)}
        </div>
        {step < slides.length - 1 ? (
          <PrimaryBtn label={t("continue")} onClick={() => setStep(s => s + 1)} icon={ArrowRight} />
        ) : (
          <PrimaryBtn label={t("getStarted")} onClick={onDone} icon={ArrowRight} />
        )}
      </div>
    </div>
  );
}

function WelcomeScreen({ onLogin, onRole }: { onLogin: () => void; onRole: (r: Role) => void }) {
  const { t, language } = useLanguage();
  return (
    <div className="absolute inset-0 flex flex-col overflow-hidden bg-background">
      <div className="bg-primary flex-[1.1] flex flex-col items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse at 30% 40%, rgba(201,162,39,0.15) 0%, transparent 60%)" }} />
        <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.7 }} className="text-center px-8 z-10">
          <div className="w-20 h-20 bg-white/10 rounded-3xl flex items-center justify-center mx-auto mb-5 border border-white/20">
            <span className="text-4xl font-black text-accent" style={{ fontFamily: "Amiri, serif" }}>م</span>
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">{t("appName")}</h1>
          <p className="text-white/60 text-sm leading-relaxed max-w-[260px] mx-auto font-medium">
            {language === "gu" ? "મક્તબ મેનેજમેન્ટ સિસ્ટમ" : "Maktab Management System"}
          </p>
        </motion.div>
        <div className="absolute bottom-0 left-0 right-0 h-7 bg-background rounded-t-[2.5rem]" />
      </div>
      <div className="bg-background px-5 pt-1 pb-8 space-y-3">
        {/* Prominent Language Switcher Bar on First Page */}
        <div className="flex items-center justify-between px-1 mb-2">
          <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-widest">{t("chooseRole")}</p>
          <LanguageToggle compact variant="pill" />
        </div>
        <div className="grid grid-cols-2 gap-2.5">
          {[
            { role: "admin" as Role, label: t("adminRole"), icon: Shield, bg: "bg-primary", fg: "text-white" },
            { role: "principal" as Role, label: t("principalRole"), icon: Star, bg: "bg-accent", fg: "text-foreground" },
            { role: "teacher" as Role, label: t("teacherRole"), icon: GraduationCap, bg: "bg-secondary", fg: "text-primary dark:text-emerald-300" },
            { role: "parent" as Role, label: t("parentRole"), icon: User, bg: "bg-muted", fg: "text-foreground" },
          ].map(({ role, label, icon: Icon, bg, fg }) => (
            <motion.button key={role} whileTap={{ scale: 0.95 }} onClick={() => { onRole(role); onLogin(); }} className={`${bg} ${fg} rounded-2xl p-4 flex flex-col items-center gap-2 font-semibold text-sm shadow-sm`}>
              <Icon size={24} />{label}
            </motion.button>
          ))}
        </div>
        <p className="text-center text-[10px] text-muted-foreground/60 mt-4">{t("termsNotice")}</p>
      </div>
    </div>
  );
}

function LoginScreen({ role, onSuccess, onBack, onForgot }: { role: Role; onSuccess: () => void; onBack: () => void; onForgot: () => void }) {
  const { t, language } = useLanguage();
  const [phone, setPhone] = useState("");
  const [pass, setPass] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const signIn = () => {
    if (phone.replace(/\D/g, "").length < 10) return setError(language === "gu" ? "કૃપા કરીને ૧૦ અંકનો મોબાઇલ નંબર દાખલ કરો" : "Please enter your 10-digit mobile number.");
    if (pass.length < 4) return setError(language === "gu" ? "કૃપા કરીને તમારો પાસવર્ડ દાખલ કરો" : "Please enter your password.");
    setError("");
    setLoading(true);
    setTimeout(() => { setLoading(false); onSuccess(); }, 1200);
  };
  const rl: Record<string, string> = {
    admin: t("adminRole"),
    principal: t("principalRole"),
    teacher: t("teacherRole"),
    parent: t("parentRole")
  };
  return (
    <div className="absolute inset-0 flex flex-col bg-background overflow-y-auto">
      <div className="bg-primary pt-14 pb-12 px-6 relative overflow-hidden flex-shrink-0">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle at 80% 30%, white 0%, transparent 50%)" }} />
        <div className="flex items-center justify-between mb-4">
          <button onClick={onBack} className="p-1 -ml-1 active:scale-90 transition-transform"><ChevronLeft size={22} className="text-white/70" /></button>
          <LanguageToggle compact variant="glass" />
        </div>
        <p className="text-white/50 text-xs font-semibold uppercase tracking-widest mb-1">{rl[role || "admin"]} {language === "gu" ? "પોર્ટલ" : "Portal"}</p>
        <h2 className="text-3xl font-bold text-white">{t("welcomeBack")}</h2>
        <p className="text-white/40 text-sm mt-1">{t("signInToMarkaz")}</p>
      </div>
      <div className="flex-1 px-5 pt-8 pb-6 space-y-4">
        <div>
          <label className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest mb-2 block">{t("phoneNumber")}</label>
          <div className="bg-input-background rounded-2xl px-4 py-3.5 flex items-center gap-3 border border-transparent focus-within:border-primary/30 transition-colors">
            <Phone size={17} className="text-muted-foreground flex-shrink-0" />
            <input type="tel" value={phone} onChange={e => setPhone(e.target.value)} placeholder="+91 98765 00000" className="flex-1 bg-transparent outline-none text-sm text-foreground placeholder:text-muted-foreground" />
          </div>
        </div>
        <div>
          <label className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest mb-2 block">{t("password")}</label>
          <div className="bg-input-background rounded-2xl px-4 py-3.5 flex items-center gap-3 border border-transparent focus-within:border-primary/30 transition-colors">
            <Lock size={17} className="text-muted-foreground flex-shrink-0" />
            <input type={showPass ? "text" : "password"} value={pass} onChange={e => setPass(e.target.value)} placeholder={language === "gu" ? "તમારો પાસવર્ડ દાખલ કરો" : "Enter your password"} className="flex-1 bg-transparent outline-none text-sm text-foreground placeholder:text-muted-foreground" />
            <button onClick={() => setShowPass(s => !s)}><Eye size={16} className="text-muted-foreground" /></button>
          </div>
        </div>
        <div className="flex justify-end"><button onClick={onForgot} className="text-xs text-primary font-semibold py-1">{t("forgotPassword")}</button></div>
        {error && <p className="text-xs text-red-600 font-semibold">{error}</p>}
        <PrimaryBtn label={loading ? t("signingIn") : t("signIn")} onClick={signIn} loading={loading} icon={ArrowRight} />
        <div className="bg-secondary rounded-2xl p-3 flex items-center gap-3 mt-2">
          <Shield size={15} className="text-primary flex-shrink-0" />
          <p className="text-xs text-primary font-medium">{language === "gu" ? "તમારો ડેટા એન્ક્રિપ્ટેડ અને સુરક્ષિત છે" : "Your data is encrypted & secured"}</p>
        </div>
      </div>
    </div>
  );
}
function ForgotPasswordScreen({ onBack, onNext }: { onBack: () => void; onNext: () => void }) {
  const [phone, setPhone] = useState("");
  const [sent, setSent] = useState(false);
  return (
    <div className="absolute inset-0 flex flex-col bg-background">
      <AppBar title="Reset Password" onBack={onBack} />
      <div className="flex-1 px-5 pt-8 space-y-5">
        <div className="w-16 h-16 bg-secondary rounded-2xl flex items-center justify-center">
          <Key size={28} className="text-primary" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-foreground mb-2">Forgot your password?</h2>
          <p className="text-sm text-muted-foreground leading-relaxed">Enter your registered phone number. We'll send a 6-digit OTP to reset your password.</p>
        </div>
        <div>
          <label className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest mb-2 block">Phone Number</label>
          <div className="bg-input-background rounded-2xl px-4 py-3.5 flex items-center gap-3">
            <Phone size={17} className="text-muted-foreground" />
            <input type="tel" value={phone} onChange={e => setPhone(e.target.value)} placeholder="+91 98765 00000" className="flex-1 bg-transparent outline-none text-sm text-foreground placeholder:text-muted-foreground" />
          </div>
        </div>
        {sent && (
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="bg-emerald-50 border border-emerald-200 rounded-2xl p-3 flex items-center gap-3">
            <CheckCircle size={16} className="text-emerald-600 flex-shrink-0" />
            <p className="text-xs text-emerald-700 font-medium">OTP sent to your registered number!</p>
          </motion.div>
        )}
        <PrimaryBtn label="Send OTP" onClick={() => { setSent(true); setTimeout(onNext, 1000); }} icon={Send} />
      </div>
    </div>
  );
}

function OTPScreen({ onBack, onSuccess }: { onBack: () => void; onSuccess: () => void }) {
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [loading, setLoading] = useState(false);
  const [timer, setTimer] = useState(30);
  const refs = useRef<(HTMLInputElement | null)[]>([]);
  useEffect(() => {
    const t = setInterval(() => setTimer(s => Math.max(0, s - 1)), 1000);
    return () => clearInterval(t);
  }, []);
  const handleChange = (i: number, v: string) => {
    const next = [...otp]; next[i] = v.slice(-1);
    setOtp(next);
    if (v && i < 5) refs.current[i + 1]?.focus();
  };
  const filled = otp.every(v => v !== "");
  return (
    <div className="absolute inset-0 flex flex-col bg-background">
      <AppBar title="OTP Verification" onBack={onBack} />
      <div className="flex-1 px-5 pt-8 space-y-6">
        <div className="w-16 h-16 bg-amber-50 rounded-2xl flex items-center justify-center"><span className="text-4xl">📲</span></div>
        <div>
          <h2 className="text-xl font-bold text-foreground mb-2">Enter OTP Code</h2>
          <p className="text-sm text-muted-foreground">We sent a 6-digit verification code to <span className="font-semibold text-foreground">+91 98765 ****7</span></p>
        </div>
        <div className="flex gap-2 justify-center">
          {otp.map((v, i) => (
            <input key={i} ref={el => { refs.current[i] = el; }} value={v} onChange={e => handleChange(i, e.target.value)} maxLength={1} className={`w-12 h-14 rounded-2xl text-center text-xl font-bold outline-none transition-all ${v ? "bg-primary text-white" : "bg-input-background text-foreground border border-border focus:border-primary"}`} />
          ))}
        </div>
        <div className="text-center">
          {timer > 0 ? <p className="text-sm text-muted-foreground">Resend in <span className="font-bold text-foreground">{timer}s</span></p> : <button onClick={() => { setTimer(30); setOtp(["", "", "", "", "", ""]); refs.current[0]?.focus(); }} className="text-sm text-primary font-semibold">Resend OTP</button>}
        </div>
        <PrimaryBtn label="Verify & Continue" loading={loading} onClick={() => { if (filled) { setLoading(true); setTimeout(onSuccess, 1000); } }} />
      </div>
    </div>
  );
}

function ResetSuccessScreen({ onDone }: { onDone: () => void }) {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center bg-background px-6 text-center">
      <motion.div initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring", stiffness: 180, damping: 15 }} className="flex flex-col items-center gap-5">
        <div className="w-24 h-24 bg-emerald-100 rounded-full flex items-center justify-center"><CheckCheck size={48} className="text-emerald-600" /></div>
        <div><h2 className="text-2xl font-bold text-foreground mb-2">Password Reset!</h2><p className="text-muted-foreground text-sm">Your password has been successfully reset. You can now sign in with your new password.</p></div>
        <PrimaryBtn label="Back to Login" onClick={onDone} icon={ArrowRight} />
      </motion.div>
    </div>
  );
}

// ─── ADMIN SCREENS ──────────────────────────────────────────────────────────

function AdminDashboard({ onNav, onDrawer, onOpenStudent }: { onNav: (s: Screen) => void; onDrawer: () => void; onOpenStudent: (id: number) => void }) {
  const { records } = useAttendance();
  const todayDay = records[APP_TODAY] ?? {};
  const todayPresent = students.filter(st => todayDay[st.id] && todayDay[st.id].status !== "Absent").length;
  const todayAbsent = students.filter(st => todayDay[st.id]?.status === "Absent").length;
  const todayLate = students.filter(st => todayDay[st.id]?.status === "Late").length;
  const todayRate = todayPresent + todayAbsent ? Math.round((todayPresent / (todayPresent + todayAbsent)) * 100) : 0;
  const { t, language } = useLanguage();
  const quickActions = [
    { label: language === "gu" ? "કેલેન્ડર" : "Calendar", icon: Calendar, s: "academic_calendar" as Screen, c: "bg-blue-50 text-blue-700" },
    { label: language === "gu" ? "QR હાજરી" : "QR Attend.", icon: QrCode, s: "qr_generator" as Screen, c: "bg-primary/10 text-primary" },
    { label: t("addStudent"), icon: UserPlus, s: "add_student" as Screen, c: "bg-amber-50 text-amber-700" },
    { label: t("navFees"), icon: FileText, s: "fee_dashboard" as Screen, c: "bg-emerald-50 text-emerald-700" },
    { label: language === "gu" ? "કુરાન સબક" : "Quran Sabak", icon: BookOpen, s: "quran_sabak_entry" as Screen, c: "bg-purple-50 text-purple-700" },
    { label: t("navLibrary"), icon: BookMarked, s: "library_dashboard" as Screen, c: "bg-indigo-50 text-indigo-700" },
    { label: t("navExams"), icon: Award, s: "exam_dashboard" as Screen, c: "bg-rose-50 text-rose-600" },
  ];
  return (
    <div className="absolute inset-0 flex flex-col bg-background">
      {/* Header */}
      <div className="bg-primary px-4 pt-2 pb-7 flex-shrink-0">
        <div className="flex items-center justify-between mb-4">
          <button onClick={onDrawer} className="p-2 rounded-full bg-white/10 active:scale-90"><Menu size={20} className="text-white" /></button>
          <span className="text-white font-bold text-sm">{t("appName")}</span>
          <div className="flex items-center gap-1.5">
            <LanguageToggle compact variant="glass" />
            <button onClick={() => onNav("notifications")} className="p-2 rounded-full bg-white/10 relative"><Bell size={18} className="text-white" /><span className="absolute top-1.5 right-1.5 w-2 h-2 bg-accent rounded-full border border-primary" /></button>
            <button onClick={() => onNav("profile")} className="w-9 h-9 rounded-full bg-accent flex items-center justify-center"><span className="text-[11px] font-bold text-foreground">MS</span></button>
          </div>
        </div>
        <div className="mb-4">
          <div className="flex items-center gap-2 mb-1">
            <span className="bg-white/15 text-amber-200 text-[10px] px-2.5 py-0.5 rounded-full font-semibold border border-white/20 flex items-center gap-1">
              <Moon size={10} className="text-amber-300 fill-amber-300" />
              {getIslamicDate()}
            </span>
          </div>
          <h2 className="text-white text-xl font-bold">Mufti Salman</h2>
          <p className="text-white/40 text-xs mt-0.5">{language === "gu" ? "મંગળવાર, 4 ઓગસ્ટ 2026 · સવારની શિફ્ટ સક્રિય" : "Tuesday, 4 August 2026 · Morning Shift Active"}</p>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {[[String(students.length), t("navStudents"), Users], [String(teachers.length), language === "gu" ? "શિક્ષકો" : "Teachers", GraduationCap], [`${todayRate}%`, t("navAttendance"), CheckSquare]].map(([v, l, Icon]) => (
            <div key={l as string} className="bg-white/10 rounded-2xl p-3 text-center border border-white/10">
              <p className="text-white text-xl font-bold">{v as string}</p>
              <p className="text-white/50 text-[10px]">{l as string}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="flex-1 overflow-y-auto pb-24 px-4 pt-4 space-y-5">
        {/* Quick Actions */}
        <div>
          <SectionHeader title={t("quickActions")} />
          <div className="grid grid-cols-4 gap-3">
            {quickActions.map(a => (
              <button key={a.label} onClick={() => onNav(a.s)} className="flex flex-col items-center gap-1.5 active:scale-90 transition-transform">
                <div className={`w-14 h-14 ${a.c} rounded-2xl flex items-center justify-center shadow-sm`}><a.icon size={22} /></div>
                <span className="text-[10px] font-medium text-muted-foreground text-center leading-tight">{a.label}</span>
              </button>
            ))}
          </div>
        </div>
        {/* Attendance Chart */}
        <div className="bg-card rounded-2xl p-4 shadow-sm border border-border">
          <div className="flex items-center justify-between mb-4">
            <SectionHeader title="Weekly Attendance" />
            <span className="text-[10px] font-bold text-primary bg-secondary px-2 py-0.5 rounded-full -mt-3">This Week</span>
          </div>
          <ResponsiveContainer width="100%" height={120}>
            <BarChart data={attendanceData} barSize={18} barGap={2}>
              <XAxis dataKey="day" tick={{ fontSize: 10, fill: "#5E7268" }} axisLine={false} tickLine={false} />
              <YAxis hide />
              <Tooltip contentStyle={{ borderRadius: 10, fontSize: 11, border: "1px solid rgba(0,0,0,0.06)" }} cursor={{ fill: "rgba(0,0,0,0.03)" }} />
              <Bar dataKey="present" fill="#0D6B4E" radius={[5, 5, 0, 0]} name="Present" />
              <Bar dataKey="absent" fill="#EEF1EC" radius={[5, 5, 0, 0]} name="Absent" />
            </BarChart>
          </ResponsiveContainer>
          <div className="flex gap-4 mt-1">
            <div className="flex items-center gap-1.5"><div className="w-2.5 h-2.5 bg-primary rounded-sm" /><span className="text-[10px] text-muted-foreground">Present</span></div>
            <div className="flex items-center gap-1.5"><div className="w-2.5 h-2.5 bg-muted rounded-sm" /><span className="text-[10px] text-muted-foreground">Absent</span></div>
          </div>
        </div>
        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-3">
          <StatCard label="Present Today" value={String(todayPresent)} sub={`${todayRate}% rate${todayLate ? ` · ${todayLate} late` : ""}`} icon={CheckCircle} iconBg="bg-emerald-600" trend="↑ 2% vs yesterday" onClick={() => onNav("attendance_list_present")} />
          <StatCard label="Absent Today" value={String(todayAbsent)} sub="Needs follow-up" icon={XCircle} iconBg="bg-red-500" onClick={() => onNav("attendance_list_absent")} />
        </div>
        {/* Announcements */}
        <div>
          <SectionHeader title="Recent Announcements" action="New" onAction={() => onNav("compose_announcement")} />
          {announcements.slice(0, 2).map(a => (
            <div key={a.id} onClick={() => onNav("announcements")} className="bg-card rounded-2xl p-3.5 shadow-sm border border-border flex gap-3 mb-2 active:bg-muted/50 transition-colors">
              <div className="w-9 h-9 bg-secondary rounded-xl flex items-center justify-center flex-shrink-0"><Bell size={16} className="text-primary" /></div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <p className="text-sm font-semibold text-foreground flex-1">{a.title}</p>
                  {!a.read && <div className="w-2 h-2 bg-primary rounded-full flex-shrink-0 mt-1" />}
                </div>
                <p className="text-xs text-muted-foreground mt-0.5 line-clamp-1">{a.body}</p>
                <p className="text-[10px] text-muted-foreground/60 mt-1">{a.time}</p>
              </div>
            </div>
          ))}
        </div>
        {/* Recent Students */}
        <div>
          <SectionHeader title="Students" action="View all" onAction={() => onNav("student_list")} />
          {students.slice(0, 3).map(s => (
            <div key={s.id} onClick={() => onOpenStudent(s.id)} className="bg-card rounded-2xl px-4 py-3 shadow-sm border border-border flex items-center gap-3 mb-2 active:scale-[0.98] transition-transform">
              <Avatar initials={s.photo} />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-foreground truncate">{s.name}</p>
                <p className="text-xs text-muted-foreground">{s.class}</p>
              </div>
              <div className="text-right">
                <p className={`text-sm font-bold ${s.attendance >= 90 ? "text-primary" : s.attendance >= 80 ? "text-amber-600" : "text-red-500"}`}>{s.attendance}%</p>
                <p className="text-[10px] text-muted-foreground">Attend.</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <AdminBottomNav active="admin_dashboard" onNav={onNav} onMore={onDrawer} />
    </div>
  );
}

function StudentListScreen({ onNav, onBack, onOpenStudent, initialClass = "All" }: { onNav: (s: Screen) => void; onBack: () => void; onOpenStudent: (id: number) => void; initialClass?: string }) {
  const [search, setSearch] = useState("");
  const [cls, setCls] = useState(initialClass);
  const [view, setView] = useState<"list" | "grid">("list");
  const [loading, setLoading] = useState(false);
  const [shift, setShift] = useState("All");
  const { records } = useAttendance();
  const [toast, showToast] = useToast();
  const shiftOf = (s: typeof students[number]) => classesData.find(c => c.name === s.class)?.shift ?? s.shift;
  const filtered = students.filter(s => (shift === "All" || shiftOf(s) === shift) && (cls === "All" || s.class === cls) && (s.name.toLowerCase().includes(search.toLowerCase()) || s.roll.includes(search)));
  const exportExcel = () => {
    if (!filtered.length) return;
    const isAll = shift === "All" && cls === "All" && !search;
    const rows: XlsxCell[][] = [
      ["Sr.", "Roll No.", "Student Name", "Class", "Shift", "Class Teacher", "Guardian", "Phone", "Monthly Fee (Rs.)", "Attendance %", "Status"],
      ...filtered.map((s, i) => [
        i + 1, s.roll, s.name, s.class, shiftOf(s), classesData.find(c => c.name === s.class)?.teacher ?? "-",
        s.guardian, s.phone, Number(s.fee.replace(/[^\d]/g, "")) || s.fee, attendanceRate(records, s.id), s.status === "active" ? "Active" : "Needs attention",
      ]),
    ];
    const label = isAll ? "All_Students" : safeFileName([cls !== "All" ? cls : "", shift !== "All" ? shift : "", search ? "Search" : ""].filter(Boolean).join("_") || "Students");
    downloadXlsx(`Markaz_Maktab_${label}.xlsx`, [{ name: "Students", rows }]);
    showToast(`Downloaded ${filtered.length} ${filtered.length === 1 ? "student" : "students"} to Excel`);
  };
  const clsOptions = ["All", ...classesData.filter(c => shift === "All" || c.shift === shift).map(c => c.name)];
  const changeShift = (s: string) => {
    setShift(s);
    if (s !== "All" && cls !== "All" && classesData.find(c => c.name === cls)?.shift !== s) setCls("All");
  };

  if (loading) return <SkeletonListScreen onBack={onBack} title="Students" />;

  return (
    <div className="absolute inset-0 flex flex-col bg-background">
      <AppBar title={`Students (${students.length})`} onBack={onBack} right={
        <div className="flex gap-1.5">
          <button onClick={() => setView(v => v === "list" ? "grid" : "list")} className="p-2 rounded-full bg-muted">{view === "list" ? <Grid size={17} className="text-muted-foreground" /> : <List size={17} className="text-muted-foreground" />}</button>
          <button onClick={() => onNav("add_student")} className="w-8 h-8 bg-primary rounded-full flex items-center justify-center"><Plus size={17} className="text-white" /></button>
        </div>
      } />
      <div className="px-4 py-3 space-y-3 flex-shrink-0">
        <SearchBar placeholder="Search by name or roll no..." value={search} onChange={setSearch} />
        <div className="flex gap-2">
          {["All", "Morning", "Afternoon", "Evening"].map(s => (
            <button key={s} onClick={() => changeShift(s)} className={`flex-1 py-2 rounded-xl text-xs font-semibold transition-colors ${shift === s ? "bg-primary text-white" : "bg-card border border-border text-muted-foreground"}`}>{s}</button>
          ))}
        </div>
        <div className="flex gap-2 overflow-x-auto pb-1">
          {clsOptions.map(c => <Chip key={c} label={c} active={cls === c} onClick={() => setCls(c)} />)}
        </div>
      </div>
      <div className="flex-1 overflow-y-auto px-4 pb-4">
        <div className="flex items-center justify-between mb-3">
          <p className="text-xs text-muted-foreground font-medium">{filtered.length} {filtered.length === 1 ? "student" : "students"} found</p>
          <button onClick={exportExcel} disabled={!filtered.length} className="flex items-center gap-1.5 bg-emerald-50 text-emerald-700 border border-emerald-200 px-3 py-1.5 rounded-full text-xs font-semibold active:scale-95 disabled:opacity-40">
            <FileSpreadsheet size={13} />Download Excel
          </button>
        </div>
        {filtered.length === 0 ? <EmptyState icon={Users} title="No students found" desc="Try adjusting your search or filters" action="Clear Filters" onAction={() => { setSearch(""); setCls("All"); setShift("All"); }} /> : (
          view === "list" ? (
            <div className="space-y-2">
              {filtered.map((s, i) => (
                <motion.div key={s.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }} onClick={() => onOpenStudent(s.id)} className="bg-card rounded-2xl p-4 shadow-sm border border-border flex items-center gap-3 active:scale-[0.98] transition-transform">
                  <Avatar initials={s.photo} size="lg" />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2"><p className="font-semibold text-foreground">{s.name}</p>{s.status === "warning" && <AlertTriangle size={12} className="text-amber-500" />}</div>
                    <p className="text-xs text-muted-foreground">{s.roll} · {s.class}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden"><div className="h-full bg-primary rounded-full" style={{ width: `${s.attendance}%` }} /></div>
                      <span className={`text-[11px] font-bold ${s.attendance >= 90 ? "text-primary" : s.attendance >= 80 ? "text-amber-600" : "text-red-500"}`}>{s.attendance}%</span>
                    </div>
                  </div>
                  <ChevronRight size={15} className="text-muted-foreground" />
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3">
              {filtered.map((s, i) => (
                <motion.div key={s.id} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.04 }} onClick={() => onOpenStudent(s.id)} className="bg-card rounded-2xl p-4 shadow-sm border border-border text-center active:scale-95 transition-transform">
                  <Avatar initials={s.photo} size="lg" bg={i % 2 === 0 ? "primary" : "accent"} />
                  <p className="font-semibold text-foreground text-sm mt-2">{s.name.split(" ")[0]}</p>
                  <p className="text-[10px] text-muted-foreground">{s.class}</p>
                  <p className="text-base font-bold text-primary mt-2">{s.attendance}%</p>
                </motion.div>
              ))}
            </div>
          )
        )}
      </div>
      {/* FAB */}
      <motion.button whileTap={{ scale: 0.9 }} onClick={() => onNav("add_student")} className="absolute bottom-6 right-4 w-14 h-14 bg-primary rounded-2xl shadow-xl shadow-primary/30 flex items-center justify-center z-10">
        <Plus size={24} className="text-white" />
      </motion.button>
      {toast}
    </div>
  );
}

function AddStudentScreen({ onBack, student }: { onBack: () => void; student?: typeof students[number] }) {
  const editing = !!student;
  const [step, setStep] = useState(1);
  const [photo, setPhoto] = useState<string | null>(null);
  const emptyForm = { name: "", dob: "", guardian: "", phone: "", address: "", fee: "", admission: "" };
  const [form, setForm] = useState(student
    ? { ...emptyForm, name: student.name, guardian: student.guardian, phone: student.phone, fee: student.fee.replace(/[^0-9]/g, "") }
    : emptyForm);
  const [shift, setShift] = useState(student?.shift ?? "Morning");
  const [cls, setCls] = useState(student?.class ?? "");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) => setForm(f => ({ ...f, [k]: e.target.value }));
  const shiftClasses = classesData.filter(c => c.shift === shift).map(c => c.name);

  const next = () => {
    if (step === 1 && (!form.name.trim() || !form.guardian.trim() || form.phone.replace(/\D/g, "").length < 10))
      return setError("Please enter the student's name, guardian name and a 10-digit phone number.");
    if (step === 2 && !cls) return setError("Please select a class.");
    setError("");
    if (step < 3) setStep(s => s + 1); else setSuccess(true);
  };

  if (success) return (
    <div className="absolute inset-0 flex flex-col items-center justify-center bg-background px-6 text-center">
      <motion.div initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring" }} className="flex flex-col items-center gap-5">
        <div className="w-24 h-24 bg-primary rounded-full flex items-center justify-center shadow-2xl shadow-primary/30"><CheckCircle size={52} className="text-white" /></div>
        <div>
          <h2 className="text-2xl font-bold text-foreground mb-2">{editing ? "Student Updated!" : "Student Registered!"}</h2>
          <p className="text-muted-foreground text-sm">{editing ? `${form.name}'s details have been saved.` : `${form.name} has been successfully enrolled. Login credentials sent to guardian's phone.`}</p>
        </div>
        <div className="flex gap-3 w-full">
          {!editing && <OutlineBtn label="Add Another" onClick={() => { setForm(emptyForm); setCls(""); setPhoto(null); setStep(1); setSuccess(false); }} />}
          <button onClick={onBack} className="flex-1 bg-primary text-white rounded-2xl py-3.5 text-sm font-semibold">Done</button>
        </div>
      </motion.div>
    </div>
  );

  const field = (label: string, key: keyof typeof form, placeholder: string, Icon: React.ElementType, type = "text") => (
    <div key={key}>
      <label className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest mb-2 block">{label}</label>
      <div className="bg-input-background rounded-2xl px-4 py-3.5 flex items-center gap-3">
        <Icon size={16} className="text-muted-foreground" />
        <input type={type} value={form[key]} onChange={set(key)} placeholder={placeholder} className="flex-1 bg-transparent outline-none text-sm text-foreground placeholder:text-muted-foreground min-w-0" />
      </div>
    </div>
  );

  return (
    <div className="absolute inset-0 flex flex-col bg-background">
      <AppBar title={editing ? "Edit Student" : "Enroll New Student"} onBack={onBack} />
      <div className="px-4 pt-4 pb-2 flex-shrink-0">
        <div className="flex items-center gap-2 mb-4">
          {["Personal", "Academic", "Review"].map((l, i) => (
            <div key={l} className="flex-1 flex flex-col items-center gap-1">
              <div className={`h-1.5 w-full rounded-full transition-colors ${i + 1 <= step ? "bg-primary" : "bg-muted"}`} />
              <span className={`text-[9px] font-semibold ${i + 1 <= step ? "text-primary" : "text-muted-foreground"}`}>{l}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="flex-1 overflow-y-auto px-4 pb-4 space-y-4">
        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div key="s1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-4">
              <h3 className="font-bold text-foreground text-base">Personal Information</h3>
              <label className="w-full border-2 border-dashed border-border rounded-2xl py-6 flex flex-col items-center gap-2 text-muted-foreground active:bg-muted/50 transition-colors cursor-pointer">
                {photo ? <img src={photo} alt="Student" className="w-20 h-20 rounded-2xl object-cover" /> : <Camera size={30} />}
                <span className="text-sm font-medium">{photo ? "Change Photo" : "Upload Student Photo"}</span>
                <span className="text-xs">Tap to choose from gallery</span>
                <input type="file" accept="image/*" className="hidden" onChange={e => { const f = e.target.files?.[0]; if (f) setPhoto(URL.createObjectURL(f)); }} />
              </label>
              {field("Full Name", "name", "e.g. Ahmed Bilal", User)}
              {field("Date of Birth", "dob", "DD/MM/YYYY", Calendar, "date")}
              {field("Guardian Name", "guardian", "Father's / Guardian's Name", Users)}
              {field("Phone Number", "phone", "+91 98765 00000", Phone, "tel")}
              {field("Address", "address", "Home address", Map)}
            </motion.div>
          )}
          {step === 2 && (
            <motion.div key="s2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-4">
              <h3 className="font-bold text-foreground text-base">Academic Information</h3>
              <div>
                <label className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest mb-2 block">Shift</label>
                <div className="flex gap-2">
                  {["Morning", "Afternoon", "Evening"].map(s => <button key={s} onClick={() => { setShift(s); if (!classesData.some(c => c.name === cls && c.shift === s)) setCls(""); }} className={`flex-1 py-3 rounded-2xl text-xs font-semibold border transition-colors ${shift === s ? "bg-primary text-white border-primary" : "border-border text-muted-foreground bg-card"}`}>{s}</button>)}
                </div>
              </div>
              <div>
                <label className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest mb-2 block">Class / Level ({shift})</label>
                <div className="grid grid-cols-2 gap-2">
                  {shiftClasses.map(c => <button key={c} onClick={() => setCls(c)} className={`py-2.5 rounded-xl text-xs font-semibold border transition-colors ${cls === c ? "bg-primary text-white border-primary" : "border-border text-muted-foreground bg-card"}`}>{c}</button>)}
                </div>
              </div>
              {field("Monthly Fee (₹)", "fee", "0", Wallet, "number")}
              {field("Admission Date", "admission", "DD/MM/YYYY", Calendar, "date")}
            </motion.div>
          )}
          {step === 3 && (
            <motion.div key="s3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-4">
              <h3 className="font-bold text-foreground text-base">Review & Confirm</h3>
              <div className="bg-card rounded-2xl border border-border overflow-hidden">
                {[["Full Name", form.name], ["Roll No.", student?.roll ?? `MD-${String(students.length + 1).padStart(3, "0")} (Auto)`], ["Class", cls], ["Shift", shift], ["Guardian", form.guardian], ["Phone", form.phone], ["Monthly Fee", form.fee ? `₹${Number(form.fee).toLocaleString("en-IN")}` : "-"], ["Admission", form.admission || "-"]].map(([k, v], i, arr) => (
                  <div key={k} className={`flex justify-between items-center px-4 py-3 ${i < arr.length - 1 ? "border-b border-border/50" : ""}`}>
                    <span className="text-xs text-muted-foreground font-medium">{k}</span>
                    <span className="text-sm font-semibold text-foreground text-right">{v}</span>
                  </div>
                ))}
              </div>
              {!editing && (
                <div className="bg-secondary rounded-2xl p-3.5 flex items-start gap-3">
                  <Info size={15} className="text-primary mt-0.5 flex-shrink-0" />
                  <p className="text-xs text-primary font-medium leading-relaxed">Login credentials & roll number will be sent via SMS to the guardian's registered phone number.</p>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
        {error && <p className="text-xs text-red-600 font-semibold">{error}</p>}
      </div>
      <div className="px-4 py-4 bg-card border-t border-border flex-shrink-0">
        <div className="flex gap-3">
          {step > 1 && <OutlineBtn label="Back" onClick={() => { setError(""); setStep(s => s - 1); }} />}
          <button onClick={next} className="flex-1 bg-primary text-white rounded-2xl py-3.5 text-sm font-semibold">
            {step === 3 ? (editing ? "Save Changes ✓" : "Register Student ✓") : "Continue →"}
          </button>
        </div>
      </div>
    </div>
  );
}

function StudentProfileScreen({ onBack, onNav, studentId = 1, readOnly = false, feeRecords = feeRecordsData }: {
  onBack: () => void;
  onNav: (s: Screen) => void;
  studentId?: number;
  // Parent view: no editing, no staff actions
  readOnly?: boolean;
  feeRecords?: FeeRecord[];
}) {
  const { records } = useAttendance();
  const s = students.find(st => st.id === studentId) ?? students[0];
  const [tab, setTab] = useState<"overview" | "attendance" | "fee" | "results" | "homework">("overview");
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState(true);
  const phoneDigits = s.phone.replace(/\s/g, "");
  const currentFee = feeRecords.find(f => f.studentId === s.id && f.month === CURRENT_FEE_MONTH);
  const julyFee = feeRecords.find(f => f.studentId === s.id && f.month === "July 2026");
  const monthlyFee = currentFee?.amount ?? 0;
  const feeHistory = [
    { month: currentFee?.month ?? CURRENT_FEE_MONTH, status: currentFee?.status ?? "Pending", paidDate: currentFee?.paidDate ?? "-", receiptNo: currentFee?.receiptNo ?? "-" },
    { month: "July 2026", status: julyFee?.status ?? "Paid", paidDate: julyFee?.paidDate ?? "05 Jul 2026", receiptNo: julyFee?.receiptNo ?? "REC-9812" },
    { month: "June 2026", status: "Paid", paidDate: "04 Jun 2026", receiptNo: "REC-9701" },
    { month: "May 2026", status: "Paid", paidDate: "08 May 2026", receiptNo: "REC-9588" },
    { month: "April 2026", status: "Paid", paidDate: "03 Apr 2026", receiptNo: "REC-9466" },
  ];
  const studentClass = classesData.find(c => c.name === s.class);
  const classTeacher = studentClass ? teachers.find(t => sameTeacher(t.name, studentClass.teacher)) : undefined;
  const teacherName = classTeacher?.name ?? studentClass?.teacher;
  const teacherPhone = classTeacher?.phone.replace(/\s/g, "");
  const paidTotal = feeHistory.filter(f => f.status === "Paid").length * monthlyFee;
  const dueTotal = feeHistory.filter(f => f.status !== "Paid").length * monthlyFee;
  return (
    <div className="absolute inset-0 flex flex-col bg-background">
      <div className="bg-primary px-4 pt-2 pb-8 flex-shrink-0">
        <div className="flex items-center justify-between mb-4">
          <button onClick={onBack} className="p-2 rounded-full bg-white/10 active:scale-90"><ChevronLeft size={20} className="text-white" /></button>
          <span className="text-white font-semibold">{readOnly ? "My Child's Profile" : "Student Profile"}</span>
          {readOnly ? <div className="w-9" /> : (
            <div className="flex gap-2 relative">
              <button onClick={() => onNav("edit_student")} className="p-2 rounded-full bg-white/10"><Edit2 size={17} className="text-white" /></button>
              <button onClick={() => setMenuOpen(o => !o)} className="p-2 rounded-full bg-white/10"><MoreVertical size={17} className="text-white" /></button>
              {menuOpen && (
                <div className="absolute right-0 top-11 z-30 bg-card border border-border rounded-2xl shadow-xl py-1.5 w-48 text-sm">
                  {[
                    { label: "Edit Details", icon: Edit2, act: () => onNav("edit_student") },
                    { label: "Collect Fee", icon: Wallet, act: () => onNav("collect_fee") },
                    { label: "Call Guardian", icon: Phone, act: () => { window.location.href = `tel:${phoneDigits}`; } },
                    { label: active ? "Mark as Inactive" : "Mark as Active", icon: active ? XCircle : CheckCircle, act: () => setActive(a => !a) },
                  ].map(m => (
                    <button key={m.label} onClick={() => { setMenuOpen(false); m.act(); }} className="w-full flex items-center gap-2.5 px-3.5 py-2.5 text-foreground hover:bg-muted text-left">
                      <m.icon size={15} className="text-muted-foreground" />{m.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center border-2 border-white/30"><span className="text-2xl font-bold text-white">{s.photo}</span></div>
          <div>
            <h2 className="text-white text-xl font-bold">{s.name}</h2>
            <p className="text-white/60 text-xs">{s.roll} · {s.class}</p>
            <div className="flex items-center gap-2 mt-1.5">
              <span className="bg-white/15 text-white/80 text-[10px] font-semibold px-2 py-0.5 rounded-full">{s.shift} Shift</span>
              <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${active ? "bg-emerald-500/25 text-emerald-200" : "bg-red-500/30 text-red-100"}`}>{active ? "Active" : "Inactive"}</span>
            </div>
          </div>
        </div>
      </div>
      <div className="flex gap-1 px-4 pt-4 flex-shrink-0">
        {(["overview", "attendance", "fee", "results", "homework"] as const).map(t => (
          <button key={t} onClick={() => setTab(t)} className={`flex-1 py-2 px-1 rounded-xl text-[10px] font-semibold capitalize transition-colors ${tab === t ? "bg-primary text-white" : "text-muted-foreground hover:bg-muted"}`}>{t}</button>
        ))}
      </div>
      <div className="flex-1 overflow-y-auto px-4 pt-4 pb-4 space-y-3">
        {tab === "overview" && <>
          <div className="grid grid-cols-3 gap-2">
            {[["Attend.", `${attendanceRate(records, s.id)}%`, attendanceRate(records, s.id) >= 90 ? "Excellent" : attendanceRate(records, s.id) >= 75 ? "Good" : "Low"], ["Rank", "#4", "In class"], ["Status", "Active", "✓ Enrolled"]].map(([k, v, sub]) => (
              <div key={k} className="bg-card rounded-2xl p-3 text-center border border-border shadow-sm">
                <p className="text-lg font-bold text-primary">{v}</p>
                <p className="text-[10px] text-foreground font-semibold">{k}</p>
                <p className="text-[10px] text-emerald-600 font-medium">{sub}</p>
              </div>
            ))}
          </div>
          {teacherName && (
            <div className="bg-card rounded-2xl p-4 border border-border shadow-sm">
              <p className="font-semibold text-foreground text-sm mb-3">Class Teacher</p>
              <div className="flex items-center gap-3">
                <Avatar initials={classTeacher?.initials ?? teacherName.split(" ").map(w => w[0]).slice(0, 2).join("")} size="md" bg="blue" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-foreground truncate">{teacherName}</p>
                  {classTeacher?.subject && <p className="text-[11px] text-muted-foreground truncate">{classTeacher.subject}</p>}
                  {studentClass && <p className="text-[11px] text-muted-foreground leading-snug"><span className="whitespace-nowrap">{studentClass.shift} · {shiftTimes[studentClass.shift]}</span> · <span className="whitespace-nowrap">{studentClass.room}</span></p>}
                </div>
                {teacherPhone && (
                  <div className="flex gap-2 flex-shrink-0">
                    <a href={`sms:${teacherPhone}`} aria-label={`Message ${teacherName}`} className="w-10 h-10 rounded-full border border-border bg-card flex items-center justify-center active:scale-90 transition-transform"><MessageCircle size={17} className="text-primary" /></a>
                    <a href={`tel:${teacherPhone}`} aria-label={`Call ${teacherName}`} className="w-10 h-10 rounded-full bg-primary flex items-center justify-center shadow-sm active:scale-90 transition-transform"><Phone size={17} className="text-white" /></a>
                  </div>
                )}
              </div>
              {classTeacher?.phone && <p className="text-[11px] text-muted-foreground mt-2.5 pt-2.5 border-t border-border/60">Phone <span className="font-semibold text-foreground">{classTeacher.phone}</span></p>}
            </div>
          )}
          <div className="bg-card rounded-2xl p-4 border border-border shadow-sm">
            <p className="font-semibold text-foreground text-sm mb-3">Guardian Information</p>
            {[["Guardian", s.guardian], ["Phone", s.phone], ["Relation", "Father"], ["Monthly Fee", s.fee], ["Address", "Near Gujarati Chowk, Anand, Gujarat"]].map(([k, v]) => (
              <div key={k} className="flex justify-between py-2 border-b border-border/50 last:border-0">
                <span className="text-xs text-muted-foreground">{k}</span>
                <span className="text-xs font-semibold text-foreground text-right max-w-[55%]">{v}</span>
              </div>
            ))}
          </div>
          {!readOnly && (
            <div className="flex gap-2">
              <a href={`tel:${phoneDigits}`} className="flex-1 bg-secondary text-primary rounded-2xl py-3 text-sm font-semibold flex items-center justify-center gap-2"><Phone size={15} />Call Guardian</a>
              <a href={`sms:${phoneDigits}`} className="flex-1 border border-border bg-card rounded-2xl py-3 text-sm font-semibold flex items-center justify-center gap-2 text-foreground"><MessageCircle size={15} />Message</a>
            </div>
          )}
        </>}
        {tab === "attendance" && <>
          <div className="bg-card rounded-2xl p-4 border border-border shadow-sm">
            <p className="font-semibold text-foreground text-sm mb-3">Monthly Trend</p>
            <ResponsiveContainer width="100%" height={100}>
              <LineChart data={monthlyTrend}>
                <XAxis dataKey="month" tick={{ fontSize: 10, fill: "#5E7268" }} axisLine={false} tickLine={false} />
                <YAxis domain={[75, 100]} hide />
                <Tooltip contentStyle={{ borderRadius: 10, fontSize: 11 }} />
                <Line type="monotone" dataKey="rate" stroke="#0D6B4E" strokeWidth={2.5} dot={{ fill: "#0D6B4E", r: 3 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-2">
            {recentDays(records, s.id, 9).filter(d => !d.holiday && d.mark).map(d => `${fmtShortDate(d.date)} ${weekdayShort(d.date)} – ${d.mark!.status} – ${d.mark!.status === "Absent" ? `(${d.mark!.reason ?? "-"})` : d.mark!.time ?? ""}`).map((d, i) => (
              <div key={i} className="bg-card rounded-xl px-4 py-3 flex items-center gap-3 border border-border">
                <div className={`w-2.5 h-2.5 rounded-full flex-shrink-0 ${d.includes("Absent") ? "bg-red-500" : d.includes("Late") ? "bg-amber-500" : "bg-emerald-500"}`} />
                <span className="text-sm text-foreground flex-1">{d.split("–")[0].trim()}</span>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${d.includes("Absent") ? "bg-red-50 text-red-600" : d.includes("Late") ? "bg-amber-50 text-amber-700" : "bg-emerald-50 text-emerald-700"}`}>
                  {d.includes("Absent") ? "Absent" : d.includes("Late") ? "Late" : "Present"}
                </span>
              </div>
            ))}
          </div>
        </>}
        {tab === "fee" && <>
          <div className="grid grid-cols-3 gap-2">
            {[["Monthly", `₹${monthlyFee.toLocaleString("en-IN")}`, "text-primary"], ["Paid", `₹${paidTotal.toLocaleString("en-IN")}`, "text-emerald-600"], ["Due", `₹${dueTotal.toLocaleString("en-IN")}`, dueTotal > 0 ? "text-rose-600" : "text-emerald-600"]].map(([k, v, color]) => (
              <div key={k} className="bg-card rounded-2xl p-3 text-center border border-border shadow-sm">
                <p className={`text-lg font-bold ${color}`}>{v}</p>
                <p className="text-[10px] text-muted-foreground font-semibold">{k}</p>
              </div>
            ))}
          </div>
          <div className="bg-card rounded-2xl p-4 border border-border shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <p className="font-semibold text-foreground text-sm">Current Month</p>
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${feeHistory[0].status === "Paid" ? "bg-emerald-50 text-emerald-700" : feeHistory[0].status === "Overdue" ? "bg-red-50 text-red-600" : "bg-amber-50 text-amber-700"}`}>{feeHistory[0].status}</span>
            </div>
            {[["Month", feeHistory[0].month], ["Amount", `₹${monthlyFee.toLocaleString("en-IN")}`], ["Due Date", "10 Aug 2026"], ["Paid On", feeHistory[0].paidDate], ["Receipt No.", feeHistory[0].receiptNo]].map(([k, v]) => (
              <div key={k} className="flex justify-between py-2 border-b border-border/50 last:border-0">
                <span className="text-xs text-muted-foreground">{k}</span>
                <span className="text-xs font-semibold text-foreground">{v}</span>
              </div>
            ))}
          </div>
          {feeHistory[0].status !== "Paid" && (
            <button onClick={() => onNav(readOnly ? "parent_fees" : "collect_fee")} className="w-full bg-primary text-white rounded-2xl py-3.5 text-sm font-semibold flex items-center justify-center gap-2 active:scale-[0.98]">
              <Wallet size={16} /> {readOnly ? "Pay Fee" : "Collect Fee"}
            </button>
          )}
          <p className="font-semibold text-foreground text-sm pt-1">Payment History</p>
          <div className="space-y-2">
            {feeHistory.slice(1).map(f => (
              <div key={f.month} className="bg-card rounded-xl px-4 py-3 flex items-center gap-3 border border-border">
                <div className="w-2.5 h-2.5 rounded-full flex-shrink-0 bg-emerald-500" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-foreground">{f.month}</p>
                  <p className="text-[10px] text-muted-foreground">{f.receiptNo} · {f.paidDate}</p>
                </div>
                <span className="text-xs font-semibold text-foreground">₹{monthlyFee.toLocaleString("en-IN")}</span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700">{f.status}</span>
              </div>
            ))}
          </div>
        </>}
        {tab === "results" && <>
          <div className="bg-card rounded-2xl p-4 border border-border shadow-sm">
            <p className="font-semibold text-foreground text-sm mb-3">Performance Radar</p>
            <ResponsiveContainer width="100%" height={160}>
              <RadarChart data={radarData}>
                <PolarGrid stroke="rgba(0,0,0,0.06)" />
                <PolarAngleAxis dataKey="subject" tick={{ fontSize: 10, fill: "#5E7268" }} />
                <Radar dataKey="A" stroke="#0D6B4E" fill="#0D6B4E" fillOpacity={0.15} strokeWidth={2} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
          {examResults.map(r => {
            const p = Math.round((r.marks / r.total) * 100);
            return (
              <div key={r.subject} className="bg-card rounded-2xl p-4 border border-border shadow-sm">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-semibold text-foreground">{r.subject}</span>
                  <span className="text-sm font-bold text-primary">{r.marks}<span className="text-xs text-muted-foreground font-normal">/{r.total}</span></span>
                </div>
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <motion.div initial={{ width: 0 }} animate={{ width: `${p}%` }} transition={{ duration: 0.8, delay: 0.1 }} className="h-full bg-primary rounded-full" />
                </div>
                <div className="flex justify-between mt-1.5">
                  <p className="text-[10px] text-muted-foreground">{p >= 90 ? "Excellent" : p >= 75 ? "Good" : "Needs Improvement"}</p>
                  <p className={`text-[10px] font-bold ${p >= 90 ? "text-emerald-600" : p >= 75 ? "text-blue-600" : "text-amber-600"}`}>{p >= 90 ? "A+" : p >= 80 ? "A" : p >= 70 ? "B" : "C"}</p>
                </div>
              </div>
            );
          })}
          <button onClick={() => onNav("marksheet")} className="w-full border border-primary bg-secondary rounded-2xl py-3.5 text-sm font-semibold text-primary flex items-center justify-center gap-2">
            <FileText size={16} />View Full Marksheet
          </button>
        </>}
        {tab === "homework" && <>
          {homeworkList.map(h => (
            <div key={h.id} className="bg-card rounded-2xl p-4 border border-border shadow-sm">
              <div className="flex justify-between items-start gap-2 mb-1">
                <p className="text-sm font-semibold text-foreground flex-1">{h.title}</p>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full whitespace-nowrap ${h.status === "submitted" ? "bg-emerald-50 text-emerald-700" : h.status === "graded" ? "bg-blue-50 text-blue-700" : "bg-amber-50 text-amber-700"}`}>
                  {h.status}
                </span>
              </div>
              <p className="text-xs text-muted-foreground">Due: {h.due}</p>
            </div>
          ))}
        </>}
      </div>
    </div>
  );
}

function TeacherListScreen({ onNav, onBack, onOpenTeacher }: { onNav: (s: Screen) => void; onBack: () => void; onOpenTeacher: (id: number) => void }) {
  const [search, setSearch] = useState("");
  const [shift, setShift] = useState("All");
  const filtered = teachers.filter(t => (shift === "All" || t.shift.includes(shift)) && t.name.toLowerCase().includes(search.toLowerCase()));
  return (
    <div className="absolute inset-0 flex flex-col bg-background">
      <AppBar title="Teachers" onBack={onBack} right={
        <button onClick={() => onNav("add_teacher")} className="w-8 h-8 bg-primary rounded-full flex items-center justify-center"><Plus size={17} className="text-white" /></button>
      } />
      <div className="px-4 py-3 flex-shrink-0 space-y-3">
        <SearchBar placeholder="Search teachers..." value={search} onChange={setSearch} />
        <div className="flex gap-2">
          {["All", "Morning", "Afternoon", "Evening"].map(s => (
            <button key={s} onClick={() => setShift(s)} className={`flex-1 py-2 rounded-xl text-xs font-semibold transition-colors ${shift === s ? "bg-primary text-white" : "bg-card border border-border text-muted-foreground"}`}>{s}</button>
          ))}
        </div>
      </div>
      <div className="flex-1 overflow-y-auto px-4 pb-4 space-y-2">
        {filtered.length === 0 && <p className="text-center text-xs text-muted-foreground py-8">No teachers found</p>}
        {filtered.map((t, i) => (
          <motion.div key={t.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} onClick={() => onOpenTeacher(t.id)} className="bg-card rounded-2xl p-4 shadow-sm border border-border flex items-center gap-3 active:scale-[0.98] transition-transform">
            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 ${["bg-blue-100 text-blue-700", "bg-emerald-100 text-emerald-700", "bg-purple-100 text-purple-700", "bg-amber-100 text-amber-700", "bg-rose-100 text-rose-700"][(t.id - 1) % 5]}`}>
              <span className="font-bold text-sm">{t.initials}</span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-foreground truncate">{t.name}</p>
              <p className="text-xs text-muted-foreground">{t.subject}</p>
              <div className="flex items-center gap-2 mt-1.5">
                <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden"><div className="h-full bg-primary rounded-full" style={{ width: `${t.attendance}%` }} /></div>
                <span className="text-[11px] font-bold text-primary">{t.attendance}%</span>
              </div>
            </div>
            <ChevronRight size={15} className="text-muted-foreground" />
          </motion.div>
        ))}
      </div>
    </div>
  );
}

const teacherAttendanceLog = [
  { date: "04 Aug", day: "Tue", status: "Present", checkIn: "06:55 AM", checkOut: "01:05 PM", lateBy: 0 },
  { date: "03 Aug", day: "Mon", status: "Late", checkIn: "07:18 AM", checkOut: "01:10 PM", lateBy: 18 },
  { date: "01 Aug", day: "Sat", status: "Present", checkIn: "06:50 AM", checkOut: "01:00 PM", lateBy: 0 },
  { date: "31 Jul", day: "Fri", status: "Leave", checkIn: "-", checkOut: "-", lateBy: 0, note: "Jumu'ah – approved leave" },
  { date: "30 Jul", day: "Thu", status: "Present", checkIn: "06:58 AM", checkOut: "01:02 PM", lateBy: 0 },
  { date: "29 Jul", day: "Wed", status: "Late", checkIn: "07:09 AM", checkOut: "01:00 PM", lateBy: 9 },
  { date: "28 Jul", day: "Tue", status: "Present", checkIn: "06:52 AM", checkOut: "01:04 PM", lateBy: 0 },
  { date: "27 Jul", day: "Mon", status: "Absent", checkIn: "-", checkOut: "-", lateBy: 0, note: "No information given" },
  { date: "25 Jul", day: "Sat", status: "Present", checkIn: "06:49 AM", checkOut: "12:58 PM", lateBy: 0 },
  { date: "24 Jul", day: "Fri", status: "Present", checkIn: "06:57 AM", checkOut: "01:00 PM", lateBy: 0 },
];

type TeacherDayLog = { date: string; day: string; status: string; checkIn: string; checkOut: string; lateBy: number; note?: string; shift?: string };

// Shift class timings in minutes from midnight (see shiftTimes)
const SHIFT_WINDOW: Record<string, [number, number]> = { Morning: [7 * 60, 9 * 60], Afternoon: [14 * 60 + 30, 16 * 60 + 30], Evening: [19 * 60 + 30, 21 * 60 + 30] };
const fmtClock = (mins: number) => { const h = Math.floor(mins / 60), m = mins % 60; return `${String(((h + 11) % 12) + 1).padStart(2, "0")}:${String(m).padStart(2, "0")} ${h >= 12 ? "PM" : "AM"}`; };
const clockToMins = (s: string) => { const m = s.match(/(\d+):(\d+)\s*(AM|PM)/); if (!m) return NaN; return ((Number(m[1]) % 12) + (m[3] === "PM" ? 12 : 0)) * 60 + Number(m[2]); };

// The shifts a teacher teaches, e.g. "Morning & Afternoon" → ["Morning", "Afternoon"]
const teacherShifts = (t: { shift: string }) => {
  const list = t.shift.split("&").map(s => s.trim()).filter(s => SHIFT_WINDOW[s]);
  return list.length ? list : ["Morning"];
};

// Sample day-by-day record per teacher and shift. Absent / Leave apply to the whole day;
// arrival and leaving times follow that shift's class timing.
function teacherShiftLog(teacherId: number, shift: string, shiftIndex = 0): TeacherDayLog[] {
  const [start, end] = SHIFT_WINDOW[shift] ?? SHIFT_WINDOW.Morning;
  return teacherAttendanceLog.map((d, i): TeacherDayLog => {
    let status = d.status, lateBy = d.lateBy, note = d.note;
    if (teacherId !== 1) {
      // Vary the sample per teacher
      if ((i + teacherId) % 6 === 0) { status = "Late"; lateBy = 12; note = undefined; }
      else if (status !== "Present") { status = "Present"; lateBy = 0; note = undefined; }
    }
    if (shiftIndex > 0 && status === "Late") { status = "Present"; lateBy = 0; }
    if (shiftIndex > 0 && status === "Present" && (i + teacherId) % 7 === 3) { status = "Late"; lateBy = 6 + (i % 3) * 4; }
    if (status === "Absent" || status === "Leave") return { date: d.date, day: d.day, status, checkIn: "-", checkOut: "-", lateBy: 0, note, shift };
    const checkIn = status === "Late" ? start + lateBy : start - (3 + ((i * 3 + teacherId + shiftIndex) % 8));
    const checkOut = end + ((i + teacherId) % 4) * 2;
    return { date: d.date, day: d.day, status, checkIn: fmtClock(checkIn), checkOut: fmtClock(checkOut), lateBy: status === "Late" ? lateBy : 0, shift };
  });
}

// First-shift record (used by the overview lists)
function teacherLogFor(teacherId: number): TeacherDayLog[] {
  const t = teachers.find(x => x.id === teacherId);
  return teacherShiftLog(teacherId, t ? teacherShifts(t)[0] : "Morning", 0);
}

function shiftLogSummary(log: TeacherDayLog[]) {
  const n = (s: string) => log.filter(d => d.status === s).length;
  const present = n("Present"), late = n("Late"), absent = n("Absent"), leave = n("Leave");
  const working = log.length - leave;
  const ins = log.map(d => clockToMins(d.checkIn)).filter(x => !isNaN(x));
  const outs = log.map(d => clockToMins(d.checkOut)).filter(x => !isNaN(x));
  return {
    present, late, absent, leave,
    rate: working ? Math.round(((present + late) / working) * 100) : 0,
    avgIn: ins.length ? fmtClock(Math.round(ins.reduce((a, b) => a + b, 0) / ins.length)) : "-",
    avgOut: outs.length ? fmtClock(Math.round(outs.reduce((a, b) => a + b, 0) / outs.length)) : "-",
    lateMinutes: log.reduce((s, d) => s + d.lateBy, 0),
  };
}

function TeacherAttendanceRecordScreen({ onBack, teacherId = 1 }: { onBack: () => void; teacherId?: number }) {
  const t = teachers.find(x => x.id === teacherId) ?? teachers[0];
  const shifts = teacherShifts(t);
  const [shift, setShift] = useState(shifts[0]);
  const log = teacherShiftLog(t.id, shift, shifts.indexOf(shift));
  const [filter, setFilter] = useState("All");
  const count = (s: string) => log.filter(d => d.status === s).length;
  const lateMinutes = log.reduce((sum, d) => sum + d.lateBy, 0);
  const summary = shiftLogSummary(log);
  const rows = filter === "All" ? log : log.filter(d => d.status === filter);
  const badge = (s: string) => s === "Present" ? "bg-emerald-50 text-emerald-700" : s === "Late" ? "bg-amber-50 text-amber-700" : s === "Absent" ? "bg-red-50 text-red-600" : "bg-blue-50 text-blue-700";
  const dot = (s: string) => s === "Present" ? "bg-emerald-500" : s === "Late" ? "bg-amber-500" : s === "Absent" ? "bg-red-500" : "bg-blue-500";
  return (
    <div className="absolute inset-0 flex flex-col bg-background">
      <AppBar title="Teacher Attendance" onBack={onBack} />
      <div className="flex-1 overflow-y-auto px-4 pt-4 pb-6 space-y-4">
        <div className="bg-card rounded-2xl p-4 border border-border shadow-sm flex items-center gap-4">
          <div className="w-16 h-16 rounded-full border-4 border-primary/20 flex items-center justify-center flex-shrink-0">
            <span className="text-lg font-bold text-primary">{summary.rate}%</span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-semibold text-foreground truncate">{t.name}</p>
            <p className="text-xs text-muted-foreground">{shift} shift · {shiftTimes[shift]}</p>
            <p className="text-[11px] text-muted-foreground mt-0.5">Avg arrival <span className="font-semibold text-foreground">{summary.avgIn}</span> · Avg leaving <span className="font-semibold text-foreground">{summary.avgOut}</span></p>
            <p className="text-[11px] text-amber-700 font-semibold mt-0.5">{lateMinutes ? `Late by ${lateMinutes} min in total` : "Never late in this period"}</p>
          </div>
        </div>
        {shifts.length > 1 && (
          <div className="flex gap-2">
            {shifts.map(s => (
              <button key={s} onClick={() => setShift(s)} className={`flex-1 py-2 rounded-xl text-xs font-semibold transition-colors ${shift === s ? "bg-primary text-white" : "bg-card border border-border text-muted-foreground"}`}>{s}</button>
            ))}
          </div>
        )}
        <div className="grid grid-cols-4 gap-2">
          {[["Present", "text-emerald-600"], ["Late", "text-amber-600"], ["Absent", "text-red-600"], ["Leave", "text-blue-600"]].map(([k, color]) => (
            <div key={k} className="bg-card rounded-2xl p-3 text-center border border-border shadow-sm">
              <p className={`text-xl font-bold ${color}`}>{count(k)}</p>
              <p className="text-[10px] text-muted-foreground">{k}</p>
            </div>
          ))}
        </div>
        <div className="flex gap-2 overflow-x-auto pb-1">
          {["All", "Present", "Late", "Absent", "Leave"].map(s => <Chip key={s} label={s} active={filter === s} onClick={() => setFilter(s)} />)}
        </div>
        <div className="space-y-2">
          {rows.length === 0 && <p className="text-center text-xs text-muted-foreground py-6">No {filter.toLowerCase()} days</p>}
          {rows.map(d => (
            <div key={`${shift}-${d.date}`} className="bg-card rounded-xl px-4 py-3 border border-border">
              <div className="flex items-center gap-3">
                <div className={`w-2.5 h-2.5 rounded-full flex-shrink-0 ${dot(d.status)}`} />
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-foreground">{d.date} <span className="text-xs text-muted-foreground">· {d.day}</span></p>
                  <p className="text-[10px] text-muted-foreground">
                    {d.checkIn === "-" ? d.note : `In ${d.checkIn} · Out ${d.checkOut}`}
                  </p>
                </div>
                {d.lateBy > 0 && <span className="text-[10px] font-semibold text-amber-700">+{d.lateBy} min</span>}
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${badge(d.status)}`}>{d.status}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── ATTENDANCE RECORDS ──────────────────────────────────────────────────────
// One day-by-day record shared by every screen: teachers write it (Mark Attendance),
// admin / parent / profile screens read it. Sundays are the weekly holiday.

const APP_TODAY = "2026-08-04";
const RECORD_FROM = "2026-07-06";
type AttendanceStatus = "Present" | "Late" | "Absent";
type AttendanceMark = { status: AttendanceStatus; time?: string; reason?: string };
type AttendanceRecords = Record<string, Record<number, AttendanceMark>>; // ISO date → studentId → mark

const isoDate = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const isHoliday = (iso: string) => new Date(iso + "T00:00:00").getDay() === 0;
const fmtShortDate = (iso: string) => new Date(iso + "T00:00:00").toLocaleDateString("en-GB", { day: "2-digit", month: "short" });
const fmtLongDate = (iso: string) => new Date(iso + "T00:00:00").toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
const weekdayShort = (iso: string) => new Date(iso + "T00:00:00").toLocaleDateString("en-GB", { weekday: "short" });

function schoolDaysBetween(from: string, to: string): string[] {
  const out: string[] = [];
  const d = new Date(from + "T00:00:00");
  const end = new Date(to + "T00:00:00");
  while (d <= end) {
    const iso = isoDate(d);
    if (!isHoliday(iso)) out.push(iso);
    d.setDate(d.getDate() + 1);
  }
  return out;
}

const checkInTime = (shift: string, id: number, lateBy = 0) => {
  const [h, m] = shift === "Morning" ? [6, 50] : shift === "Afternoon" ? [14, 25] : [19, 25];
  const mins = h * 60 + m + (id % 9) + lateBy;
  const hh = Math.floor(mins / 60), mm = mins % 60;
  return `${String(((hh + 11) % 12) + 1).padStart(2, "0")}:${String(mm).padStart(2, "0")} ${hh >= 12 ? "PM" : "AM"}`;
};

// Sample marks for today and a few known late arrivals; everything else is generated below
const todaySample: Record<number, AttendanceMark> = {
  4: { status: "Absent", reason: "No information from guardian" },
  7: { status: "Absent", reason: "Sick leave (informed)" },
};
const studentLateLog = [
  { date: "2026-07-29", studentId: 1, lateBy: 12 },
  { date: "2026-08-03", studentId: 18, lateBy: 9 },
  { date: "2026-07-27", studentId: 4, lateBy: 15 },
];

function buildAttendanceSeed(): AttendanceRecords {
  const days = schoolDaysBetween(RECORD_FROM, APP_TODAY);
  const recs: AttendanceRecords = Object.fromEntries(days.map(d => [d, {}]));
  students.forEach(st => {
    const fixed: Record<string, AttendanceMark> = {};
    studentAbsenceLog.filter(a => a.studentId === st.id).forEach(a => { fixed[a.date] = { status: "Absent", reason: a.reason }; });
    studentLateLog.filter(l => l.studentId === st.id).forEach(l => { fixed[l.date] = { status: "Late", time: checkInTime(st.shift, st.id, l.lateBy) }; });
    if (todaySample[st.id]) fixed[APP_TODAY] = todaySample[st.id];
    // Extra absences so each student's month matches their usual attendance level
    let extra = Math.round(((100 - st.attendance) / 100) * days.length) - Object.values(fixed).filter(m => m.status === "Absent").length;
    for (let i = 0; extra > 0 && i < days.length * 2; i++) {
      const d = days[(i * 7 + st.id * 3) % days.length];
      if (d === APP_TODAY || fixed[d]) continue;
      fixed[d] = { status: "Absent", reason: "No information from guardian" };
      extra--;
    }
    days.forEach(d => { recs[d][st.id] = fixed[d] ?? { status: "Present", time: checkInTime(st.shift, st.id) }; });
  });
  return recs;
}

// % of marked school days attended (Late counts as attended)
function attendanceRate(records: AttendanceRecords, studentId: number, from = RECORD_FROM, to = APP_TODAY) {
  let marked = 0, attended = 0;
  Object.keys(records).forEach(d => {
    if (d < from || d > to) return;
    const m = records[d][studentId];
    if (!m) return;
    marked++;
    if (m.status !== "Absent") attended++;
  });
  return marked ? Math.round((attended / marked) * 100) : 0;
}

// Most recent days (newest first), Sundays included as holidays
function recentDays(records: AttendanceRecords, studentId: number, count: number) {
  const out: { date: string; mark: AttendanceMark | null; holiday: boolean }[] = [];
  const d = new Date(APP_TODAY + "T00:00:00");
  while (out.length < count) {
    const iso = isoDate(d);
    out.push({ date: iso, mark: records[iso]?.[studentId] ?? null, holiday: isHoliday(iso) });
    d.setDate(d.getDate() - 1);
  }
  return out;
}

const AttendanceContext = createContext<{ records: AttendanceRecords; saveDay: (date: string, marks: Record<number, AttendanceMark>) => void }>({ records: {}, saveDay: () => {} });
const useAttendance = () => useContext(AttendanceContext);

const statusBadge = (s: string) => s === "Present" ? "bg-emerald-50 text-emerald-700" : s === "Late" ? "bg-amber-50 text-amber-700" : s === "Absent" ? "bg-red-50 text-red-600" : "bg-blue-50 text-blue-700";

function DateField({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <div className="flex-1 bg-card border border-border rounded-2xl px-3 py-2 flex items-center gap-2">
      <Calendar size={15} className="text-muted-foreground flex-shrink-0" />
      <input type="date" value={value} min={RECORD_FROM} max={APP_TODAY} onChange={e => e.target.value && onChange(e.target.value)} className="flex-1 bg-transparent text-sm font-medium text-foreground outline-none min-w-0" />
    </div>
  );
}

function TodayAttendanceListScreen({ initialTab, initialShift = "All", initialClass = "All", initialDate = APP_TODAY, onBack }: { initialTab: AttendanceStatus; initialShift?: string; initialClass?: string; initialDate?: string; onBack: () => void }) {
  const { records } = useAttendance();
  const [date, setDate] = useState(initialDate);
  const [tab, setTab] = useState<AttendanceStatus>(initialTab);
  const [search, setSearch] = useState("");
  const [shift, setShift] = useState(initialShift);
  const [cls, setCls] = useState(initialClass);
  const day = records[date] ?? {};
  const scoped = students.filter(s => (shift === "All" || s.shift === shift) && (cls === "All" || s.class === cls));
  const rows = scoped.filter(s => day[s.id]?.status === tab).filter(s => s.name.toLowerCase().includes(search.toLowerCase()) || s.roll.toLowerCase().includes(search.toLowerCase()));
  const countOf = (st: AttendanceStatus) => scoped.filter(s => day[s.id]?.status === st).length;
  const clsOptions = ["All", ...classesData.filter(c => shift === "All" || c.shift === shift).map(c => c.name)];
  const tabColor = (t: AttendanceStatus) => t === "Present" ? "bg-emerald-600 text-white" : t === "Late" ? "bg-amber-500 text-white" : "bg-red-500 text-white";
  return (
    <div className="absolute inset-0 flex flex-col bg-background">
      <AppBar title="Daily Attendance" onBack={onBack} />
      <div className="px-4 py-3 flex-shrink-0 space-y-3">
        <div className="flex gap-2">
          <DateField value={date} onChange={setDate} />
          {date !== APP_TODAY && <button onClick={() => setDate(APP_TODAY)} className="px-3 rounded-xl text-xs font-semibold bg-card border border-border text-muted-foreground">Today</button>}
        </div>
        <div className="flex gap-2">
          {(["Present", "Late", "Absent"] as const).map(t => (
            <button key={t} onClick={() => setTab(t)} className={`flex-1 py-2.5 rounded-xl text-xs font-semibold transition-colors ${tab === t ? tabColor(t) : "bg-card border border-border text-muted-foreground"}`}>
              {t} ({countOf(t)})
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          {["All", "Morning", "Afternoon", "Evening"].map(s => (
            <button key={s} onClick={() => { setShift(s); if (s !== "All" && cls !== "All" && classesData.find(c => c.name === cls)?.shift !== s) setCls("All"); }} className={`flex-1 py-2 rounded-xl text-xs font-semibold transition-colors ${shift === s ? "bg-primary text-white" : "bg-card border border-border text-muted-foreground"}`}>{s}</button>
          ))}
        </div>
        <div className="flex gap-2 overflow-x-auto pb-1">
          {clsOptions.map(c => <Chip key={c} label={c} active={cls === c} onClick={() => setCls(c)} />)}
        </div>
        <SearchBar placeholder="Search by name or roll no..." value={search} onChange={setSearch} />
      </div>
      <div className="flex-1 overflow-y-auto px-4 pb-4 space-y-2">
        <p className="text-xs text-muted-foreground font-medium">{fmtLongDate(date)}{shift !== "All" ? ` · ${shift}` : ""}{cls !== "All" ? ` · ${cls}` : ""} · {rows.length} {rows.length === 1 ? "student" : "students"}</p>
        {isHoliday(date) && <EmptyState icon={Calendar} title="Holiday" desc="Sunday is the weekly holiday – no attendance is taken." />}
        {!isHoliday(date) && rows.length === 0 && <p className="text-center text-xs text-muted-foreground py-8">No students found</p>}
        {rows.map(s => {
          const rec = day[s.id];
          return (
            <div key={s.id} className="bg-card rounded-2xl p-3.5 shadow-sm border border-border flex items-center gap-3">
              <Avatar initials={s.photo} />
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-foreground text-sm truncate">{s.name}</p>
                <p className="text-[11px] text-muted-foreground">{s.roll} · {s.class} · {s.shift}</p>
                <p className={`text-[10px] font-semibold mt-0.5 ${rec.status === "Present" ? "text-emerald-600" : rec.status === "Late" ? "text-amber-700" : "text-red-600"}`}>
                  {rec.status === "Absent" ? (rec.reason ?? "Absent") : `Checked in ${rec.time ?? "-"}`}
                </p>
              </div>
              {rec.status === "Absent" ? (
                <a href={`tel:${s.phone.replace(/\s/g, "")}`} className="w-9 h-9 bg-secondary rounded-full flex items-center justify-center flex-shrink-0"><Phone size={15} className="text-primary" /></a>
              ) : (
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${statusBadge(rec.status)}`}>{rec.status}</span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─── SHARED HELPERS ──────────────────────────────────────────────────────────

function Sheet({ title, onClose, children }: { title: string; onClose: () => void; children: React.ReactNode }) {
  return (
    <div className="absolute inset-0 z-50 bg-black/50 flex flex-col justify-end" onClick={onClose}>
      <div className="bg-background rounded-t-[28px] p-5 border-t border-border shadow-2xl max-h-[88%] flex flex-col" onClick={e => e.stopPropagation()}>
        <div className="w-10 h-1 bg-muted-foreground/30 rounded-full mx-auto mb-3" />
        <div className="flex items-center justify-between pb-3 border-b border-border">
          <h3 className="font-bold text-sm text-foreground">{title}</h3>
          <button onClick={onClose} className="p-1.5 rounded-full bg-muted"><X size={16} /></button>
        </div>
        <div className="flex-1 overflow-y-auto pt-4 space-y-3 text-sm">{children}</div>
      </div>
    </div>
  );
}

// useState that is also saved in this browser, so demo data survives a reload
const STORAGE_PREFIX = "markaz_demo_";
function usePersistentState<T>(key: string, initial: T | (() => T)) {
  const [value, setValue] = useState<T>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_PREFIX + key);
      if (saved) return JSON.parse(saved) as T;
    } catch (e) {}
    return typeof initial === "function" ? (initial as () => T)() : initial;
  });
  useEffect(() => {
    try { localStorage.setItem(STORAGE_PREFIX + key, JSON.stringify(value)); } catch (e) {}
  }, [key, value]);
  return [value, setValue] as const;
}

function resetDemoData() {
  try {
    Object.keys(localStorage).filter(k => k.startsWith(STORAGE_PREFIX)).forEach(k => localStorage.removeItem(k));
  } catch (e) {}
  window.location.reload();
}

function useToast() {
  const [msg, setMsg] = useState<string | null>(null);
  const show = (m: string) => { setMsg(m); setTimeout(() => setMsg(null), 2200); };
  const el = msg ? (
    <div className="absolute bottom-6 left-4 right-4 z-[60] bg-foreground text-background text-xs font-semibold rounded-xl px-4 py-3 text-center shadow-lg">{msg}</div>
  ) : null;
  return [el, show] as const;
}

function downloadFile(name: string, content: string, type = "text/csv") {
  const url = URL.createObjectURL(new Blob([content], { type }));
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

// ─── Excel (.xlsx) export ─────────────────────────────────────────────────────
// Minimal dependency-free .xlsx writer: each sheet is a grid of strings/numbers,
// row 1 is a bold, frozen header. Files are packed into an uncompressed ZIP.
type XlsxCell = string | number;
type XlsxSheet = { name: string; rows: XlsxCell[][] };

const CRC_TABLE = (() => {
  const t = new Uint32Array(256);
  for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; }
  return t;
})();
const crc32 = (data: Uint8Array) => { let c = 0xffffffff; for (let i = 0; i < data.length; i++) c = CRC_TABLE[(c ^ data[i]) & 0xff] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; };

function zipStore(files: { name: string; data: string }[]): Blob {
  const enc = new TextEncoder();
  const parts: Uint8Array[] = [];
  const central: Uint8Array[] = [];
  let offset = 0;
  const now = new Date();
  const dosTime = (now.getHours() << 11) | (now.getMinutes() << 5) | Math.floor(now.getSeconds() / 2);
  const dosDate = ((now.getFullYear() - 1980) << 9) | ((now.getMonth() + 1) << 5) | now.getDate();
  files.forEach(f => {
    const name = enc.encode(f.name), data = enc.encode(f.data), crc = crc32(data);
    const local = new DataView(new ArrayBuffer(30));
    [[0, 0x04034b50, 4], [4, 20, 2], [6, 0x0800, 2], [8, 0, 2], [10, dosTime, 2], [12, dosDate, 2], [14, crc, 4], [18, data.length, 4], [22, data.length, 4], [26, name.length, 2], [28, 0, 2]]
      .forEach(([o, v, s]) => s === 4 ? local.setUint32(o, v, true) : local.setUint16(o, v, true));
    parts.push(new Uint8Array(local.buffer), name, data);
    const cd = new DataView(new ArrayBuffer(46));
    [[0, 0x02014b50, 4], [4, 20, 2], [6, 20, 2], [8, 0x0800, 2], [10, 0, 2], [12, dosTime, 2], [14, dosDate, 2], [16, crc, 4], [20, data.length, 4], [24, data.length, 4], [28, name.length, 2], [30, 0, 2], [32, 0, 2], [34, 0, 2], [36, 0, 2], [38, 0, 4], [42, offset, 4]]
      .forEach(([o, v, s]) => s === 4 ? cd.setUint32(o, v, true) : cd.setUint16(o, v, true));
    central.push(new Uint8Array(cd.buffer), name);
    offset += 30 + name.length + data.length;
  });
  const cdSize = central.reduce((n, p) => n + p.length, 0);
  const end = new DataView(new ArrayBuffer(22));
  [[0, 0x06054b50, 4], [4, 0, 2], [6, 0, 2], [8, files.length, 2], [10, files.length, 2], [12, cdSize, 4], [16, offset, 4], [20, 0, 2]]
    .forEach(([o, v, s]) => s === 4 ? end.setUint32(o, v, true) : end.setUint16(o, v, true));
  return new Blob([...parts, ...central, new Uint8Array(end.buffer)], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" });
}

const xmlEsc = (s: string) => s.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const colName = (i: number) => { let s = ""; for (i++; i > 0; i = Math.floor((i - 1) / 26)) s = String.fromCharCode(65 + ((i - 1) % 26)) + s; return s; };

function sheetXml(rows: XlsxCell[][]): string {
  const widths: number[] = [];
  rows.forEach(r => r.forEach((c, j) => { widths[j] = Math.max(widths[j] ?? 0, String(c).length); }));
  const cols = widths.map((w, j) => `<col min="${j + 1}" max="${j + 1}" width="${Math.min(Math.max(w + 2, 5), 42)}" customWidth="1"/>`).join("");
  const body = rows.map((r, i) => `<row r="${i + 1}">${r.map((c, j) => {
    const ref = `${colName(j)}${i + 1}`, style = i === 0 ? ` s="1"` : "";
    return typeof c === "number" && isFinite(c) ? `<c r="${ref}"${style}><v>${c}</v></c>` : `<c r="${ref}"${style} t="inlineStr"><is><t xml:space="preserve">${xmlEsc(String(c))}</t></is></c>`;
  }).join("")}</row>`).join("");
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews>${cols ? `<cols>${cols}</cols>` : ""}<sheetData>${body}</sheetData></worksheet>`;
}

function buildXlsx(sheets: XlsxSheet[]): Blob {
  const used = new Set<string>();
  const names = sheets.map(s => {
    const base = (s.name.replace(/[\[\]:*?/\\]/g, "-").trim() || "Sheet").slice(0, 31);
    let n = base, k = 2;
    while (used.has(n.toLowerCase())) n = `${base.slice(0, 28)} (${k++})`;
    used.add(n.toLowerCase());
    return n;
  });
  const ns = `xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"`;
  const files = [
    { name: "[Content_Types].xml", data: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>${sheets.map((_, i) => `<Override PartName="/xl/worksheets/sheet${i + 1}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>`).join("")}</Types>` },
    { name: "_rels/.rels", data: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>` },
    { name: "xl/workbook.xml", data: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook ${ns} xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets>${names.map((n, i) => `<sheet name="${xmlEsc(n)}" sheetId="${i + 1}" r:id="rId${i + 1}"/>`).join("")}</sheets></workbook>` },
    { name: "xl/_rels/workbook.xml.rels", data: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${sheets.map((_, i) => `<Relationship Id="rId${i + 1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet${i + 1}.xml"/>`).join("")}<Relationship Id="rId${sheets.length + 1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>` },
    { name: "xl/styles.xml", data: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><styleSheet ${ns}><fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><color rgb="FFFFFFFF"/><name val="Calibri"/></font></fonts><fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FF0D6B4E"/><bgColor indexed="64"/></patternFill></fill></fills><borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="2"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/><xf numFmtId="0" fontId="1" fillId="2" borderId="0" xfId="0" applyFont="1" applyFill="1"/></cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>` },
    ...sheets.map((s, i) => ({ name: `xl/worksheets/sheet${i + 1}.xml`, data: sheetXml(s.rows) })),
  ];
  return zipStore(files);
}

function downloadXlsx(fileName: string, sheets: XlsxSheet[]) {
  const url = URL.createObjectURL(buildXlsx(sheets));
  const a = document.createElement("a");
  a.href = url;
  a.download = fileName.endsWith(".xlsx") ? fileName : `${fileName}.xlsx`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
const safeFileName = (s: string) => s.replace(/[–—]/g, "-").replace(/[^\w\-]+/g, "_").replace(/_+/g, "_").replace(/^_|_$/g, "");

const inputCls = "w-full bg-card border border-border rounded-xl px-3 py-2.5 text-sm font-medium text-foreground outline-none focus:border-primary";
const sameTeacher = (a: string, b: string) => a.split(" ").slice(0, 2).join(" ") === b.split(" ").slice(0, 2).join(" ");
const teacherJoinDates: Record<number, string> = { 1: "01 Jan 2018", 2: "15 Jun 2014", 3: "10 Apr 2020", 4: "01 Aug 2022", 5: "20 Mar 2017" };

// ─── TEACHERS (ADMIN) ────────────────────────────────────────────────────────

function AddTeacherScreen({ onBack }: { onBack: () => void }) {
  const [form, setForm] = useState({ name: "", phone: "", subject: "", join: "" });
  const [shifts, setShifts] = useState<string[]>(["Morning"]);
  const [classes, setClasses] = useState<string[]>([]);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);
  const toggle = (list: string[], v: string) => list.includes(v) ? list.filter(x => x !== v) : [...list, v];

  const submit = () => {
    if (!form.name.trim() || form.phone.replace(/\D/g, "").length < 10 || !form.subject.trim()) return setError("Please enter name, a 10-digit phone number and subject.");
    if (shifts.length === 0 || classes.length === 0) return setError("Please choose at least one shift and one class.");
    setError("");
    setDone(true);
  };

  if (done) return (
    <div className="absolute inset-0 flex flex-col items-center justify-center bg-background px-6 text-center gap-5">
      <div className="w-24 h-24 bg-primary rounded-full flex items-center justify-center shadow-2xl shadow-primary/30"><CheckCircle size={52} className="text-white" /></div>
      <div>
        <h2 className="text-2xl font-bold text-foreground mb-2">Teacher Added!</h2>
        <p className="text-muted-foreground text-sm">{form.name} has been added for {classes.join(", ")} ({shifts.join(" & ")}). Login details sent by SMS.</p>
      </div>
      <PrimaryBtn label="Done" onClick={onBack} />
    </div>
  );

  return (
    <div className="absolute inset-0 flex flex-col bg-background">
      <AppBar title="Add New Teacher" onBack={onBack} />
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        <FormGroup label="Full Name"><input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="e.g. Qari Saeed Ahmed" className={inputCls} /></FormGroup>
        <FormGroup label="Phone Number"><input type="tel" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} placeholder="+91 98100 00000" className={inputCls} /></FormGroup>
        <FormGroup label="Subject"><input value={form.subject} onChange={e => setForm({ ...form, subject: e.target.value })} placeholder="e.g. Tajweed" className={inputCls} /></FormGroup>
        <FormGroup label="Shift">
          <div className="flex gap-2">
            {["Morning", "Afternoon", "Evening"].map(s => (
              <button key={s} onClick={() => setShifts(toggle(shifts, s))} className={`flex-1 py-2.5 rounded-xl text-xs font-semibold border ${shifts.includes(s) ? "bg-primary text-white border-primary" : "bg-card border-border text-muted-foreground"}`}>{s}</button>
            ))}
          </div>
        </FormGroup>
        <FormGroup label="Classes">
          <div className="grid grid-cols-2 gap-2">
            {classesData.filter(c => shifts.includes(c.shift)).map(c => (
              <button key={c.id} onClick={() => setClasses(toggle(classes, c.name))} className={`py-2.5 rounded-xl text-xs font-semibold border ${classes.includes(c.name) ? "bg-primary text-white border-primary" : "bg-card border-border text-muted-foreground"}`}>{c.name}</button>
            ))}
          </div>
        </FormGroup>
        <FormGroup label="Joining Date"><input type="date" value={form.join} onChange={e => setForm({ ...form, join: e.target.value })} className={inputCls} /></FormGroup>
        {error && <p className="text-xs text-red-600 font-semibold">{error}</p>}
        <PrimaryBtn label="Add Teacher" onClick={submit} icon={Plus} />
      </div>
    </div>
  );
}

function TeacherProfileScreen({ teacherId, onBack, onAttendance }: { teacherId: number; onBack: () => void; onAttendance: () => void }) {
  const t = teachers.find(x => x.id === teacherId) ?? teachers[0];
  const myClasses = classesData.filter(c => sameTeacher(c.teacher, t.name));
  const studentCount = myClasses.reduce((sum, c) => sum + c.students, 0);
  const phone = t.phone.replace(/\s/g, "");
  const shifts = teacherShifts(t);
  const shiftLogs = shifts.map((s, i) => ({ shift: s, log: teacherShiftLog(t.id, s, i) }));
  const statusText = (s: string) => s === "Present" ? "text-emerald-700" : s === "Late" ? "text-amber-700" : s === "Absent" ? "text-red-600" : "text-blue-600";
  return (
    <div className="absolute inset-0 flex flex-col bg-background">
      <div className="bg-primary px-4 pt-2 pb-8">
        <div className="flex items-center justify-between mb-4">
          <button onClick={onBack} className="p-2 rounded-full bg-white/10 active:scale-90"><ChevronLeft size={20} className="text-white" /></button>
          <span className="text-white font-semibold">Teacher Profile</span>
          <div className="w-9" />
        </div>
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center border-2 border-white/30"><span className="text-2xl font-bold text-white">{t.initials}</span></div>
          <div>
            <h2 className="text-white text-xl font-bold">{t.name}</h2>
            <p className="text-white/60 text-xs">{t.subject}</p>
            <p className="text-white/40 text-xs mt-0.5">{t.experience} · {t.shift}</p>
          </div>
        </div>
      </div>
      <div className="flex-1 overflow-y-auto px-4 pt-4 pb-6 space-y-4">
        <div className="grid grid-cols-3 gap-3">
          <button onClick={onAttendance} className="bg-card rounded-2xl p-3 text-center border border-primary/40 shadow-sm active:scale-95 transition-transform">
            <p className="text-xl font-bold text-primary">{t.attendance}%</p>
            <p className="text-[10px] text-muted-foreground flex items-center justify-center gap-0.5">Attend.<ChevronRight size={10} /></p>
          </button>
          {[[`${myClasses.length}`, "Classes"], [`${studentCount}`, "Students"]].map(([v, k]) => (
            <div key={k} className="bg-card rounded-2xl p-3 text-center border border-border shadow-sm"><p className="text-xl font-bold text-primary">{v}</p><p className="text-[10px] text-muted-foreground">{k}</p></div>
          ))}
        </div>
        <div className="bg-card rounded-2xl p-4 border border-border shadow-sm space-y-3">
          {[["Phone", t.phone], ["Subject", t.subject], ["Classes", myClasses.map(c => c.name).join(", ") || t.class], ["Shift", t.shift], ["Join Date", teacherJoinDates[t.id] ?? "-"]].map(([k, v]) => (
            <div key={k} className="flex justify-between gap-3 py-2 border-b border-border/50 last:border-0">
              <span className="text-xs text-muted-foreground">{k}</span>
              <span className="text-xs font-semibold text-foreground text-right">{v}</span>
            </div>
          ))}
        </div>

        {/* Attendance & arrival timing, shift by shift */}
        <div>
          <SectionHeader title="Attendance & Timing" action="Full record" onAction={onAttendance} />
          <div className="space-y-3">
            {shiftLogs.map(({ shift, log }) => {
              const s = shiftLogSummary(log);
              const today = log[0];
              return (
                <div key={shift} className="bg-card rounded-2xl p-4 border border-border shadow-sm">
                  <div className="flex items-center justify-between">
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${shiftBadge(shift)}`}>{shift} · {shiftTimes[shift]}</span>
                    <span className={`text-sm font-bold ${s.rate >= 90 ? "text-emerald-600" : s.rate >= 75 ? "text-primary" : "text-red-600"}`}>{s.rate}%</span>
                  </div>
                  <div className="mt-3 bg-muted/60 rounded-xl px-3 py-2 flex items-center justify-between">
                    <div>
                      <p className="text-[10px] text-muted-foreground">Today · {today.date}</p>
                      <p className="text-xs font-semibold text-foreground">{today.checkIn === "-" ? (today.note ?? today.status) : `In ${today.checkIn} · Out ${today.checkOut}`}</p>
                    </div>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${statusBadge(today.status)}`}>{today.status}{today.lateBy ? ` +${today.lateBy}m` : ""}</span>
                  </div>
                  <div className="grid grid-cols-4 gap-1.5 mt-2.5 text-center">
                    {[["On time", s.present, "text-emerald-600"], ["Late", s.late, "text-amber-600"], ["Absent", s.absent, "text-red-600"], ["Leave", s.leave, "text-blue-600"]].map(([k, v, c]) => (
                      <div key={k as string}><p className={`text-base font-bold ${c}`}>{v}</p><p className="text-[9px] text-muted-foreground">{k}</p></div>
                    ))}
                  </div>
                  <div className="flex justify-between text-[11px] mt-2.5 pt-2.5 border-t border-border/60">
                    <span className="text-muted-foreground">Avg arrival <span className="font-semibold text-foreground">{s.avgIn}</span></span>
                    <span className="text-muted-foreground">Avg leaving <span className="font-semibold text-foreground">{s.avgOut}</span></span>
                  </div>
                </div>
              );
            })}
            {/* Recent arrival times, one column per shift */}
            <div className="bg-card rounded-2xl border border-border shadow-sm overflow-hidden">
              <p className="text-xs font-bold text-foreground px-3 pt-3 pb-2">Arrival times · last 7 days</p>
              <div className="grid gap-1 px-3 py-1.5 bg-muted text-[10px] font-bold text-muted-foreground" style={{ gridTemplateColumns: `78px repeat(${shifts.length}, minmax(0,1fr))` }}>
                <span>Date</span>{shifts.map(s => <span key={s}>{s}</span>)}
              </div>
              {shiftLogs[0].log.slice(0, 7).map((d, i) => (
                <div key={d.date} className="grid gap-1 px-3 py-2 border-t border-border/60 items-center" style={{ gridTemplateColumns: `78px repeat(${shifts.length}, minmax(0,1fr))` }}>
                  <span className="text-[11px] text-foreground">{d.date} <span className="text-muted-foreground">{d.day}</span></span>
                  {shiftLogs.map(({ shift, log }) => {
                    const r = log[i];
                    return (
                      <span key={shift} className={`text-[11px] font-semibold ${statusText(r.status)}`}>
                        {r.checkIn === "-" ? r.status : r.checkIn}{r.lateBy ? <span className="font-normal"> · +{r.lateBy}m</span> : ""}
                      </span>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex gap-2">
          <a href={`tel:${phone}`} className="flex-1 bg-secondary text-primary rounded-2xl py-3 text-sm font-semibold flex items-center justify-center gap-2"><Phone size={15} />Call</a>
          <a href={`sms:${phone}`} className="flex-1 border border-border bg-card rounded-2xl py-3 text-sm font-semibold flex items-center justify-center gap-2 text-foreground"><MessageCircle size={15} />Message</a>
        </div>
      </div>
    </div>
  );
}

// Today's check-in for every teacher (admin view); tap a teacher to see their full record
function TeacherAttendanceOverviewScreen({ onBack, onOpen }: { onBack: () => void; onOpen: (id: number) => void }) {
  const today = teachers.map(t => ({ t, rec: teacherLogFor(t.id)[0] }));
  const count = (s: string) => today.filter(x => x.rec.status === s).length;
  const badge = (s: string) => s === "Present" ? "bg-emerald-50 text-emerald-700" : s === "Late" ? "bg-amber-50 text-amber-700" : s === "Absent" ? "bg-red-50 text-red-600" : "bg-blue-50 text-blue-700";
  return (
    <div className="absolute inset-0 flex flex-col bg-background">
      <AppBar title="Teacher Attendance" onBack={onBack} />
      <div className="flex-1 overflow-y-auto px-4 pt-4 pb-6 space-y-4">
        <p className="text-xs text-muted-foreground font-medium">Today · 04 Aug 2026</p>
        <div className="grid grid-cols-4 gap-2">
          {[["Present", "text-emerald-600"], ["Late", "text-amber-600"], ["Absent", "text-red-600"], ["Leave", "text-blue-600"]].map(([k, c]) => (
            <div key={k} className="bg-card rounded-2xl p-3 text-center border border-border shadow-sm"><p className={`text-xl font-bold ${c}`}>{count(k)}</p><p className="text-[10px] text-muted-foreground">{k}</p></div>
          ))}
        </div>
        <div className="space-y-2">
          {today.map(({ t, rec }) => (
            <button key={t.id} onClick={() => onOpen(t.id)} className="w-full bg-card rounded-2xl px-4 py-3 border border-border shadow-sm flex items-center gap-3 text-left active:scale-[0.98] transition-transform">
              <Avatar initials={t.initials} size="sm" bg="blue" />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-foreground truncate">{t.name}</p>
                <p className="text-[10px] text-muted-foreground">{rec.checkIn === "-" ? (rec.note ?? "-") : `In ${rec.checkIn}${rec.lateBy ? ` · +${rec.lateBy} min late` : ""}`}</p>
              </div>
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${badge(rec.status)}`}>{rec.status}</span>
              <ChevronRight size={15} className="text-muted-foreground" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── EXAMS ───────────────────────────────────────────────────────────────────

function CreateExamScreen({ onBack }: { onBack: () => void }) {
  const [form, setForm] = useState({ name: "", type: "Monthly Test", cls: "", subject: "", date: "", total: "100" });
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);
  const submit = () => {
    if (!form.name.trim() || !form.cls || !form.subject.trim() || !form.date) return setError("Please fill in exam name, class, subject and date.");
    setError("");
    setDone(true);
  };
  if (done) return (
    <div className="absolute inset-0 flex flex-col items-center justify-center bg-background px-6 text-center gap-5">
      <div className="w-24 h-24 bg-primary rounded-full flex items-center justify-center shadow-2xl shadow-primary/30"><CheckCircle size={52} className="text-white" /></div>
      <div>
        <h2 className="text-2xl font-bold text-foreground mb-2">Exam Scheduled!</h2>
        <p className="text-muted-foreground text-sm">{form.name} ({form.subject}) for {form.cls} on {form.date}, out of {form.total} marks.</p>
      </div>
      <PrimaryBtn label="Done" onClick={onBack} />
    </div>
  );
  return (
    <div className="absolute inset-0 flex flex-col bg-background">
      <AppBar title="Create Exam" onBack={onBack} />
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        <FormGroup label="Exam Name"><input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="e.g. August Monthly Test" className={inputCls} /></FormGroup>
        <FormGroup label="Exam Type">
          <div className="grid grid-cols-3 gap-2">
            {["Monthly Test", "Term Exam", "Annual Exam"].map(ty => (
              <button key={ty} onClick={() => setForm({ ...form, type: ty })} className={`py-2.5 rounded-xl text-xs font-semibold border ${form.type === ty ? "bg-primary text-white border-primary" : "bg-card border-border text-muted-foreground"}`}>{ty}</button>
            ))}
          </div>
        </FormGroup>
        <FormGroup label="Class">
          <select value={form.cls} onChange={e => setForm({ ...form, cls: e.target.value })} className={inputCls}>
            <option value="">Select class</option>
            {classesData.map(c => <option key={c.id} value={c.name}>{c.name} ({c.shift})</option>)}
          </select>
        </FormGroup>
        <FormGroup label="Subject"><input value={form.subject} onChange={e => setForm({ ...form, subject: e.target.value })} placeholder="e.g. Tajweed" className={inputCls} /></FormGroup>
        <div className="grid grid-cols-2 gap-3">
          <FormGroup label="Exam Date"><input type="date" value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} className={inputCls} /></FormGroup>
          <FormGroup label="Total Marks"><input type="number" min="1" value={form.total} onChange={e => setForm({ ...form, total: e.target.value })} className={inputCls} /></FormGroup>
        </div>
        {error && <p className="text-xs text-red-600 font-semibold">{error}</p>}
        <PrimaryBtn label="Schedule Exam" onClick={submit} icon={Calendar} />
      </div>
    </div>
  );
}

// ─── BATCHES & SUBJECTS ──────────────────────────────────────────────────────

function BatchManagementScreen({ onBack }: { onBack: () => void }) {
  const [timings, setTimings] = useState<Record<string, string>>({ Morning: "7:00 AM – 9:00 AM", Afternoon: "2:30 PM – 4:30 PM", Evening: "7:30 PM – 9:30 PM" });
  const [editing, setEditing] = useState<string | null>(null);
  const [draft, setDraft] = useState("");
  return (
    <div className="absolute inset-0 flex flex-col bg-background">
      <AppBar title="Batch Management" onBack={onBack} />
      <div className="flex-1 overflow-y-auto px-4 pt-4 pb-6 space-y-3">
        {["Morning", "Afternoon", "Evening"].map(shift => {
          const cls = classesData.filter(c => c.shift === shift);
          const teacherCount = new Set(cls.map(c => c.teacher)).size;
          return (
            <div key={shift} className="bg-card rounded-2xl p-4 border border-border shadow-sm space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-bold text-foreground">{shift} Batch</p>
                  <p className="text-xs text-muted-foreground flex items-center gap-1"><Clock size={12} />{timings[shift]}</p>
                </div>
                <button onClick={() => { setEditing(shift); setDraft(timings[shift]); }} className="text-xs font-semibold text-primary bg-primary/10 px-3 py-1.5 rounded-xl flex items-center gap-1"><Edit2 size={12} />Edit Timing</button>
              </div>
              <div className="grid grid-cols-3 gap-2 text-center">
                {[[cls.length, "Classes"], [cls.reduce((a, c) => a + c.students, 0), "Students"], [teacherCount, "Teachers"]].map(([v, k]) => (
                  <div key={k as string} className="bg-muted/60 rounded-xl py-2"><p className="font-bold text-primary">{v}</p><p className="text-[10px] text-muted-foreground">{k}</p></div>
                ))}
              </div>
              <p className="text-[11px] text-muted-foreground">{cls.map(c => c.name).join(" • ")}</p>
            </div>
          );
        })}
      </div>
      {editing && (
        <Sheet title={`${editing} Batch Timing`} onClose={() => setEditing(null)}>
          <FormGroup label="Timing"><input value={draft} onChange={e => setDraft(e.target.value)} className={inputCls} /></FormGroup>
          <PrimaryBtn label="Save Timing" onClick={() => { setTimings({ ...timings, [editing]: draft }); setEditing(null); }} icon={CheckCircle} />
        </Sheet>
      )}
    </div>
  );
}

const initialSubjects = [
  { name: "Quran Majeed (Nazira / Hifz)", teacher: "Qari Saeed Ahmed", classes: "Quran Para 1–30" },
  { name: "Tajweed & Qira'at", teacher: "Qari Noman Farooqi", classes: "Quran Para 11–30" },
  { name: "Diniyat (Aqaid / Islamic Studies)", teacher: "Maulana Zubair Hussain", classes: "Amma, High Class" },
  { name: "Hadith Sharif", teacher: "Hafiz Tariq Mehmood", classes: "High Class 1 & 2" },
  { name: "Fiqh (Masail)", teacher: "Maulana Zubair Hussain", classes: "High Class 1 & 2" },
  { name: "Seerat-un-Nabi", teacher: "Hafiz Tariq Mehmood", classes: "All classes" },
  { name: "Arabic Language & Grammar", teacher: "Hafiz Tariq Mehmood", classes: "High Class 1 & 2" },
  { name: "Qaida & Basics", teacher: "Ustad Bilal Khan", classes: "Takhti, Qaida 1 & 2" },
];

function SubjectManagementScreen({ onBack }: { onBack: () => void }) {
  const [subjects, setSubjects] = useState(initialSubjects);
  const [adding, setAdding] = useState(false);
  const [draft, setDraft] = useState({ name: "", teacher: teachers[0].name, classes: "" });
  return (
    <div className="absolute inset-0 flex flex-col bg-background">
      <AppBar title="Subjects" onBack={onBack} right={<button onClick={() => setAdding(true)} className="w-8 h-8 bg-primary rounded-full flex items-center justify-center"><Plus size={17} className="text-white" /></button>} />
      <div className="flex-1 overflow-y-auto px-4 pt-4 pb-6 space-y-2">
        <p className="text-xs text-muted-foreground font-medium">{subjects.length} subjects</p>
        {subjects.map(s => (
          <div key={s.name} className="bg-card rounded-2xl px-4 py-3 border border-border shadow-sm flex items-center gap-3">
            <div className="w-10 h-10 bg-secondary rounded-xl flex items-center justify-center flex-shrink-0"><BookOpen size={16} className="text-primary" /></div>
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-foreground text-sm">{s.name}</p>
              <p className="text-[11px] text-muted-foreground">{s.teacher} · {s.classes}</p>
            </div>
          </div>
        ))}
      </div>
      {adding && (
        <Sheet title="Add Subject" onClose={() => setAdding(false)}>
          <FormGroup label="Subject Name"><input value={draft.name} onChange={e => setDraft({ ...draft, name: e.target.value })} placeholder="e.g. Urdu Adab" className={inputCls} /></FormGroup>
          <FormGroup label="Teacher">
            <select value={draft.teacher} onChange={e => setDraft({ ...draft, teacher: e.target.value })} className={inputCls}>
              {teachers.map(t => <option key={t.id}>{t.name}</option>)}
            </select>
          </FormGroup>
          <FormGroup label="Classes"><input value={draft.classes} onChange={e => setDraft({ ...draft, classes: e.target.value })} placeholder="e.g. High Class 1 & 2" className={inputCls} /></FormGroup>
          <PrimaryBtn label="Add Subject" icon={Plus} onClick={() => {
            if (!draft.name.trim()) return;
            setSubjects([...subjects, { ...draft, classes: draft.classes || "-" }]);
            setDraft({ name: "", teacher: teachers[0].name, classes: "" });
            setAdding(false);
          }} />
        </Sheet>
      )}
    </div>
  );
}

// ─── PARENT: FEES & HOMEWORK ─────────────────────────────────────────────────

function ParentFeeScreen({ records, onPay, onBack }: { records: FeeRecord[]; onPay: (studentName: string, month: string, amount: number, method: string) => string; onBack: () => void }) {
  const s = students[0];
  const [paying, setPaying] = useState<{ month: string; amount: number } | null>(null);
  const [method, setMethod] = useState("UPI");
  const [receipt, setReceipt] = useState<{ month: string; receiptNo: string; paidDate: string; amount: number } | null>(null);
  const [toast, showToast] = useToast();
  const current = records.find(f => f.studentId === s.id && f.month === CURRENT_FEE_MONTH);
  const amount = current?.amount ?? Number(s.fee.replace(/[^0-9]/g, ""));
  const byMonthDesc = (a: { month: string }, b: { month: string }) => new Date(`1 ${b.month}`).getTime() - new Date(`1 ${a.month}`).getTime();
  const arrears = records.filter(f => f.studentId === s.id && f.month !== CURRENT_FEE_MONTH && f.status !== "Paid");
  const history = [
    ...records.filter(f => f.studentId === s.id && f.status === "Paid").map(f => ({ month: f.month, receiptNo: f.receiptNo, paidDate: f.paidDate, amount: f.amount })).sort(byMonthDesc),
    { month: "June 2026", receiptNo: "REC-9701", paidDate: "04 Jun 2026", amount },
    { month: "May 2026", receiptNo: "REC-9588", paidDate: "08 May 2026", amount },
  ];
  const isDue = current && current.status !== "Paid";
  return (
    <div className="absolute inset-0 flex flex-col bg-background">
      <AppBar title="Fee Details" onBack={onBack} />
      <div className="flex-1 overflow-y-auto px-4 pt-4 pb-6 space-y-4">
        <div className="bg-secondary rounded-2xl p-3 flex items-center gap-3 border border-primary/15">
          <Avatar initials={s.photo} />
          <div><p className="font-semibold text-foreground text-sm">{s.name}</p><p className="text-[11px] text-muted-foreground">{s.roll} · {s.class}</p></div>
        </div>
        <div className={`rounded-2xl p-4 border shadow-sm ${isDue ? "bg-rose-50 border-rose-200 dark:bg-rose-950/30 dark:border-rose-800" : "bg-card border-border"}`}>
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold text-muted-foreground">{CURRENT_FEE_MONTH}</p>
            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${isDue ? (current?.status === "Overdue" ? "bg-red-100 text-red-700" : "bg-amber-100 text-amber-800") : "bg-emerald-100 text-emerald-700"}`}>{current?.status ?? "Paid"}</span>
          </div>
          <p className="text-2xl font-black text-foreground mt-1">₹{amount.toLocaleString("en-IN")}</p>
          <p className="text-xs text-muted-foreground">{isDue ? `Due by ${FEE_DUE_DAY} ${CURRENT_FEE_MONTH.split(" ")[0].slice(0, 3)} ${CURRENT_FEE_MONTH.split(" ")[1]}` : `Paid on ${current?.paidDate} · ${current?.receiptNo}`}</p>
          {isDue && <button onClick={() => setPaying({ month: CURRENT_FEE_MONTH, amount })} className="mt-3 w-full bg-primary text-white rounded-xl py-3 text-sm font-bold flex items-center justify-center gap-2"><Wallet size={16} />Pay ₹{amount.toLocaleString("en-IN")} Now</button>}
        </div>
        {arrears.map(f => (
          <div key={f.id} className="rounded-2xl p-4 border shadow-sm bg-red-50 border-red-200 dark:bg-red-950/30 dark:border-red-800">
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold text-red-700">{f.month} · Overdue</p>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-red-100 text-red-700">Overdue</span>
            </div>
            <p className="text-xl font-black text-foreground mt-1">₹{f.amount.toLocaleString("en-IN")}</p>
            <p className="text-xs text-muted-foreground">Was due by {FEE_DUE_DAY} {f.month.split(" ")[0].slice(0, 3)} {f.month.split(" ")[1]}</p>
            <button onClick={() => setPaying({ month: f.month, amount: f.amount })} className="mt-3 w-full bg-red-600 text-white rounded-xl py-3 text-sm font-bold flex items-center justify-center gap-2"><Wallet size={16} />Pay {f.month} Now</button>
          </div>
        ))}
        <SectionHeader title="Payment History" />
        <div className="space-y-2">
          {history.map(h => (
            <button key={h.month + h.receiptNo} onClick={() => setReceipt(h)} className="w-full bg-card rounded-xl px-4 py-3 border border-border flex items-center gap-3 text-left">
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 flex-shrink-0" />
              <div className="flex-1 min-w-0"><p className="text-sm text-foreground">{h.month}</p><p className="text-[10px] text-muted-foreground">{h.receiptNo} · {h.paidDate}</p></div>
              <span className="text-xs font-semibold text-foreground">₹{h.amount.toLocaleString("en-IN")}</span>
              <span className="text-[10px] font-bold text-primary flex items-center gap-0.5"><FileText size={12} />Receipt</span>
            </button>
          ))}
        </div>
      </div>
      {paying && (
        <Sheet title="Pay Monthly Fee" onClose={() => setPaying(null)}>
          <p className="text-xs text-muted-foreground">{paying.month} · {s.name}</p>
          <p className="text-2xl font-black text-foreground">₹{paying.amount.toLocaleString("en-IN")}</p>
          <FormGroup label="Payment Method">
            <div className="grid grid-cols-3 gap-2">
              {["UPI", "Debit Card", "Net Banking"].map(m => (
                <button key={m} onClick={() => setMethod(m)} className={`py-2.5 rounded-xl text-xs font-semibold border ${method === m ? "bg-primary text-white border-primary" : "bg-card border-border text-muted-foreground"}`}>{m}</button>
              ))}
            </div>
          </FormGroup>
          <PrimaryBtn label={`Pay with ${method}`} icon={CheckCircle} onClick={() => {
            const no = onPay(s.name, paying.month, paying.amount, method);
            setPaying(null);
            showToast(`Payment successful · Receipt ${no}`);
          }} />
        </Sheet>
      )}
      {receipt && (
        <Sheet title="Fee Receipt" onClose={() => setReceipt(null)}>
          {[["Receipt No.", receipt.receiptNo], ["Student", s.name], ["Roll No.", s.roll], ["Class", s.class], ["Month", receipt.month], ["Paid On", receipt.paidDate], ["Amount", `₹${receipt.amount.toLocaleString("en-IN")}`]].map(([k, v]) => (
            <div key={k} className="flex justify-between border-b border-border/50 pb-2 text-xs"><span className="text-muted-foreground">{k}</span><span className="font-semibold text-foreground">{v}</span></div>
          ))}
          <PrimaryBtn label="Download Receipt" icon={Download} onClick={() => downloadFile(`${receipt.receiptNo}.txt`, `Markaz Maktab – Fee Receipt\nReceipt: ${receipt.receiptNo}\nStudent: ${s.name} (${s.roll})\nClass: ${s.class}\nMonth: ${receipt.month}\nPaid on: ${receipt.paidDate}\nAmount: Rs. ${receipt.amount}\n`, "text/plain")} />
        </Sheet>
      )}
      {toast}
    </div>
  );
}

type HomeworkItem = { id: number; title: string; class: string; teacher: string; due: string; status: string; desc: string; submitted: number; total: number; grade?: string };

function ParentHomeworkScreen({ homework, onBack }: { homework: HomeworkItem[]; onBack: () => void }) {
  const s = students[0];
  const mine = homework.filter(h => h.class === s.class);
  const [done, setDone] = useState<number[]>([]);
  const [open, setOpen] = useState<number | null>(mine[0]?.id ?? null);
  return (
    <div className="absolute inset-0 flex flex-col bg-background">
      <AppBar title="Homework" onBack={onBack} />
      <div className="flex-1 overflow-y-auto px-4 pt-4 pb-6 space-y-3">
        <p className="text-xs text-muted-foreground font-medium">{s.name} · {s.class}</p>
        {mine.length === 0 && <EmptyState icon={BookOpen} title="No homework" desc="No homework has been assigned to this class yet." />}
        {mine.map(h => {
          const status = h.status === "graded" ? "Graded" : done.includes(h.id) ? "Completed" : "Pending";
          return (
            <div key={h.id} className="bg-card rounded-2xl p-4 shadow-sm border border-border">
              <button onClick={() => setOpen(open === h.id ? null : h.id)} className="w-full text-left">
                <div className="flex items-start justify-between gap-2 mb-1">
                  <h4 className="font-semibold text-foreground text-sm flex-1">{h.title}</h4>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full whitespace-nowrap ${status === "Graded" ? "bg-blue-50 text-blue-700" : status === "Completed" ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"}`}>{status}{h.grade ? ` · ${h.grade}` : ""}</span>
                </div>
                <p className="text-xs text-muted-foreground">{h.teacher} · Due: {h.due}</p>
              </button>
              {open === h.id && (
                <div className="mt-3 pt-3 border-t border-border/50 space-y-3">
                  <p className="text-xs text-foreground leading-relaxed">{h.desc}</p>
                  {status === "Pending" && <button onClick={() => setDone([...done, h.id])} className="w-full bg-primary text-white rounded-xl py-2.5 text-xs font-bold flex items-center justify-center gap-1.5"><CheckCircle size={14} />Mark as Completed</button>}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─── TEACHER: HOMEWORK ───────────────────────────────────────────────────────

function TeacherHomeworkScreen({ homework, setHomework, onBack }: { homework: HomeworkItem[]; setHomework: React.Dispatch<React.SetStateAction<HomeworkItem[]>>; onBack: () => void }) {
  const [tab, setTab] = useState<"active" | "create">("active");
  const [viewing, setViewing] = useState<HomeworkItem | null>(null);
  const [grading, setGrading] = useState<HomeworkItem | null>(null);
  const [form, setForm] = useState({ title: "", cls: "", desc: "", due: "" });
  const [file, setFile] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [toast, showToast] = useToast();

  const assign = () => {
    if (!form.title.trim() || !form.cls || !form.due) return setError("Please enter a title, class and due date.");
    const total = students.filter(s => s.class === form.cls).length || classesData.find(c => c.name === form.cls)?.students || 0;
    setHomework(prev => [{ id: Date.now(), title: form.title.trim(), class: form.cls, teacher: "Qari Saeed Ahmed", due: form.due, status: "pending", desc: form.desc.trim() || "-", submitted: 0, total }, ...prev]);
    setForm({ title: "", cls: "", desc: "", due: "" });
    setFile(null);
    setError("");
    setTab("active");
    showToast("Homework assigned");
  };

  return (
    <div className="absolute inset-0 flex flex-col bg-background">
      <AppBar title="Homework" onBack={onBack} />
      <div className="flex gap-1 px-4 py-3 flex-shrink-0">
        {(["active", "create"] as const).map(t => (
          <button key={t} onClick={() => setTab(t)} className={`flex-1 py-2.5 rounded-xl text-sm font-semibold capitalize transition-colors ${tab === t ? "bg-primary text-white" : "text-muted-foreground"}`}>{t === "create" ? "Assign New" : "Active"}</button>
        ))}
      </div>
      <div className="flex-1 overflow-y-auto px-4 pb-4">
        {tab === "active" && (
          <div className="space-y-3">
            {homework.map(h => (
              <div key={h.id} className="bg-card rounded-2xl p-4 shadow-sm border border-border">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h4 className="font-semibold text-foreground text-sm flex-1">{h.title}</h4>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full whitespace-nowrap ${h.status === "graded" ? "bg-blue-50 text-blue-700" : h.status === "submitted" ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"}`}>{h.status}{h.grade ? ` · ${h.grade}` : ""}</span>
                </div>
                <p className="text-xs text-muted-foreground mb-2">{h.class} · Due: {h.due}</p>
                <div className="mb-2">
                  <div className="flex justify-between text-[10px] mb-1"><span className="text-muted-foreground">Submissions</span><span className="font-bold text-primary">{h.submitted}/{h.total}</span></div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden"><div className="h-full bg-primary rounded-full" style={{ width: `${h.total ? Math.round((h.submitted / h.total) * 100) : 0}%` }} /></div>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => setViewing(h)} className="flex-1 bg-secondary text-primary rounded-xl py-2 text-xs font-semibold">View Submissions</button>
                  {h.status !== "graded" && <button onClick={() => setGrading(h)} className="flex-1 border border-border rounded-xl py-2 text-xs font-semibold text-foreground">Grade</button>}
                </div>
              </div>
            ))}
          </div>
        )}
        {tab === "create" && (
          <div className="space-y-4">
            <FormGroup label="Homework Title"><input value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} placeholder="e.g. Surah Al-Baqarah – Verses 1–10" className={inputCls} /></FormGroup>
            <FormGroup label="Select Class">
              <select value={form.cls} onChange={e => setForm({ ...form, cls: e.target.value })} className={inputCls}>
                <option value="">Choose class</option>
                {teacherClasses.map(c => <option key={c}>{c}</option>)}
              </select>
            </FormGroup>
            <FormGroup label="Description"><textarea rows={4} value={form.desc} onChange={e => setForm({ ...form, desc: e.target.value })} placeholder="Detailed instructions..." className={`${inputCls} resize-none`} /></FormGroup>
            <FormGroup label="Due Date"><input type="date" value={form.due} onChange={e => setForm({ ...form, due: e.target.value })} className={inputCls} /></FormGroup>
            <FormGroup label="Attach Files">
              <label className="w-full border-2 border-dashed border-border rounded-2xl py-6 flex items-center justify-center gap-2 text-muted-foreground cursor-pointer">
                <UploadCloud size={20} /><span className="text-sm font-medium truncate max-w-[220px]">{file ?? "Upload PDF or Image"}</span>
                <input type="file" accept="application/pdf,image/*" className="hidden" onChange={e => setFile(e.target.files?.[0]?.name ?? null)} />
              </label>
            </FormGroup>
            {error && <p className="text-xs text-red-600 font-semibold">{error}</p>}
            <PrimaryBtn label="Assign Homework" icon={Send} onClick={assign} />
          </div>
        )}
      </div>
      {viewing && (
        <Sheet title={`Submissions · ${viewing.title}`} onClose={() => setViewing(null)}>
          {(() => {
            const list = students.filter(s => s.class === viewing.class);
            if (list.length === 0) return <p className="text-xs text-muted-foreground">{viewing.submitted} of {viewing.total} students have submitted.</p>;
            return list.map((s, i) => {
              const submitted = i < Math.round(list.length * (viewing.submitted / Math.max(viewing.total, 1)));
              return (
                <div key={s.id} className="flex items-center gap-3 border-b border-border/50 pb-2">
                  <Avatar initials={s.photo} size="sm" />
                  <span className="flex-1 text-sm text-foreground">{s.name}</span>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${submitted ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"}`}>{submitted ? "Submitted" : "Pending"}</span>
                </div>
              );
            });
          })()}
        </Sheet>
      )}
      {grading && (
        <Sheet title={`Grade · ${grading.title}`} onClose={() => setGrading(null)}>
          <p className="text-xs text-muted-foreground">Choose an overall grade for this homework.</p>
          <div className="grid grid-cols-4 gap-2">
            {["A+", "A", "B", "C"].map(g => (
              <button key={g} onClick={() => {
                setHomework(prev => prev.map(h => h.id === grading.id ? { ...h, status: "graded", grade: g } : h));
                setGrading(null);
                showToast(`Graded ${g}`);
              }} className="py-3 rounded-xl text-sm font-bold border border-border bg-card text-foreground active:bg-primary active:text-white">{g}</button>
            ))}
          </div>
        </Sheet>
      )}
      {toast}
    </div>
  );
}

// The sabak running in a class: one lesson per surah its students are on, spanning
// the lowest start to the highest completed ayah, plus how many updated today.
function classCurrentSabak(profiles: StudentQuranProfile[]) {
  if (!profiles.length) return null;
  // (plain object: the lucide `Map` icon import shadows the global Map in this file)
  const groups: Record<number, StudentQuranProfile[]> = {};
  profiles.forEach(p => { (groups[p.currentSurahId] ??= []).push(p); });
  const groupList = Object.values(groups);
  // Every lesson running in the class, in Quran order
  const lessons = groupList.map(g => ({
    juz: g[0].currentJuz, surahId: g[0].currentSurahId, surah: g[0].currentSurahName,
    from: Math.min(...g.map(p => p.lastStartAyah)), to: Math.max(...g.map(p => p.lastCompletedAyah)), count: g.length,
  })).sort((a, b) => a.surahId - b.surahId);
  return {
    lessons,
    updated: profiles.filter(p => p.updatedToday).length,
    total: profiles.length,
  };
}

function ClassManagementScreen({ onBack, onViewStudents, studentProfiles = initialStudentQuranProfiles }: { onBack: () => void; onViewStudents: (className: string) => void; studentProfiles?: StudentQuranProfile[] }) {
  const [classes, setClasses] = useState(classesData);
  const [expanded, setExpanded] = useState<number | null>(null);
  const [shiftFilter, setShiftFilter] = useState("All");
  const [editing, setEditing] = useState<null | (typeof classesData[number])>(null);
  const [error, setError] = useState("");
  const [toast, showToast] = useToast();
  const visibleClasses = shiftFilter === "All" ? classes : classes.filter(c => c.shift === shiftFilter);
  const profilesOf = (cls: string) => studentProfiles.filter(p => p.class === cls);
  const visibleProfiles = visibleClasses.flatMap(c => profilesOf(c.name));
  const updatedCount = visibleProfiles.filter(p => p.updatedToday).length;
  const shownShifts = SHIFTS.filter(s => visibleClasses.some(c => c.shift === s));
  const blank = { id: 0, name: "", teacher: teachers[0].name, students: 0, shift: "Morning", room: "" };

  const save = () => {
    if (!editing) return;
    if (!editing.name.trim() || !editing.room.trim()) return setError("Please enter a class name and room.");
    if (editing.id === 0) {
      setClasses(prev => [...prev, { ...editing, id: Math.max(...prev.map(c => c.id)) + 1 }]);
      showToast("Class added");
    } else {
      setClasses(prev => prev.map(c => c.id === editing.id ? editing : c));
      showToast("Class updated");
    }
    setEditing(null);
  };

  return (
    <div className="absolute inset-0 flex flex-col bg-background">
      <AppBar title="Class Management" onBack={onBack} right={<button onClick={() => { setError(""); setEditing(blank); }} className="w-8 h-8 bg-primary rounded-full flex items-center justify-center"><Plus size={17} className="text-white" /></button>} />
      <div className="px-4 py-3 flex-shrink-0 space-y-3">
        <div className="flex gap-2">
          {["All", "Morning", "Afternoon", "Evening"].map(s => (
            <button key={s} onClick={() => { setShiftFilter(s); setExpanded(null); }} className={`flex-1 py-2 rounded-xl text-xs font-semibold transition-colors ${shiftFilter === s ? "bg-primary text-white" : "bg-card border border-border text-muted-foreground"}`}>{s}</button>
          ))}
        </div>
        <div className="grid grid-cols-3 gap-2">
          {[
            [String(visibleClasses.length), "Classes"],
            [String(visibleClasses.reduce((sum, c) => sum + c.students, 0)), "Students"],
            [String(new Set(visibleClasses.map(c => c.teacher)).size), "Teachers"],
          ].map(([v, l]) => (
            <div key={l} className="bg-card rounded-2xl p-3 text-center border border-border shadow-sm">
              <p className="text-xl font-bold text-primary">{v}</p>
              <p className="text-[10px] text-muted-foreground">{l}</p>
            </div>
          ))}
        </div>
        <div className="bg-card rounded-2xl px-3 py-2.5 border border-border shadow-sm flex items-center gap-3">
          <BookOpen size={15} className="text-primary flex-shrink-0" />
          <div className="flex-1 min-w-0">
            <div className="flex justify-between text-[11px]"><span className="font-semibold text-foreground">Today's sabak updated</span><span className="font-bold text-primary">{updatedCount}/{visibleProfiles.length}</span></div>
            <div className="h-1.5 bg-muted rounded-full overflow-hidden mt-1"><div className="h-full bg-primary rounded-full" style={{ width: `${visibleProfiles.length ? (updatedCount / visibleProfiles.length) * 100 : 0}%` }} /></div>
          </div>
        </div>
      </div>
      <div className="flex-1 overflow-y-auto px-4 pb-4 space-y-2">
        {visibleClasses.length === 0 && (
          <p className="text-center text-xs text-muted-foreground py-8">No {shiftFilter.toLowerCase()} classes</p>
        )}
        {[...shownShifts, ...(visibleClasses.some(c => !(SHIFTS as readonly string[]).includes(c.shift)) ? ["Other"] : [])].map(shift => {
          const shiftClasses = visibleClasses.filter(c => shift === "Other" ? !(SHIFTS as readonly string[]).includes(c.shift) : c.shift === shift);
          const shiftProfiles = shiftClasses.flatMap(c => profilesOf(c.name));
          return (
          <div key={shift} className="space-y-2">
            <div className="flex items-center justify-between pt-1">
              <p className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest">{shift}{shiftTimes[shift] ? ` · ${shiftTimes[shift]}` : ""}</p>
              <span className="text-[10px] font-semibold text-muted-foreground">{shiftProfiles.filter(p => p.updatedToday).length}/{shiftProfiles.length} sabak today</span>
            </div>
        {shiftClasses.map(c => {
          const profiles = profilesOf(c.name);
          const sabak = classCurrentSabak(profiles);
          return (
          <div key={c.id} className="bg-card rounded-2xl border border-border shadow-sm overflow-hidden">
            <button onClick={() => setExpanded(expanded === c.id ? null : c.id)} className="w-full px-4 py-3.5 flex items-center gap-3">
              <div className="w-10 h-10 bg-secondary rounded-xl flex items-center justify-center flex-shrink-0">
                <BookOpen size={16} className="text-primary" />
              </div>
              <div className="flex-1 min-w-0 text-left">
                <p className="font-semibold text-foreground text-sm">{c.name}</p>
                <p className="text-xs text-muted-foreground">{c.teacher} · {c.students} students</p>
                {sabak ? (
                  <div className="flex flex-wrap gap-1 mt-1.5">
                    {sabak.lessons.slice(0, 3).map(l => (
                      <span key={l.surahId} className="text-[10px] font-semibold text-emerald-800 bg-emerald-50 border border-emerald-100 rounded-md px-1.5 py-0.5">
                        📖 P{l.juz} · {l.surah} {l.from}–{l.to}{l.count > 1 ? ` (${l.count})` : ""}
                      </span>
                    ))}
                    {sabak.lessons.length > 3 && <span className="text-[10px] text-muted-foreground px-1 py-0.5">+{sabak.lessons.length - 3} more</span>}
                  </div>
                ) : <p className="text-[11px] mt-1 text-muted-foreground">No sabak recorded yet</p>}
              </div>
              <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full flex-shrink-0 ${!sabak ? "bg-muted text-muted-foreground" : sabak.updated === sabak.total ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"}`}>{sabak ? `${sabak.updated}/${sabak.total}` : "–"}</span>
              <ChevronDown size={16} className={`text-muted-foreground transition-transform ${expanded === c.id ? "rotate-180" : ""}`} />
            </button>
            <AnimatePresence>
              {expanded === c.id && (
                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25 }} className="overflow-hidden">
                  <div className="px-4 pb-4 pt-1 border-t border-border/50 space-y-2">
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      {[["Room", c.room], ["Shift", c.shift], ["Students", String(c.students)], ["Teacher", c.teacher.split(" ")[0]]].map(([k, v]) => (
                        <div key={k} className="bg-muted rounded-xl p-2.5"><p className="text-muted-foreground">{k}</p><p className="font-semibold text-foreground mt-0.5">{v}</p></div>
                      ))}
                    </div>
                    <div className="pt-1">
                      <div className="flex justify-between items-center mb-1.5">
                        <p className="text-xs font-bold text-foreground">Current Sabak</p>
                        {sabak && <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${sabak.updated === sabak.total ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"}`}>{sabak.updated}/{sabak.total} updated today</span>}
                      </div>
                      {profiles.length === 0 && <p className="text-[11px] text-muted-foreground bg-muted rounded-xl p-2.5">No sabak recorded for this class yet.</p>}
                      <div className="space-y-1.5">
                        {profiles.map(p => (
                          <div key={p.studentId} className="bg-muted/60 rounded-xl px-3 py-2">
                            <div className="flex items-center justify-between gap-2">
                              <p className="text-xs font-semibold text-foreground truncate">{p.studentName}</p>
                              <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded-full flex-shrink-0 ${p.updatedToday ? "bg-emerald-100 text-emerald-700" : "bg-rose-100 text-rose-700"}`}>{p.updatedToday ? "Today" : `Last ${fmtShortDate(p.lastUpdatedDate)}`}</span>
                            </div>
                            <p className="text-[11px] text-emerald-700 font-medium mt-0.5">Para {p.currentJuz} · {p.currentSurahName} · Ayah {p.lastStartAyah}–{p.lastCompletedAyah}</p>
                            <div className="flex items-center gap-2 mt-1">
                              <div className="flex-1 h-1 bg-muted rounded-full overflow-hidden"><div className="h-full bg-primary rounded-full" style={{ width: `${Math.min(100, (p.lastCompletedAyah / p.totalSurahAyahs) * 100)}%` }} /></div>
                              <span className="text-[9px] text-muted-foreground">{p.lastCompletedAyah}/{p.totalSurahAyahs}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="flex gap-2 mt-2">
                      <button onClick={() => onViewStudents(c.name)} className="flex-1 bg-secondary text-primary rounded-xl py-2 text-xs font-semibold">View Students</button>
                      <button onClick={() => { setError(""); setEditing(c); }} className="flex-1 border border-border rounded-xl py-2 text-xs font-semibold text-foreground">Edit Class</button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          );
        })}
          </div>
          );
        })}
      </div>
      {editing && (
        <Sheet title={editing.id === 0 ? "Add Class" : `Edit ${editing.name}`} onClose={() => setEditing(null)}>
          <FormGroup label="Class Name"><input value={editing.name} onChange={e => setEditing({ ...editing, name: e.target.value })} placeholder="e.g. Qaida 3" className={inputCls} /></FormGroup>
          <FormGroup label="Teacher">
            <select value={editing.teacher} onChange={e => setEditing({ ...editing, teacher: e.target.value })} className={inputCls}>
              {[...new Set([editing.teacher, ...teachers.map(t => t.name)])].map(n => <option key={n}>{n}</option>)}
            </select>
          </FormGroup>
          <FormGroup label="Shift">
            <div className="flex gap-2">
              {["Morning", "Afternoon", "Evening"].map(s => (
                <button key={s} onClick={() => setEditing({ ...editing, shift: s })} className={`flex-1 py-2.5 rounded-xl text-xs font-semibold border ${editing.shift === s ? "bg-primary text-white border-primary" : "bg-card border-border text-muted-foreground"}`}>{s}</button>
              ))}
            </div>
          </FormGroup>
          <FormGroup label="Room"><input value={editing.room} onChange={e => setEditing({ ...editing, room: e.target.value })} placeholder="e.g. Room 4" className={inputCls} /></FormGroup>
          {error && <p className="text-xs text-red-600 font-semibold">{error}</p>}
          <PrimaryBtn label={editing.id === 0 ? "Add Class" : "Save Changes"} icon={CheckCircle} onClick={save} />
        </Sheet>
      )}
      {toast}
    </div>
  );
}

const SHIFTS = ["Morning", "Afternoon", "Evening"] as const;
const shiftBadge = (s: string) => s === "Morning" ? "bg-amber-50 text-amber-700" : s === "Afternoon" ? "bg-blue-50 text-blue-700" : "bg-purple-50 text-purple-700";

function AttendanceDashboard({ onNav, onBack, onDrawer, onOpenList }: {
  onNav: (s: Screen) => void;
  onBack: () => void;
  onDrawer?: () => void;
  // Opens today's attendance list pre-filtered (tab / shift / class)
  onOpenList: (filter: { tab: AttendanceStatus; shift?: string; cls?: string; date?: string }) => void;
}) {
  const { records } = useAttendance();
  const [date, setDate] = useState(APP_TODAY);
  const [shift, setShift] = useState<string>("All");
  const [toast, showToast] = useToast();
  const day = records[date] ?? {};
  const statsFor = (list: typeof students) => {
    const onTime = list.filter(st => day[st.id]?.status === "Present").length;
    const late = list.filter(st => day[st.id]?.status === "Late").length;
    const absent = list.filter(st => day[st.id]?.status === "Absent").length;
    const marked = onTime + late + absent;
    // Late students attended, so they count towards the attendance rate
    return { total: list.length, present: onTime + late, onTime, late, absent, unmarked: list.length - marked, rate: marked ? Math.round(((onTime + late) / marked) * 100) : 0 };
  };
  const shiftStudents = shift === "All" ? students : students.filter(st => st.shift === shift);
  const { total, present, onTime, late, absent, unmarked, rate } = statsFor(shiftStudents);
  const shownShifts = shift === "All" ? SHIFTS : SHIFTS.filter(s => s === shift);
  const classRows = (s: string) => classesData.filter(c => c.shift === s).map(c => ({ name: c.name, ...statsFor(students.filter(st => st.class === c.name)) }));
  const shiftTeachers = teachers.filter(t => shift === "All" || t.shift.includes(shift));
  const teacherToday = (id: number) => teacherLogFor(id)[0];
  const exportCsv = () => {
    downloadFile(`Attendance_${shift}_${date}.csv`, toCsv([["Roll", "Name", "Class", "Shift", "Status", "Check-in / Reason"], ...shiftStudents.map(st => [st.roll, st.name, st.class, st.shift, day[st.id]?.status ?? "Not marked", day[st.id]?.time ?? day[st.id]?.reason ?? "-"])]));
    showToast(`Exported ${shift === "All" ? "all shifts" : shift} attendance`);
  };
  return (
    <div className="absolute inset-0 flex flex-col bg-background">
      <AppBar title="Attendance" onBack={onBack} right={
        <button onClick={() => onNav("qr_generator")} className="flex items-center gap-1.5 bg-primary px-3 py-1.5 rounded-full active:scale-95">
          <QrCode size={13} className="text-white" /><span className="text-white text-xs font-semibold">QR</span>
        </button>
      } />
      <div className="flex-1 overflow-y-auto px-4 pt-4 pb-24 space-y-4">
        <div className="flex gap-2">
          <DateField value={date} onChange={setDate} />
          {date !== APP_TODAY && <button onClick={() => setDate(APP_TODAY)} className="px-3 rounded-xl text-xs font-semibold bg-card border border-border text-muted-foreground">Today</button>}
        </div>
        <p className="text-xs text-muted-foreground font-medium -mt-2">{fmtLongDate(date)}</p>
        {isHoliday(date) && <EmptyState icon={Calendar} title="Holiday" desc="Sunday is the weekly holiday – no attendance is taken." />}
        <div className="flex gap-2">
          {["All", ...SHIFTS].map(s => (
            <button key={s} onClick={() => setShift(s)} className={`flex-1 py-2 rounded-xl text-xs font-semibold transition-colors ${shift === s ? "bg-primary text-white" : "bg-card border border-border text-muted-foreground"}`}>{s}</button>
          ))}
        </div>
        {/* Summary for the selected shift(s) */}
        <div className="bg-card rounded-2xl p-4 shadow-sm border border-border flex items-center gap-4">
          <div className="relative w-28 h-28 flex-shrink-0">
            <PieChart width={112} height={112}>
              <Pie data={[{ value: onTime }, { value: late }, { value: absent }, { value: unmarked || (total ? 0 : 1) }]} cx={52} cy={52} innerRadius={34} outerRadius={50} dataKey="value" strokeWidth={0}>
                <Cell fill="#0D6B4E" /><Cell fill="#F59E0B" /><Cell fill="#F87171" /><Cell fill="#E5E7EB" />
              </Pie>
            </PieChart>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-xl font-black text-primary">{rate}%</span>
              <span className="text-[9px] text-muted-foreground font-medium">Present</span>
            </div>
          </div>
          <div className="flex-1 space-y-2.5">
            {([["Present", onTime, "text-emerald-600", "bg-emerald-500", "Present"], ["Late", late, "text-amber-600", "bg-amber-500", "Late"], ["Absent", absent, "text-red-600", "bg-red-500", "Absent"], ["Total", total, "text-foreground", "bg-primary", null]] as const).map(([l, v, tc, dc, tab]) => (
              <button key={l} disabled={!tab} onClick={() => tab && onOpenList({ tab, shift: shift === "All" ? undefined : shift, date })} className="w-full flex items-center gap-2.5 text-left">
                <div className={`w-2.5 h-2.5 rounded-full ${dc} flex-shrink-0`} />
                <span className="text-xs text-muted-foreground flex-1">{l}</span>
                <span className={`text-sm font-bold ${tc}`}>{v}</span>
              </button>
            ))}
          </div>
        </div>
        {/* Shift split */}
        {shift === "All" && (
          <div className="grid grid-cols-3 gap-2">
            {SHIFTS.map(s => {
              const st = statsFor(students.filter(x => x.shift === s));
              return (
                <button key={s} onClick={() => setShift(s)} className="bg-card rounded-2xl p-3 border border-border shadow-sm text-center active:scale-95 transition-transform">
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${shiftBadge(s)}`}>{s}</span>
                  <p className="text-lg font-bold text-foreground mt-1.5">{st.present}<span className="text-xs text-muted-foreground font-medium">/{st.total}</span></p>
                  <p className={`text-[10px] font-semibold ${st.absent ? "text-red-600" : st.late ? "text-amber-600" : "text-emerald-600"}`}>{st.absent ? `${st.absent} absent` : st.late ? `${st.late} late` : st.unmarked === st.total ? "Not marked" : "All present"}</p>
                </button>
              );
            })}
          </div>
        )}
        {/* Class-wise attendance report (date range + Excel) */}
        <button onClick={() => onNav("class_attendance_report")} className="w-full bg-emerald-50 border border-emerald-200 rounded-2xl px-4 py-3 flex items-center gap-3 text-left active:scale-[0.98] transition-transform">
          <div className="w-9 h-9 bg-emerald-700 rounded-xl flex items-center justify-center flex-shrink-0"><FileSpreadsheet size={17} className="text-white" /></div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-emerald-900">Class-wise Attendance Report</p>
            <p className="text-[11px] text-emerald-700">Each class · any date range · Excel download</p>
          </div>
          <ChevronRight size={16} className="text-emerald-700" />
        </button>
        {/* Class-wise, grouped by shift */}
        <div>
          <SectionHeader title="Class-wise Breakdown" action="Export" onAction={exportCsv} />
          <div className="space-y-3">
            {shownShifts.map(s => (
              <div key={s} className="space-y-2">
                {shift === "All" && <p className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest pt-1">{s} · {shiftTimes[s]}</p>}
                {classRows(s).map(c => (
                  <button key={c.name} onClick={() => onOpenList({ tab: c.absent ? "Absent" : c.late ? "Late" : "Present", cls: c.name, date })} className="w-full text-left bg-card rounded-2xl px-4 py-3 shadow-sm border border-border active:bg-muted/40">
                    <div className="flex justify-between items-center mb-1.5">
                      <span className="text-sm font-medium text-foreground">{c.name}</span>
                      <span className="text-xs font-bold text-primary">{c.present}/{c.total}</span>
                    </div>
                    <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                      <motion.div initial={{ width: 0 }} animate={{ width: `${c.rate}%` }} transition={{ duration: 0.8 }} className={`h-full rounded-full ${c.rate >= 90 ? "bg-emerald-500" : c.rate >= 80 ? "bg-primary" : c.rate >= 70 ? "bg-amber-500" : "bg-red-500"}`} />
                    </div>
                    <p className="text-[10px] text-muted-foreground mt-1">{c.rate}% present{c.late ? ` · ${c.late} late` : ""}{c.absent ? ` · ${c.absent} absent` : ""}</p>
                  </button>
                ))}
              </div>
            ))}
          </div>
        </div>
        {/* Teacher attendance for the selected shift(s) */}
        <div>
          <SectionHeader title="Teacher Attendance" action="View all" onAction={() => onNav("teacher_attendance_admin")} />
          {shiftTeachers.map(t => {
            const rec = teacherToday(t.id);
            const dot = rec.status === "Present" ? "bg-emerald-500" : rec.status === "Late" ? "bg-amber-500" : rec.status === "Absent" ? "bg-red-500" : "bg-blue-500";
            return (
              <div key={t.id} className="bg-card rounded-2xl px-4 py-3 border border-border shadow-sm mb-2 flex items-center gap-3">
                <Avatar initials={t.initials} size="sm" bg="blue" />
                <div className="flex-1 min-w-0"><p className="text-sm font-semibold text-foreground truncate">{t.name}</p><p className="text-xs text-muted-foreground">{t.shift}</p></div>
                <span className="text-[10px] font-semibold text-muted-foreground">{rec.status}</span>
                <div className={`w-2.5 h-2.5 rounded-full ${dot}`} />
              </div>
            );
          })}
        </div>
      </div>
      {toast}
      <AdminBottomNav active="attendance_dashboard" onNav={onNav} onMore={onDrawer} />
    </div>
  );
}

// ─── Class-wise attendance report ────────────────────────────────────────────
// Per-class summary and per-student totals (P / L / A / %) over a date range,
// exportable to Excel with a day-by-day register.
type StudentAttSummary = { st: typeof students[number]; present: number; late: number; absent: number; marked: number; rate: number };

function summarizeAttendance(records: AttendanceRecords, list: typeof students, days: string[]): StudentAttSummary[] {
  return list.map(st => {
    let present = 0, late = 0, absent = 0;
    days.forEach(d => {
      const m = records[d]?.[st.id];
      if (m?.status === "Present") present++; else if (m?.status === "Late") late++; else if (m?.status === "Absent") absent++;
    });
    const marked = present + late + absent;
    return { st, present, late, absent, marked, rate: marked ? Math.round(((present + late) / marked) * 100) : 0 };
  });
}
const avgRate = (rows: StudentAttSummary[]) => {
  const marked = rows.reduce((n, r) => n + r.marked, 0);
  return marked ? Math.round((rows.reduce((n, r) => n + r.present + r.late, 0) / marked) * 100) : 0;
};
const rateText = (r: number) => r >= 90 ? "text-emerald-600" : r >= 80 ? "text-primary" : r >= 70 ? "text-amber-600" : "text-red-600";
const rateBar = (r: number) => r >= 90 ? "bg-emerald-500" : r >= 80 ? "bg-primary" : r >= 70 ? "bg-amber-500" : "bg-red-500";

function ClassAttendanceReportScreen({ onBack, onOpenStudent, initialClass = "All" }: { onBack: () => void; onOpenStudent: (id: number) => void; initialClass?: string }) {
  const { records } = useAttendance();
  const [toast, showToast] = useToast();
  const [cls, setCls] = useState(initialClass);
  const [from, setFrom] = useState(RECORD_FROM);
  const [to, setTo] = useState(APP_TODAY);
  const monthStart = APP_TODAY.slice(0, 8) + "01";
  const prevEnd = (() => { const d = new Date(monthStart + "T00:00:00"); d.setDate(d.getDate() - 1); return isoDate(d); })();
  const prevStart = (() => { const s = prevEnd.slice(0, 8) + "01"; return s < RECORD_FROM ? RECORD_FROM : s; })();
  const presets: [string, string, string][] = [["All Records", RECORD_FROM, APP_TODAY], ["This Month", monthStart, APP_TODAY], ["Last Month", prevStart, prevEnd]];
  const lo = from <= to ? from : to, hi = from <= to ? to : from;
  const days = schoolDaysBetween(lo, hi).filter(d => records[d] && Object.keys(records[d]).length > 0);
  const rangeLabel = `${fmtShortDate(lo)} – ${fmtShortDate(hi)} ${hi.slice(0, 4)}`;
  const classInfo = classesData.find(c => c.name === cls);
  const classSummaries = classesData.map(c => {
    const rows = summarizeAttendance(records, students.filter(s => s.class === c.name), days);
    return { c, rows, rate: avgRate(rows), absent: rows.reduce((n, r) => n + r.absent, 0), late: rows.reduce((n, r) => n + r.late, 0), low: rows.filter(r => r.marked && r.rate < 75).length };
  });
  const current = classSummaries.find(x => x.c.name === cls);
  const overallRate = avgRate(classSummaries.flatMap(x => x.rows));

  const studentRows = (rows: StudentAttSummary[]): XlsxCell[][] => [
    ["Sr.", "Roll No.", "Student Name", "Working Days", "Present", "Late", "Absent", "Attendance %"],
    ...rows.map((r, i) => [i + 1, r.st.roll, r.st.name, r.marked, r.present, r.late, r.absent, r.rate]),
  ];
  const exportExcel = () => {
    if (!days.length) return;
    const info: XlsxCell[][] = [["Report", "Class-wise Attendance"], ["Maktab", "Markaz Maktab"], ["Period", rangeLabel], ["Working days", days.length]];
    let sheets: XlsxSheet[];
    if (current) {
      const register: XlsxCell[][] = [
        ["Roll No.", "Student Name", ...days.map(d => `${fmtShortDate(d)} ${weekdayShort(d)}`), "P", "L", "A", "%"],
        ...current.rows.map(r => [r.st.roll, r.st.name, ...days.map(d => { const s = records[d]?.[r.st.id]?.status; return s === "Present" ? "P" : s === "Late" ? "L" : s === "Absent" ? "A" : "-"; }), r.present, r.late, r.absent, r.rate]),
      ];
      const absences: XlsxCell[][] = [["Date", "Roll No.", "Student Name", "Status", "Reason / Check-in"]];
      days.forEach(d => current.rows.forEach(r => { const m = records[d]?.[r.st.id]; if (m && m.status !== "Present") absences.push([fmtLongDate(d), r.st.roll, r.st.name, m.status, m.reason ?? m.time ?? "-"]); }));
      sheets = [
        { name: "Summary", rows: [...studentRows(current.rows), [], ["Class", current.c.name], ["Shift", current.c.shift], ["Teacher", current.c.teacher], ["Room", current.c.room], ...info.slice(2), ["Class average %", current.rate]] },
        { name: "Daily Register", rows: register },
        { name: "Absent & Late", rows: absences },
      ];
    } else {
      sheets = [
        { name: "All Classes", rows: [["Class", "Shift", "Teacher", "Students", "Working Days", "Total Late", "Total Absent", "Below 75%", "Average %"], ...classSummaries.map(x => [x.c.name, x.c.shift, x.c.teacher, x.rows.length, days.length, x.late, x.absent, x.low, x.rate]), [], ...info, ["Overall average %", overallRate]] },
        ...classSummaries.map(x => ({ name: x.c.name, rows: studentRows(x.rows) })),
      ];
    }
    downloadXlsx(`Markaz_Maktab_Attendance_${safeFileName(current ? current.c.name : "All_Classes")}_${lo}_to_${hi}.xlsx`, sheets);
    showToast(`Downloaded ${current ? current.c.name : "all classes"} attendance report`);
  };

  return (
    <div className="absolute inset-0 flex flex-col bg-background">
      <AppBar title="Class Attendance Report" onBack={onBack} />
      <div className="px-4 pt-3 pb-2 space-y-3 flex-shrink-0 border-b border-border/60">
        <div className="flex gap-2 overflow-x-auto pb-1">
          {["All", ...classesData.map(c => c.name)].map(c => <Chip key={c} label={c === "All" ? "All Classes" : c} active={cls === c} onClick={() => setCls(c)} />)}
        </div>
        <div className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] gap-2 items-center">
          <div className="flex min-w-0"><DateField value={from} onChange={setFrom} /></div>
          <span className="text-xs text-muted-foreground">to</span>
          <div className="flex min-w-0"><DateField value={to} onChange={setTo} /></div>
        </div>
        <div className="flex gap-2">
          {presets.map(([l, f, t]) => (
            <button key={l} onClick={() => { setFrom(f); setTo(t); }} className={`flex-1 py-1.5 rounded-xl text-[11px] font-semibold transition-colors ${from === f && to === t ? "bg-primary text-white" : "bg-card border border-border text-muted-foreground"}`}>{l}</button>
          ))}
        </div>
      </div>
      <div className="flex-1 overflow-y-auto px-4 pt-3 pb-24 space-y-3">
        {/* Headline */}
        <div className="bg-primary rounded-2xl p-4 text-white shadow-sm">
          <p className="text-[11px] text-white/70 font-medium">{current ? `${current.c.shift} · ${current.c.teacher} · ${current.c.room}` : "All classes · All shifts"}</p>
          <p className="text-lg font-bold mt-0.5">{current ? current.c.name : "Markaz Maktab"}</p>
          <div className="grid grid-cols-3 gap-2 mt-3">
            {[[`${current ? current.rate : overallRate}%`, "Average"], [String(days.length), "Working days"], [String(current ? current.rows.length : students.length), "Students"]].map(([v, l]) => (
              <div key={l} className="bg-white/10 rounded-xl py-2 text-center"><p className="text-base font-bold">{v}</p><p className="text-[10px] text-white/70">{l}</p></div>
            ))}
          </div>
          <p className="text-[10px] text-white/60 mt-2">{rangeLabel}{days.length === 0 ? " · no attendance recorded" : ""}</p>
        </div>

        {days.length === 0 ? (
          <EmptyState icon={Calendar} title="No attendance in this period" desc="Pick a different date range – Sundays are holidays." />
        ) : !current ? (
          <>
            <SectionHeader title="Classes" />
            {classSummaries.map(x => (
              <button key={x.c.name} onClick={() => setCls(x.c.name)} className="w-full text-left bg-card rounded-2xl px-4 py-3 shadow-sm border border-border active:bg-muted/40">
                <div className="flex justify-between items-center">
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-foreground">{x.c.name}</p>
                    <p className="text-[11px] text-muted-foreground"><span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full mr-1 ${shiftBadge(x.c.shift)}`}>{x.c.shift}</span>{x.rows.length} students · {x.c.teacher}</p>
                  </div>
                  <div className="flex items-center gap-1"><span className={`text-base font-bold ${rateText(x.rate)}`}>{x.rate}%</span><ChevronRight size={15} className="text-muted-foreground" /></div>
                </div>
                <div className="h-1.5 bg-muted rounded-full overflow-hidden mt-2"><div className={`h-full rounded-full ${rateBar(x.rate)}`} style={{ width: `${x.rate}%` }} /></div>
                <p className="text-[10px] text-muted-foreground mt-1">{x.absent} absences · {x.late} late{x.low ? ` · ${x.low} below 75%` : ""}</p>
              </button>
            ))}
          </>
        ) : (
          <>
            <div className="grid grid-cols-3 gap-2">
              {[["Present", current.rows.reduce((n, r) => n + r.present, 0), "text-emerald-600"], ["Late", current.rows.reduce((n, r) => n + r.late, 0), "text-amber-600"], ["Absent", current.rows.reduce((n, r) => n + r.absent, 0), "text-red-600"]].map(([l, v, c]) => (
                <div key={l as string} className="bg-card rounded-2xl p-3 border border-border shadow-sm text-center"><p className={`text-lg font-bold ${c}`}>{v}</p><p className="text-[10px] text-muted-foreground">{l} marks</p></div>
              ))}
            </div>
            <SectionHeader title="Students" />
            <div className="bg-card rounded-2xl border border-border shadow-sm overflow-hidden">
              <div className="grid grid-cols-[1fr_28px_28px_28px_44px] gap-1 px-3 py-2 bg-muted text-[10px] font-bold text-muted-foreground">
                <span>Student</span><span className="text-center">P</span><span className="text-center">L</span><span className="text-center">A</span><span className="text-right">%</span>
              </div>
              {current.rows.length === 0 && <p className="text-center text-xs text-muted-foreground py-6">No students in this class</p>}
              {current.rows.map(r => (
                <button key={r.st.id} onClick={() => onOpenStudent(r.st.id)} className="w-full grid grid-cols-[1fr_28px_28px_28px_44px] gap-1 px-3 py-2.5 border-t border-border/60 items-center text-left active:bg-muted/40">
                  <span className="min-w-0"><span className="block text-xs font-semibold text-foreground truncate">{r.st.name}</span><span className="block text-[10px] text-muted-foreground">{r.st.roll}</span></span>
                  <span className="text-center text-xs font-semibold text-emerald-600">{r.present}</span>
                  <span className="text-center text-xs font-semibold text-amber-600">{r.late}</span>
                  <span className="text-center text-xs font-semibold text-red-600">{r.absent}</span>
                  <span className={`text-right text-xs font-bold ${rateText(r.rate)}`}>{r.rate}%</span>
                </button>
              ))}
            </div>
            {current.rows.some(r => r.marked && r.rate < 75) && (
              <div className="bg-red-50 border border-red-200 rounded-2xl px-4 py-3 flex gap-2 items-start">
                <AlertTriangle size={15} className="text-red-600 mt-0.5 flex-shrink-0" />
                <p className="text-xs text-red-700">{current.rows.filter(r => r.marked && r.rate < 75).map(r => r.st.name).join(", ")} below 75% attendance in this period.</p>
              </div>
            )}
          </>
        )}
      </div>
      <div className="absolute bottom-0 inset-x-0 p-4 bg-background/95 border-t border-border">
        <button onClick={exportExcel} disabled={!days.length} className="w-full bg-emerald-700 text-white rounded-2xl py-3.5 text-sm font-semibold flex items-center justify-center gap-2 active:scale-[0.98] disabled:opacity-40">
          <FileSpreadsheet size={17} />Download Excel{current ? ` · ${current.c.name}` : " · All Classes"}
        </button>
      </div>
      {toast}
    </div>
  );
}

// Stable 9×9 QR pattern per shift (same every render and in the downloaded file)
function qrPattern(seedText: string): boolean[] {
  let seed = [...seedText].reduce((a, c) => a * 31 + c.charCodeAt(0), 7) >>> 0;
  return Array.from({ length: 81 }, () => {
    seed = (seed * 1103515245 + 12345) >>> 0;
    return (seed >>> 16) % 100 > 45;
  });
}

function QRGeneratorScreen({ onBack, onScanSuccess }: { onBack: () => void; onScanSuccess: () => void }) {
  const [shift, setShift] = useState("Morning");
  const [generated, setGenerated] = useState(false);
  const [generating, setGenerating] = useState(false);
  const shiftTime: Record<string, string> = { Morning: "7:00 AM – 9:00 AM", Afternoon: "2:30 PM – 4:30 PM", Evening: "7:30 PM – 9:30 PM" };
  const [toast, showToast] = useToast();
  const cells = qrPattern(shift);
  const downloadQr = () => {
    const rects = cells.map((on, i) => on ? `<rect x="${(i % 9) * 10 + 10}" y="${Math.floor(i / 9) * 10 + 10}" width="10" height="10" fill="#fff"/>` : "").join("");
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="110" height="110"><rect width="110" height="110" rx="10" fill="#1a2b22"/>${rects}</svg>`;
    downloadFile(`Markaz_QR_${shift}.svg`, svg, "image/svg+xml");
    showToast("QR code downloaded");
  };
  const shareQr = async () => {
    const text = `Markaz Maktab ${shift} attendance QR (${shiftTime[shift]})`;
    try {
      if (navigator.share) await navigator.share({ title: "Markaz Maktab QR", text });
      else { await navigator.clipboard.writeText(text); showToast("Details copied to clipboard"); }
    } catch (e) {}
  };
  return (
    <div className="absolute inset-0 flex flex-col bg-background">
      <AppBar title="QR Attendance" onBack={onBack} />
      <div className="flex-1 overflow-y-auto px-4 pt-4 pb-6 space-y-5">
        <div className="bg-secondary rounded-2xl p-4 flex gap-3">
          <Info size={16} className="text-primary mt-0.5 flex-shrink-0" />
          <div><p className="text-xs text-primary font-semibold mb-0.5">How it works</p><p className="text-xs text-primary/70 leading-relaxed">Generate a shift-specific QR code → Print & mount on madrasa wall → Teachers scan to mark attendance. Code is GPS + time verified.</p></div>
        </div>
        <div>
          <label className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest mb-2 block">Select Shift</label>
          <div className="flex gap-2">
            {["Morning", "Afternoon", "Evening"].map(s => (
              <button key={s} onClick={() => { setShift(s); setGenerated(false); }} className={`flex-1 py-3.5 rounded-2xl text-xs font-semibold transition-all ${shift === s ? "bg-primary text-white shadow-md shadow-primary/20" : "bg-card border border-border text-muted-foreground"}`}>{s}</button>
            ))}
          </div>
          <p className="text-xs text-muted-foreground mt-2 text-center">{shiftTime[shift]}</p>
        </div>
        <div className="bg-card rounded-3xl p-6 shadow-sm border border-border flex flex-col items-center gap-5">
          {!generated ? (
            <>
              <div className="w-48 h-48 bg-muted rounded-2xl flex items-center justify-center border-2 border-dashed border-border"><QrCode size={72} className="text-muted-foreground/30" /></div>
              <div className="text-center"><p className="text-sm font-semibold text-foreground">Ready to Generate</p><p className="text-xs text-muted-foreground mt-1">For {shift} Shift · 4 August 2026</p></div>
            </>
          ) : (
            <>
              <div className="relative w-48 h-48">
                <div className="w-full h-full bg-foreground rounded-2xl p-3 grid grid-cols-9 grid-rows-9 gap-0.5">
                  {cells.map((on, i) => <div key={i} style={{ backgroundColor: on ? "white" : "transparent", borderRadius: 1 }} />)}
                </div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-lg">
                    <span className="text-primary text-base font-black" style={{ fontFamily: "Amiri, serif" }}>م</span>
                  </div>
                </div>
                {/* Corner markers */}
                {[[0, 0], [0, "auto"], ["auto", 0]].map((pos, i) => (
                  <div key={i} className="absolute w-8 h-8 border-[3px] border-primary rounded-md" style={{ top: i === 0 || i === 1 ? 4 : "auto", bottom: i === 2 ? 4 : "auto", left: i === 0 || i === 2 ? 4 : "auto", right: i === 1 ? 4 : "auto" }} />
                ))}
              </div>
              <div className="text-center">
                <p className="font-semibold text-foreground">{shift} Shift · 4 Aug 2026</p>
                <p className="text-xs text-muted-foreground mt-0.5">Valid: {shiftTime[shift]}</p>
                <div className="flex items-center gap-1.5 mt-2 justify-center">
                  <motion.div animate={{ scale: [1, 1.3, 1] }} transition={{ repeat: Infinity, duration: 2 }} className="w-2 h-2 bg-emerald-500 rounded-full" />
                  <span className="text-xs text-emerald-600 font-semibold">Active · GPS Verified</span>
                </div>
              </div>
            </>
          )}
        </div>
        {!generated ? (
          <PrimaryBtn label="Generate QR Code" loading={generating} icon={QrCode} onClick={() => { setGenerating(true); setTimeout(() => { setGenerating(false); setGenerated(true); }, 1500); }} />
        ) : (
          <div className="space-y-3">
            <PrimaryBtn label="Download QR Code" icon={Download} onClick={downloadQr} />
            <div className="flex gap-3">
              <OutlineBtn label="Print" icon={Printer} onClick={() => window.print()} />
              <OutlineBtn label="Share" icon={Share2} onClick={shareQr} />
            </div>
            <button onClick={onScanSuccess} className="w-full border border-primary bg-secondary rounded-2xl py-3.5 text-sm font-semibold text-primary flex items-center justify-center gap-2">
              <Scan size={16} />Simulate Teacher Scan
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

function QRScanScreen({ onBack, onSuccess, onError }: { onBack: () => void; onSuccess: () => void; onError: () => void }) {
  const [scanning, setScanning] = useState(true);
  useEffect(() => { if (scanning) { const t = setTimeout(() => { setScanning(false); onSuccess(); }, 2500); return () => clearTimeout(t); } }, [scanning, onSuccess]);
  const [flash, setFlash] = useState(false);
  return (
    <div className="absolute inset-0 bg-foreground flex flex-col">
      <div className="flex items-center gap-3 px-4 py-3">
        <button onClick={onBack} className="p-2 rounded-full bg-white/10 active:scale-90"><ChevronLeft size={22} className="text-white" /></button>
        <span className="text-white font-semibold flex-1">Scan QR Code</span>
        <button onClick={() => setFlash(f => !f)} className={`p-2 rounded-full ${flash ? "bg-amber-400" : "bg-white/10"}`}><Zap size={18} className={flash ? "text-foreground fill-current" : "text-white"} /></button>
      </div>
      <div className="flex-1 flex flex-col items-center justify-center relative">
        <div className="relative w-64 h-64 flex items-center justify-center">
          <div className="absolute inset-0 rounded-3xl border-2 border-white/20" />
          {/* Corner frames */}
          {["top-left", "top-right", "bottom-left", "bottom-right"].map((pos) => (
            <div key={pos} className={`absolute w-10 h-10 border-[3px] border-accent ${pos.includes("top") ? "top-2" : "bottom-2"} ${pos.includes("left") ? "left-2" : "right-2"} rounded-[6px] ${pos.includes("top") && pos.includes("left") ? "border-r-0 border-b-0 rounded-br-none" : pos.includes("top") ? "border-l-0 border-b-0 rounded-bl-none" : pos.includes("right") ? "border-l-0 border-t-0 rounded-tl-none" : "border-r-0 border-t-0 rounded-tr-none"}`} />
          ))}
          {scanning && (
            <motion.div animate={{ y: [-80, 80, -80] }} transition={{ repeat: Infinity, duration: 2.5, ease: "linear" }} className="absolute left-4 right-4 h-0.5 bg-accent/70 rounded-full shadow-lg" style={{ boxShadow: "0 0 12px rgba(201,162,39,0.6)" }} />
          )}
          <div className="text-white/20 text-center">
            <QrCode size={60} />
          </div>
        </div>
        <p className="text-white/60 text-sm mt-8 text-center font-medium">Point camera at the QR code<br />on the madrasa wall</p>
        <div className="mt-6 flex items-center gap-2 bg-white/10 rounded-2xl px-4 py-2.5">
          <Map size={14} className="text-accent" /><span className="text-white/70 text-xs">GPS: Detecting location...</span>
        </div>
      </div>
      <div className="px-4 pb-10 space-y-2">
        <p className="text-center text-white/40 text-xs">Markaz Maktab verifies: QR validity · Date · Time · GPS · Identity</p>
        <button onClick={onError} className="w-full border border-white/10 rounded-2xl py-3 text-sm font-medium text-white/50">Simulate Invalid QR</button>
      </div>
    </div>
  );
}

function QRSuccessScreen({ onBack }: { onBack: () => void }) {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center bg-background px-6">
      <motion.div initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring", stiffness: 180, damping: 14 }} className="flex flex-col items-center gap-6 text-center w-full">
        <div className="relative">
          <motion.div animate={{ scale: [1, 1.05, 1] }} transition={{ repeat: Infinity, duration: 2 }} className="w-28 h-28 bg-primary/10 rounded-full absolute inset-0 -m-4" />
          <div className="w-28 h-28 bg-primary rounded-full flex items-center justify-center shadow-2xl shadow-primary/30 relative z-10">
            <CheckCircle size={56} className="text-white" />
          </div>
        </div>
        <div>
          <p className="text-accent font-bold text-sm mb-1">الْحَمْدُ لِلَّهِ</p>
          <h2 className="text-2xl font-bold text-foreground mb-2">Attendance Marked!</h2>
          <p className="text-muted-foreground text-sm">JazakAllah Khair. Your attendance has been recorded for today's Morning Shift.</p>
        </div>
        <div className="bg-card rounded-2xl border border-border w-full overflow-hidden">
          {[["Teacher", "Qari Saeed Ahmed"], ["Shift", "Morning · 7:00–9:00 AM"], ["Date", "Tuesday, 4 Aug 2026"], ["Time Marked", "7:03 AM"], ["Location", "Verified ✓"], ["Status", "Present ✓"]].map(([k, v], i, arr) => (
            <div key={k} className={`flex justify-between px-4 py-3 ${i < arr.length - 1 ? "border-b border-border/50" : ""}`}>
              <span className="text-xs text-muted-foreground">{k}</span>
              <span className={`text-xs font-semibold ${v?.toString().includes("✓") ? "text-emerald-600" : "text-foreground"}`}>{v}</span>
            </div>
          ))}
        </div>
        <PrimaryBtn label="Back to Dashboard" onClick={onBack} icon={Home} />
      </motion.div>
    </div>
  );
}

function QRErrorScreen({ onBack, onRetry }: { onBack: () => void; onRetry: () => void }) {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center bg-background px-6">
      <motion.div initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring" }} className="flex flex-col items-center gap-5 text-center w-full">
        <div className="w-24 h-24 bg-red-50 rounded-full flex items-center justify-center"><XCircle size={52} className="text-red-500" /></div>
        <div>
          <h2 className="text-2xl font-bold text-foreground mb-2">Verification Failed</h2>
          <p className="text-muted-foreground text-sm">The QR code could not be verified. Please check the following:</p>
        </div>
        <div className="bg-red-50 rounded-2xl p-4 w-full text-left space-y-2">
          {[["QR Validity", "❌ Code has expired"], ["Date Match", "✅ Today's date"], ["Time Window", "⚠️ Outside shift hours"], ["GPS Location", "❌ Location mismatch"]].map(([k, v]) => (
            <div key={k} className="flex justify-between text-xs"><span className="text-muted-foreground">{k}</span><span className="font-semibold">{v}</span></div>
          ))}
        </div>
        <div className="flex gap-3 w-full">
          <OutlineBtn label="Cancel" onClick={onBack} />
          <button onClick={onRetry} className="flex-1 bg-primary text-white rounded-2xl py-3.5 text-sm font-semibold">Try Again</button>
        </div>
      </motion.div>
    </div>
  );
}

function ExamDashboard({ onNav, onBack }: { onNav: (s: Screen) => void; onBack: () => void }) {
  const [showAllExams, setShowAllExams] = useState(false);
  return (
    <div className="absolute inset-0 flex flex-col bg-background">
      <AppBar title="Exams & Results" onBack={onBack} right={
        <button onClick={() => onNav("create_exam")} className="flex items-center gap-1.5 bg-primary px-3 py-1.5 rounded-full">
          <Plus size={13} className="text-white" /><span className="text-white text-xs font-semibold">Create</span>
        </button>
      } />
      <div className="flex-1 overflow-y-auto px-4 pt-4 pb-6 space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <StatCard label="This Month's Exams" value="3" sub="2 completed" icon={FileText} iconBg="bg-primary" />
          <StatCard label="Average Score" value="78%" sub="All classes" icon={TrendingUp} iconBg="bg-amber-500" />
          <StatCard label="Students Tested" value={String(students.length)} sub="100% coverage" icon={Users} iconBg="bg-blue-500" />
          <StatCard label="Top Class" value="High Class 1" sub="94% avg score" icon={Award} iconBg="bg-purple-500" />
        </div>

        <div>
          <SectionHeader title="Examinations" action={showAllExams ? "Show less" : "View all"} onAction={() => setShowAllExams(v => !v)} />
          {[{ name: "Monthly Assessment – July", date: "28 Jul 2026", classes: "All classes", status: "completed", avg: "78%" }, { name: "Hifz Progress Test", date: "15 Jul 2026", classes: "High Class 1 & 2", status: "completed", avg: "91%" }, { name: "Tajweed Exam – August", date: "10 Aug 2026", classes: "Para 1–20", status: "upcoming", avg: "–" }, { name: "Monthly Assessment – Aug", date: "25 Aug 2026", classes: "All classes", status: "draft", avg: "–" }].slice(0, showAllExams ? undefined : 3).map((e, i) => (
            <div key={i} onClick={() => onNav("marks_entry")} className="bg-card rounded-2xl p-4 shadow-sm border border-border mb-2 flex gap-3 active:scale-[0.98] transition-transform">
              <div className={`w-10 h-10 rounded-2xl flex items-center justify-center flex-shrink-0 ${e.status === "completed" ? "bg-primary" : e.status === "upcoming" ? "bg-amber-50" : "bg-muted"}`}>
                {e.status === "completed" ? <CheckCircle size={18} className="text-white" /> : e.status === "upcoming" ? <Clock size={18} className="text-amber-600" /> : <Edit2 size={18} className="text-muted-foreground" />}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-foreground text-sm">{e.name}</p>
                <p className="text-xs text-muted-foreground">{e.classes}</p>
                <p className="text-[10px] text-muted-foreground/70">{e.date}</p>
              </div>
              <div className="text-right">
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${e.status === "completed" ? "bg-emerald-50 text-emerald-700" : e.status === "upcoming" ? "bg-amber-50 text-amber-700" : "bg-muted text-muted-foreground"}`}>
                  {e.status === "completed" ? e.avg : e.status}
                </span>
              </div>
            </div>
          ))}
        </div>
        <div>
          <SectionHeader title="Top Students" action="Marksheets" onAction={() => onNav("marksheet")} />
          {students.slice(0, 4).map((s, i) => (
            <div key={s.id} className="bg-card rounded-2xl px-4 py-3 border border-border shadow-sm mb-2 flex items-center gap-3">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 ${i === 0 ? "bg-accent text-foreground" : i === 1 ? "bg-gray-200 text-gray-700" : i === 2 ? "bg-amber-100 text-amber-700" : "bg-muted text-muted-foreground"}`}>#{i + 1}</div>
              <Avatar initials={s.photo} size="sm" />
              <div className="flex-1 min-w-0"><p className="text-sm font-semibold text-foreground">{s.name}</p><p className="text-xs text-muted-foreground">{s.class}</p></div>
              <span className="text-sm font-bold text-primary">{88 - i * 4}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── AUTHENTIC MARKAZ MADRASA ANNUAL RESULT (વાર્ષિક રીઝલ્ટ) ────────────────

export interface MadrasaSubjectMark {
  id: number;
  subject: string;
  totalMarks: number;
  obtainedMarks: number;
}

const defaultMadrasaSubjects: MadrasaSubjectMark[] = [
  { id: 1, subject: "કુરાન મજીદ (નાઝરા / હિફ્ઝ)", totalMarks: 100, obtainedMarks: 94 },
  { id: 2, subject: "તજવીદ અને કિરાઅત", totalMarks: 100, obtainedMarks: 91 },
  { id: 3, subject: "દીનિયાત (અકીદા / ઇસ્લામિક સ્ટડીઝ)", totalMarks: 100, obtainedMarks: 88 },
  { id: 4, subject: "હદીસ શરીફ (મુન્તખબ)", totalMarks: 100, obtainedMarks: 84 },
  { id: 5, subject: "ફિકહ (મસાઈલ)", totalMarks: 100, obtainedMarks: 78 },
  { id: 6, subject: "સીરત-ઉન-નબી (સ.અ.વ.)", totalMarks: 100, obtainedMarks: 82 },
  { id: 7, subject: "અરબી ભાષા અને વ્યાકરણ", totalMarks: 100, obtainedMarks: 73 },
  { id: 8, subject: "ઉર્દૂ અદબ / વાચન", totalMarks: 100, obtainedMarks: 86 },
  { id: 9, subject: "અખલાક અને તરબિયત", totalMarks: 100, obtainedMarks: 95 },
  { id: 10, subject: "દુઆઓ અને સુન્નત અમલ", totalMarks: 100, obtainedMarks: 92 },
];

export const madrasaGradingSystem = [
  { range: "91 થી 100", rangeEn: "91 to 100", darjo: "મિસાલી", darjoEn: "Misali (Exceptional)", grade: "A+", color: "bg-emerald-100 text-emerald-800 border-emerald-300" },
  { range: "81 થી 90", rangeEn: "81 to 90", darjo: "આલા", darjoEn: "Aala (Excellent)", grade: "A", color: "bg-teal-100 text-teal-800 border-teal-300" },
  { range: "71 થી 80", rangeEn: "71 to 80", darjo: "દરમિયાની ઊંચી", darjoEn: "Darmiyani Unchi (Very Good)", grade: "B+", color: "bg-blue-100 text-blue-800 border-blue-300" },
  { range: "61 થી 70", rangeEn: "61 to 70", darjo: "દરમિયાની", darjoEn: "Darmiyani (Good)", grade: "B", color: "bg-cyan-100 text-cyan-800 border-cyan-300" },
  { range: "50 થી 60", rangeEn: "50 to 60", darjo: "અદના", darjoEn: "Adna (Pass / Fair)", grade: "C", color: "bg-amber-100 text-amber-800 border-amber-300" },
  { range: "50 થી નીચે", rangeEn: "Below 50", darjo: "નાપાસ", darjoEn: "Napas (Fail)", grade: "F", color: "bg-red-100 text-red-800 border-red-300" },
];

export function getMadrasaGradeInfo(pct: number) {
  if (pct >= 91) return madrasaGradingSystem[0];
  if (pct >= 81) return madrasaGradingSystem[1];
  if (pct >= 71) return madrasaGradingSystem[2];
  if (pct >= 61) return madrasaGradingSystem[3];
  if (pct >= 50) return madrasaGradingSystem[4];
  return madrasaGradingSystem[5];
}

function MarksheetScreen({ onBack, onNav, canEdit = true }: { onBack: () => void; onNav?: (s: Screen) => void; canEdit?: boolean }) {
  const { language } = useLanguage();
  const [subjects, setSubjects] = useState<MadrasaSubjectMark[]>(defaultMadrasaSubjects);
  const [studentId, setStudentId] = useState<number>(1);
  const [downloading, setDownloading] = useState(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [showEditModal, setShowEditModal] = useState(false);

  // Student header metadata state
  const [studentName, setStudentName] = useState("અહમદ બિલાલ (Ahmed Bilal)");
  const [className, setClassName] = useState("હિફ્ઝ - બેચ A (Hifz)");
  const [teacherName, setTeacherName] = useState("કારી સઈદ અહમદ (Qari Saeed)");
  const [islamicDate, setIslamicDate] = useState("૧૩ રબીઉલ અવ્વલ ૧૪૪૮");
  const [englishDate, setEnglishDate] = useState("04 August 2026");

  // Summary & Attendance stats matching the official paper format
  const [classStrength, setClassStrength] = useState(38);
  const [passRank, setPassRank] = useState(2);
  const [isPassed, setIsPassed] = useState(true);

  // Attendance breakdown
  const [totalTermDays, setTotalTermDays] = useState(150);
  const [studyDays, setStudyDays] = useState(128);
  const [sickLeaves, setSickLeaves] = useState(2);
  const [sundayAbsents, setSundayAbsents] = useState(1);
  const [nonSundayAbsents, setNonSundayAbsents] = useState(2);
  const [termTotalAbsents, setTermTotalAbsents] = useState(5);
  const [yearTotalAbsents, setYearTotalAbsents] = useState(8);
  const [yearTotalDays, setYearTotalDays] = useState(300);
  const [holidays, setHolidays] = useState(44);
  const [yearStudyDays, setYearStudyDays] = useState(248);
  const [remark, setRemark] = useState("માશાઅલ્લાહ, તાલિબે ઇલ્મની પ્રગતિ ઘણી સરસ છે. કુરાન હિફ્ઝ અને તજવીદમાં ઉત્કૃષ્ટ પરિણામ મેળવ્યું છે.");

  const totalMarks = subjects.reduce((a, b) => a + (Number(b.totalMarks) || 0), 0);
  const obtainedMarks = subjects.reduce((a, b) => a + (Number(b.obtainedMarks) || 0), 0);
  const percentage = totalMarks > 0 ? Number(((obtainedMarks / totalMarks) * 100).toFixed(1)) : 0;
  const gradeInfo = getMadrasaGradeInfo(percentage);

  // Check if student failed any subject (< 50)
  const hasFailedSubject = subjects.some(s => s.obtainedMarks < 50);

  const handlePrint = () => {
    setDownloading(true);
    setToastMsg(language === "gu" ? "વાર્ષિક રીઝલ્ટ PDF સફળતાપૂર્વક તૈયાર થયું!" : "Annual Result PDF generated successfully!");
    setTimeout(() => {
      setDownloading(false);
      setTimeout(() => setToastMsg(null), 2500);
    }, 1200);
  };

  return (
    <div className="absolute inset-0 flex flex-col bg-background">
      <AppBar
        title={language === "gu" ? "વાર્ષિક રીઝલ્ટ પત્રક" : "Annual Marksheet Card"}
        onBack={onBack}
        right={
          <div className="flex gap-1.5">
            <button
              onClick={() => setShowEditModal(true)}
              className="p-2 rounded-full bg-primary/10 text-primary active:scale-90"
              title="Edit Marks"
            >
              <Edit2 size={16} />
            </button>
            <button
              onClick={handlePrint}
              disabled={downloading}
              className="p-2 rounded-full bg-muted active:scale-90"
              title="Download PDF"
            >
              {downloading ? (
                <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 0.8, ease: "linear" }} className="w-4 h-4 border-2 border-border border-t-primary rounded-full" />
              ) : (
                <Download size={16} className="text-foreground" />
              )}
            </button>
            <button
              onClick={() => {
                setToastMsg(language === "gu" ? "વાલીના WhatsApp પર રીઝલ્ટ મોકલાયું!" : "Result shared with parent via WhatsApp!");
                setTimeout(() => setToastMsg(null), 2500);
              }}
              className="p-2 rounded-full bg-muted active:scale-90"
              title="Share"
            >
              <Share2 size={16} className="text-foreground" />
            </button>
            <button
              onClick={handlePrint}
              className="p-2 rounded-full bg-muted active:scale-90"
              title="Print"
            >
              <Printer size={16} className="text-foreground" />
            </button>
          </div>
        }
      />

      <div className="flex-1 overflow-y-auto px-3 pt-3 pb-24 space-y-3">
        {/* Toast Alert */}
        <AnimatePresence>
          {toastMsg && (
            <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="bg-emerald-600 text-white font-bold text-xs p-3 rounded-xl flex items-center justify-center gap-2 shadow-lg">
              <CheckCircle size={16} /> {toastMsg}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Quick Student Switcher Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 bg-card p-2.5 rounded-2xl border border-border shadow-xs">
          <div className="flex items-center gap-2 min-w-0 flex-1">
            <span className="text-[10px] font-bold text-muted-foreground uppercase">{language === "gu" ? "તાલિબે ઇલ્મ:" : "Student:"}</span>
            <select
              value={studentId}
              disabled={!canEdit}
              onChange={e => {
                const id = Number(e.target.value);
                setStudentId(id);
                if (id === 1) {
                  setStudentName("અહમદ બિલાલ (Ahmed Bilal)");
                  setClassName("હિફ્ઝ - બેચ A (Hifz)");
                  setPassRank(2);
                } else if (id === 2) {
                  setStudentName("મોહમ્મદ ઝૈદ (Mohammed Zaid)");
                  setClassName("હિફ્ઝ - બેચ A (Hifz)");
                  setPassRank(5);
                } else if (id === 3) {
                  setStudentName("ઝુબૈર ખાન (Zubair Khan)");
                  setClassName("હિફ્ઝ - બેચ B (Hifz)");
                  setPassRank(1);
                } else {
                  setStudentName("હમઝા ફારૂક (Hamza Farooq)");
                  setClassName("હિફ્ઝ - બેચ B (Hifz)");
                  setPassRank(8);
                }
              }}
              className="bg-muted px-2.5 py-1 rounded-xl text-xs font-bold text-foreground border-none outline-none min-w-0 max-w-full truncate"
            >
              <option value={1}>અહમદ બિલાલ (Ahmed Bilal) - H-101</option>
              <option value={2}>મોહમ્મદ ઝૈદ (Mohammed Zaid) - H-102</option>
              <option value={3}>ઝુબૈર ખાન (Zubair Khan) - H-103</option>
              <option value={4}>હમઝા ફારૂક (Hamza Farooq) - H-104</option>
            </select>
          </div>

          {canEdit && (
            <button
              onClick={() => setShowEditModal(true)}
              className="text-[10px] font-bold text-primary bg-primary/10 hover:bg-primary/20 px-2.5 py-1 rounded-lg transition-colors flex items-center gap-1 flex-shrink-0"
            >
              <Edit2 size={11} /> {language === "gu" ? "ગુણ બદલો" : "Enter Marks"}
            </button>
          )}
        </div>

        {/* ══════════ EXACT PHYSICAL RESULT SHEET REPLICA ══════════ */}
        <div className="bg-white text-gray-900 rounded-3xl p-4 shadow-xl border-2 border-gray-800 relative overflow-hidden font-sans">
          {/* Outer Ornamental Frame */}
          <div className="border border-gray-400 rounded-2xl p-3 space-y-3">
            {/* Header: Two Seals + Madrasa Title */}
            <div className="flex items-center justify-between border-b border-gray-300 pb-3">
              {/* Left Star & Crescent Madrasa Emblem */}
              <div className="w-14 h-14 rounded-full border-2 border-emerald-800 bg-emerald-50 flex items-center justify-center p-1 shadow-xs">
                <div className="text-center leading-none">
                  <span className="text-emerald-800 text-xs font-serif font-black block">★</span>
                  <span className="text-[8px] font-black text-emerald-900 font-serif">مدرسة</span>
                </div>
              </div>

              {/* Central Title & Address in Gujarati */}
              <div className="text-center flex-1 px-2">
                <h1 className="text-xl font-black text-gray-900 tracking-wide font-serif leading-tight">
                  મરકઝ મદ્રસા
                </h1>
                <p className="text-[10px] font-bold text-gray-700 mt-0.5">
                  સંચાલક : જામેઆ અરબીયા તાલીમુલ ઇસ્લામ,આણંદ
                </p>
                <p className="text-[9px] text-gray-600">
                  ગુજરાતી ચોક, પોલશન ડેરી રોડ, આણંદ – ૩૮૮૦૦૧, ગુજરાત, ઇન્ડીયા
                </p>

                {/* Badge: વાર્ષિક રીઝલ્ટ */}
                <div className="inline-block mt-1.5">
                  <span className="border border-gray-800 bg-gray-100 text-gray-900 text-xs font-black px-4 py-0.5 rounded-md shadow-xs">
                    વાર્ષિક રીઝલ્ટ
                  </span>
                </div>
              </div>

              {/* Right Star & Seal Emblem */}
              <div className="w-14 h-14 rounded-full border-2 border-emerald-800 bg-emerald-50 flex items-center justify-center p-1 shadow-xs">
                <div className="text-center leading-none">
                  <span className="text-emerald-800 text-xs font-serif font-black block">★</span>
                  <span className="text-[8px] font-black text-emerald-900 font-serif">مركز</span>
                </div>
              </div>
            </div>

            {/* Student Dossier Header Lines */}
            <div className="space-y-1 text-xs border-b border-gray-300 pb-2.5">
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-1 min-w-0">
                  <span className="font-bold whitespace-nowrap">તાલીબે ઇલ્મનું નામ:</span>
                  <span className="border-b border-dotted border-gray-600 flex-1 font-bold text-emerald-900 px-1 truncate">
                    {studentName}
                  </span>
                </div>
                <div className="flex items-center gap-1 min-w-0">
                  <span className="font-bold whitespace-nowrap">ક્લાસ:</span>
                  <span className="border-b border-dotted border-gray-600 flex-1 font-bold text-gray-800 px-1 truncate">
                    {className}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-x-2 gap-y-1 pt-0.5">
                <div className="flex items-center gap-1 col-span-2 min-w-0">
                  <span className="font-bold whitespace-nowrap">ઉસ્તાદનું નામ:</span>
                  <span className="border-b border-dotted border-gray-600 flex-1 font-semibold text-gray-800 px-1 truncate">
                    {teacherName}
                  </span>
                </div>
                <div className="flex items-center gap-1 col-span-1 min-w-0">
                  <span className="font-bold whitespace-nowrap">ઇસ્લામી તા.:</span>
                  <span className="border-b border-dotted border-gray-600 flex-1 font-semibold text-gray-800 px-1 text-center truncate">
                    {islamicDate}
                  </span>
                </div>
                <div className="flex items-center gap-1 col-span-1 min-w-0">
                  <span className="font-bold whitespace-nowrap">અંગ્રેજી તા.:</span>
                  <span className="border-b border-dotted border-gray-600 flex-1 font-semibold text-gray-800 px-1 text-center truncate">
                    {englishDate}
                  </span>
                </div>
              </div>

              {/* Exact Warning / Regulatory Note */}
              <div className="bg-amber-50/70 border border-amber-300/80 rounded-lg p-1.5 mt-1.5">
                <p className="text-[9px] font-bold text-gray-900 leading-tight">
                  <span className="text-red-700">નોંધ:</span> જો તાલીબે ઇલ્મ કોઈ વિષય માં નાપાસ હશે તો તેને કુલ દરજ્જો (મિશાલી આલા વગેરે) આપવામાં નહીં આવે, અને કોઈ મહત્વપૂર્ણ વિષયમાં નાપાસ હશે તો આગળના ક્લાસ માં પણ કરવામાં નહીં આવે. ભલે કુલ ટકા વધારે હોય.
                </p>
              </div>
            </div>

            {/* ─── SIDE-BY-SIDE TABLES: 10 SUBJECTS + 6-TIER GRADING SYSTEM ─── */}
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse border border-gray-800 text-[10px] leading-tight">
                <thead>
                  <tr className="bg-gray-100 text-gray-900 border-b border-gray-800 text-center font-bold">
                    <th className="border border-gray-800 p-1 w-7">ક્રમાંક</th>
                    <th className="border border-gray-800 p-1 text-left min-w-[76px]">વિષય</th>
                    <th className="border border-gray-800 p-0.5 w-9">કુલ ગુણ</th>
                    <th className="border border-gray-800 p-0.5 w-10">મેળવેલ ગુણ</th>
                    {/* Header spanning the right grading table */}
                    <th colSpan={3} className="border border-gray-800 p-1 bg-gray-200 text-center font-black">
                      ગ્રેડિંગ સિસ્ટમ
                    </th>
                  </tr>
                  <tr className="bg-gray-50 text-gray-800 border-b border-gray-800 text-[10px] text-center font-bold">
                    <th colSpan={4} className="border-r border-gray-800"></th>
                    <th className="border border-gray-800 p-0.5 w-10">ટકા રેન્જ</th>
                    <th className="border border-gray-800 p-0.5 w-12">દરજ્જો</th>
                    <th className="border border-gray-800 p-0.5 w-7">ગ્રેડ</th>
                  </tr>
                </thead>
                <tbody>
                  {/* Row 1: Subject 1 + Grading Tier 1 (91 to 100) */}
                  <tr>
                    <td className="border border-gray-800 p-1 text-center font-bold">1</td>
                    <td className="border border-gray-800 p-1 font-medium">{subjects[0]?.subject}</td>
                    <td className="border border-gray-800 p-1 text-center">{subjects[0]?.totalMarks}</td>
                    <td className="border border-gray-800 p-1 text-center font-bold text-emerald-800">{subjects[0]?.obtainedMarks}</td>
                    <td rowSpan={2} className="border border-gray-800 p-1 text-center font-bold bg-emerald-50/50">91 થી 100</td>
                    <td rowSpan={2} className="border border-gray-800 p-1 text-center font-black bg-emerald-50/50">મિસાલી</td>
                    <td rowSpan={2} className="border border-gray-800 p-1 text-center font-black text-emerald-800 bg-emerald-50/50">A+</td>
                  </tr>

                  {/* Row 2: Subject 2 */}
                  <tr>
                    <td className="border border-gray-800 p-1 text-center font-bold">2</td>
                    <td className="border border-gray-800 p-1 font-medium">{subjects[1]?.subject}</td>
                    <td className="border border-gray-800 p-1 text-center">{subjects[1]?.totalMarks}</td>
                    <td className="border border-gray-800 p-1 text-center font-bold text-emerald-800">{subjects[1]?.obtainedMarks}</td>
                  </tr>

                  {/* Row 3: Subject 3 + Grading Tier 2 (81 to 90) */}
                  <tr>
                    <td className="border border-gray-800 p-1 text-center font-bold">3</td>
                    <td className="border border-gray-800 p-1 font-medium">{subjects[2]?.subject}</td>
                    <td className="border border-gray-800 p-1 text-center">{subjects[2]?.totalMarks}</td>
                    <td className="border border-gray-800 p-1 text-center font-bold text-emerald-800">{subjects[2]?.obtainedMarks}</td>
                    <td rowSpan={2} className="border border-gray-800 p-1 text-center font-bold bg-teal-50/50">81 થી 90</td>
                    <td rowSpan={2} className="border border-gray-800 p-1 text-center font-black bg-teal-50/50">આલા</td>
                    <td rowSpan={2} className="border border-gray-800 p-1 text-center font-black text-teal-800 bg-teal-50/50">A</td>
                  </tr>

                  {/* Row 4: Subject 4 */}
                  <tr>
                    <td className="border border-gray-800 p-1 text-center font-bold">4</td>
                    <td className="border border-gray-800 p-1 font-medium">{subjects[3]?.subject}</td>
                    <td className="border border-gray-800 p-1 text-center">{subjects[3]?.totalMarks}</td>
                    <td className="border border-gray-800 p-1 text-center font-bold text-emerald-800">{subjects[3]?.obtainedMarks}</td>
                  </tr>

                  {/* Row 5: Subject 5 + Grading Tier 3 (71 to 80) */}
                  <tr>
                    <td className="border border-gray-800 p-1 text-center font-bold">5</td>
                    <td className="border border-gray-800 p-1 font-medium">{subjects[4]?.subject}</td>
                    <td className="border border-gray-800 p-1 text-center">{subjects[4]?.totalMarks}</td>
                    <td className="border border-gray-800 p-1 text-center font-bold text-emerald-800">{subjects[4]?.obtainedMarks}</td>
                    <td rowSpan={2} className="border border-gray-800 p-1 text-center font-bold bg-blue-50/50">71 થી 80</td>
                    <td rowSpan={2} className="border border-gray-800 p-1 text-center font-black bg-blue-50/50">દરમિયાની ઊંચી</td>
                    <td rowSpan={2} className="border border-gray-800 p-1 text-center font-black text-blue-800 bg-blue-50/50">B+</td>
                  </tr>

                  {/* Row 6: Subject 6 */}
                  <tr>
                    <td className="border border-gray-800 p-1 text-center font-bold">6</td>
                    <td className="border border-gray-800 p-1 font-medium">{subjects[5]?.subject}</td>
                    <td className="border border-gray-800 p-1 text-center">{subjects[5]?.totalMarks}</td>
                    <td className="border border-gray-800 p-1 text-center font-bold text-emerald-800">{subjects[5]?.obtainedMarks}</td>
                  </tr>

                  {/* Row 7: Subject 7 + Grading Tier 4 (61 to 70) */}
                  <tr>
                    <td className="border border-gray-800 p-1 text-center font-bold">7</td>
                    <td className="border border-gray-800 p-1 font-medium">{subjects[6]?.subject}</td>
                    <td className="border border-gray-800 p-1 text-center">{subjects[6]?.totalMarks}</td>
                    <td className="border border-gray-800 p-1 text-center font-bold text-emerald-800">{subjects[6]?.obtainedMarks}</td>
                    <td rowSpan={2} className="border border-gray-800 p-1 text-center font-bold bg-cyan-50/50">61 થી 70</td>
                    <td rowSpan={2} className="border border-gray-800 p-1 text-center font-black bg-cyan-50/50">દરમિયાની</td>
                    <td rowSpan={2} className="border border-gray-800 p-1 text-center font-black text-cyan-800 bg-cyan-50/50">B</td>
                  </tr>

                  {/* Row 8: Subject 8 */}
                  <tr>
                    <td className="border border-gray-800 p-1 text-center font-bold">8</td>
                    <td className="border border-gray-800 p-1 font-medium">{subjects[7]?.subject}</td>
                    <td className="border border-gray-800 p-1 text-center">{subjects[7]?.totalMarks}</td>
                    <td className="border border-gray-800 p-1 text-center font-bold text-emerald-800">{subjects[7]?.obtainedMarks}</td>
                  </tr>

                  {/* Row 9: Subject 9 + Grading Tier 5 (50 to 60) */}
                  <tr>
                    <td className="border border-gray-800 p-1 text-center font-bold">9</td>
                    <td className="border border-gray-800 p-1 font-medium">{subjects[8]?.subject}</td>
                    <td className="border border-gray-800 p-1 text-center">{subjects[8]?.totalMarks}</td>
                    <td className="border border-gray-800 p-1 text-center font-bold text-emerald-800">{subjects[8]?.obtainedMarks}</td>
                    <td className="border border-gray-800 p-1 text-center font-bold bg-amber-50/50">50 થી 60</td>
                    <td className="border border-gray-800 p-1 text-center font-black bg-amber-50/50">અદના</td>
                    <td className="border border-gray-800 p-1 text-center font-black text-amber-800 bg-amber-50/50">C</td>
                  </tr>

                  {/* Row 10: Subject 10 + Grading Tier 6 (Below 50 / નાપાસ) */}
                  <tr>
                    <td className="border border-gray-800 p-1 text-center font-bold">10</td>
                    <td className="border border-gray-800 p-1 font-medium">{subjects[9]?.subject}</td>
                    <td className="border border-gray-800 p-1 text-center">{subjects[9]?.totalMarks}</td>
                    <td className="border border-gray-800 p-1 text-center font-bold text-emerald-800">{subjects[9]?.obtainedMarks}</td>
                    <td className="border border-gray-800 p-1 text-center font-bold bg-red-50/50">50 થી નીચે</td>
                    <td className="border border-gray-800 p-1 text-center font-black bg-red-50/50 text-red-700">નાપાસ</td>
                    <td className="border border-gray-800 p-1 text-center font-black text-red-700 bg-red-50/50">F</td>
                  </tr>

                  {/* Total Row */}
                  <tr className="bg-gray-100 font-black border-t-2 border-gray-800">
                    <td colSpan={2} className="border border-gray-800 p-1.5 text-right uppercase">કુલ ગુણ :</td>
                    <td className="border border-gray-800 p-1.5 text-center">{totalMarks}</td>
                    <td className="border border-gray-800 p-1.5 text-center text-primary text-xs">{obtainedMarks}</td>
                    <td colSpan={3} className="border border-gray-800 p-1.5 text-center bg-gray-100">
                      <span className="font-bold text-gray-700">ટકા : </span>
                      <span className="text-primary font-black text-xs">{percentage}%</span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Overall Performance Line */}
            <div className="flex flex-wrap items-center justify-between gap-1 text-xs border-b border-gray-300 pb-2 pt-1 font-bold">
              <div>
                <span>ક્લાસની કુલ સંખ્યા : </span>
                <span className="border-b border-dotted border-gray-700 px-1.5 font-bold">{classStrength}</span>
              </div>
              <div>
                <span>પાસ નં. : </span>
                <span className="border-b border-dotted border-gray-700 px-1.5 font-bold">{passRank}</span>
              </div>
              <div>
                <span>ટકા : </span>
                <span className="border-b border-dotted border-gray-700 px-1.5 text-primary font-black">{percentage}%</span>
              </div>
              <div>
                <span>ગ્રેડ : </span>
                <span className="border-b border-dotted border-gray-700 px-1.5 text-primary font-black">
                  {gradeInfo.grade} ({gradeInfo.darjo})
                </span>
              </div>
              <div className="flex items-center gap-1">
                <span className={`px-2 py-0.5 rounded text-[10px] font-black ${hasFailedSubject ? "bg-red-200 text-red-900" : "bg-emerald-200 text-emerald-900"}`}>
                  {hasFailedSubject ? "નાપાસ (Fail)" : "પાસ (PASS) ✓"}
                </span>
              </div>
            </div>

            {/* Attendance Details Section (હાજરીની વિગતો) */}
            <div className="space-y-1 text-[10px] border-b border-gray-300 pb-2">
              <p className="font-black text-gray-900 underline text-[11px]">હાજરીની વિગતો :-</p>
              
              <div className="grid grid-cols-3 gap-1">
                <div>
                  <span>છ માસિક થી વાર્ષિક સુધી કુલ દિવસો: </span>
                  <span className="border-b border-dotted border-gray-600 px-1 font-bold">{totalTermDays}</span>
                </div>
                <div>
                  <span>પઢાઈના દિવસો: </span>
                  <span className="border-b border-dotted border-gray-600 px-1 font-bold">{studyDays}</span>
                </div>
                <div>
                  <span>બીમારીના કારણે ગેરહાજરી: </span>
                  <span className="border-b border-dotted border-gray-600 px-1 font-bold">{sickLeaves}</span>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-1 pt-0.5">
                <div>
                  <span>રવીવારની ગેરહાજરી: </span>
                  <span className="border-b border-dotted border-gray-600 px-1 font-bold">{sundayAbsents}</span>
                </div>
                <div>
                  <span>રવિવાર વગરની ગેરહાજરી: </span>
                  <span className="border-b border-dotted border-gray-600 px-1 font-bold">{nonSundayAbsents}</span>
                </div>
                <div>
                  <span>છમાસિક થી વાર્ષિક કુલ ગેરહાજરી: </span>
                  <span className="border-b border-dotted border-gray-600 px-1 font-bold text-red-700">{termTotalAbsents}</span>
                </div>
              </div>

              <div className="grid grid-cols-4 gap-1 pt-0.5">
                <div>
                  <span>વર્ષની કુલ ગેરહાજરી: </span>
                  <span className="border-b border-dotted border-gray-600 px-1 font-bold">{yearTotalAbsents}</span>
                </div>
                <div>
                  <span>વર્ષના કુલ દિવસ: </span>
                  <span className="border-b border-dotted border-gray-600 px-1 font-bold">{yearTotalDays}</span>
                </div>
                <div>
                  <span>રજાઓ: </span>
                  <span className="border-b border-dotted border-gray-600 px-1 font-bold">{holidays}</span>
                </div>
                <div>
                  <span>વાર્ષિક પઢાઈના દિવસ: </span>
                  <span className="border-b border-dotted border-gray-600 px-1 font-bold">{yearStudyDays}</span>
                </div>
              </div>
            </div>

            {/* Teacher Remarks & Signatures */}
            <div className="space-y-2 text-xs pt-1">
              <div>
                <span className="font-black">ઉસ્તાદની નોંધ / Remark: </span>
                <span className="border-b border-dotted border-gray-600 px-1 text-gray-800 font-medium italic">
                  {remark}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-3 text-center">
                <div>
                  <div className="h-7 border-b border-gray-700 flex items-end justify-center pb-0.5 font-serif font-bold text-emerald-800 text-xs">
                    કારી સઈદ અહમદ (Qari Saeed)
                  </div>
                  <p className="font-bold text-[10px] text-gray-800 mt-1">ઉસ્તાદની સહી</p>
                </div>

                <div>
                  <div className="h-7 border-b border-gray-700 flex items-end justify-center pb-0.5 font-serif font-bold text-gray-700 text-xs">
                    વાલી સહી / સંમતિ
                  </div>
                  <p className="font-bold text-[10px] text-gray-800 mt-1">વાલીની સહી</p>
                </div>
              </div>

              {/* Bottom Rule Footer */}
              <div className="bg-gray-100 p-1.5 rounded text-center border border-gray-300 text-[9px] font-bold text-gray-800 mt-2">
                રીઝલ્ટમાં બિમારીની ગેરહાજરી ગણવામાં આવતી નથી, પરંતુ હાજરીનું વાર્ષિક ઇનામ આપવામાં આવતુ નથી.
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ─── MODAL: ENTER / EDIT MARKS ────────────────────────────────────── */}
      {showEditModal && (
        <div className="absolute inset-0 z-50 bg-black/70 backdrop-blur-xs flex flex-col justify-end animate-in fade-in duration-200">
          <div className="bg-background rounded-t-[32px] p-5 border-t border-border shadow-2xl max-h-[92%] flex flex-col">
            <div className="w-10 h-1 bg-muted-foreground/30 rounded-full mx-auto mb-3" />

            <div className="flex items-center justify-between pb-3 border-b border-border">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-primary text-white flex items-center justify-center font-bold text-xs">
                  <Award size={16} />
                </div>
                <div>
                  <h3 className="font-bold text-sm text-foreground">
                    {language === "gu" ? "વિષયવાર ગુણ દાખલ કરો" : "Enter Subject Marks"}
                  </h3>
                  <p className="text-[10px] text-muted-foreground">{studentName}</p>
                </div>
              </div>
              <button onClick={() => setShowEditModal(false)} className="p-1.5 rounded-full bg-muted">
                <X size={17} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto py-3 space-y-2.5 text-xs">
              {subjects.map((sub, idx) => (
                <div key={sub.id} className="flex items-center justify-between gap-2 p-2.5 bg-card rounded-xl border border-border">
                  <div className="flex-1">
                    <p className="font-bold text-foreground text-xs">{idx + 1}. {sub.subject}</p>
                    <span className="text-[10px] text-muted-foreground">કુલ ગુણ: {sub.totalMarks}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-[10px] font-bold text-muted-foreground">મેળવેલ:</span>
                    <input
                      type="number"
                      max={sub.totalMarks}
                      min={0}
                      value={sub.obtainedMarks}
                      onChange={e => {
                        const val = Number(e.target.value);
                        setSubjects(prev => prev.map(s => s.id === sub.id ? { ...s, obtainedMarks: val } : s));
                      }}
                      className="w-14 bg-muted text-foreground font-black text-center py-1.5 rounded-lg border border-border focus:border-primary outline-none text-xs"
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <PrimaryBtn
                label={language === "gu" ? "રીઝલ્ટમાં ગુણ સાચવો" : "Save & Update Result Card"}
                onClick={() => {
                  setShowEditModal(false);
                  setToastMsg(language === "gu" ? "ગુણ સફળતાપૂર્વક અપડેટ થયા!" : "Marks updated successfully!");
                  setTimeout(() => setToastMsg(null), 2500);
                }}
                icon={CheckCircle}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function MarksEntryScreen({ onBack, onNav }: { onBack: () => void; onNav: (s: Screen) => void }) {
  const { language } = useLanguage();
  const [selectedStudentId, setSelectedStudentId] = useState<number>(1);
  const [subjectsData, setSubjectsData] = useState<Record<number, MadrasaSubjectMark[]>>({
    1: [...defaultMadrasaSubjects],
    2: defaultMadrasaSubjects.map(s => ({ ...s, obtainedMarks: Math.max(50, s.obtainedMarks - 8) })),
    3: defaultMadrasaSubjects.map(s => ({ ...s, obtainedMarks: Math.min(100, s.obtainedMarks + 4) })),
    4: defaultMadrasaSubjects.map(s => ({ ...s, obtainedMarks: Math.max(45, s.obtainedMarks - 14) })),
  });
  const [toast, setToast] = useState<string | null>(null);

  const currentMarks = subjectsData[selectedStudentId] || defaultMadrasaSubjects;
  const currentTotal = currentMarks.reduce((a, b) => a + (Number(b.totalMarks) || 0), 0);
  const currentObtained = currentMarks.reduce((a, b) => a + (Number(b.obtainedMarks) || 0), 0);
  const currentPct = currentTotal > 0 ? Number(((currentObtained / currentTotal) * 100).toFixed(1)) : 0;
  const currentGrade = getMadrasaGradeInfo(currentPct);

  const updateMark = (subId: number, val: number) => {
    setSubjectsData(prev => ({
      ...prev,
      [selectedStudentId]: (prev[selectedStudentId] || defaultMadrasaSubjects).map(s =>
        s.id === subId ? { ...s, obtainedMarks: Math.max(0, Math.min(s.totalMarks, val)) } : s
      )
    }));
  };

  const handleSaveAll = () => {
    setToast(language === "gu" ? "બધા ગુણ સફળતાપૂર્વક સાચવી લેવાયા!" : "All Marks & Grading Saved Successfully!");
    setTimeout(() => {
      setToast(null);
      onNav("marksheet");
    }, 1500);
  };

  return (
    <div className="absolute inset-0 flex flex-col bg-background">
      <AppBar
        title={language === "gu" ? "વાર્ષિક પરીક્ષા ગુણ એન્ટ્રી" : "Annual Marks Entry & Grading"}
        onBack={onBack}
        right={
          <button
            onClick={() => onNav("marksheet")}
            className="flex items-center gap-1 bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-bold"
          >
            <Printer size={13} /> {language === "gu" ? "રીઝલ્ટ" : "Result"}
          </button>
        }
      />

      <div className="flex-1 overflow-y-auto px-4 pt-3 pb-24 space-y-3.5">
        {/* Toast Alert */}
        <AnimatePresence>
          {toast && (
            <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="bg-emerald-600 text-white font-bold text-xs p-3 rounded-xl flex items-center justify-center gap-2 shadow-lg">
              <CheckCircle size={16} /> {toast}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Exam Title Card */}
        <div className="bg-primary text-white rounded-2xl p-4 shadow-sm relative overflow-hidden">
          <div className="flex justify-between items-start">
            <div>
              <span className="text-[10px] font-black uppercase tracking-wider text-amber-300 block">
                {language === "gu" ? "મરકઝ મક્તબ · વાર્ષિક મૂલ્યાંકન" : "MARKAZ MAKTAB · ANNUAL EVALUATION"}
              </span>
              <h2 className="text-lg font-black text-white mt-0.5">
                {language === "gu" ? "વાર્ષિક પરીક્ષા ગુણ પત્રક (2026)" : "Annual Examination Marks Entry"}
              </h2>
              <p className="text-white/70 text-xs">
                {language === "gu" ? "૧૦ વિષયો અને ૬-સ્તરીય મદ્રસા ગ્રેડિંગ સિસ્ટમ" : "10 Subjects & 6-Tier Madrasa Grading System"}
              </p>
            </div>
            <span className="bg-white/20 text-white text-[10px] font-bold px-2.5 py-1 rounded-full">
              Session 2026
            </span>
          </div>
        </div>

        {/* Student Selector Carousel */}
        <div>
          <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider block mb-1.5">
            {language === "gu" ? "તાલિબે ઇલ્મ પસંદ કરો (વિદ્યાર્થી):" : "Select Student for Marks Entry:"}
          </span>
          <div className="flex gap-2 overflow-x-auto pb-1">
            {[
              { id: 1, name: "અહમદ બિલાલ (Ahmed Bilal)", roll: "H-101", initial: "AB" },
              { id: 2, name: "મોહમ્મદ ઝૈદ (Mohammed Zaid)", roll: "H-102", initial: "MZ" },
              { id: 3, name: "ઝુબૈર ખાન (Zubair Khan)", roll: "H-103", initial: "ZK" },
              { id: 4, name: "હમઝા ફારૂક (Hamza Farooq)", roll: "H-104", initial: "HF" },
            ].map(s => {
              const active = s.id === selectedStudentId;
              return (
                <button
                  key={s.id}
                  onClick={() => setSelectedStudentId(s.id)}
                  className={`flex items-center gap-2 px-3 py-2 rounded-2xl border transition-all flex-shrink-0 text-left ${
                    active
                      ? "bg-primary text-white border-primary shadow-sm"
                      : "bg-card text-foreground border-border hover:bg-muted"
                  }`}
                >
                  <div className={`w-8 h-8 rounded-xl flex items-center justify-center font-bold text-xs ${active ? "bg-white/20 text-white" : "bg-primary/10 text-primary"}`}>
                    {s.initial}
                  </div>
                  <div>
                    <p className="text-xs font-bold leading-tight truncate max-w-[120px]">{s.name.split(" ")[0]}</p>
                    <p className={`text-[10px] ${active ? "text-white/80" : "text-muted-foreground"}`}>{s.roll}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Live Score & Instant Grade Calculation Card */}
        <div className="bg-card rounded-2xl p-3.5 border border-border shadow-sm flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold text-muted-foreground uppercase block">
              {language === "gu" ? "કુલ મેળવેલ ગુણ / ટકા" : "Obtained Marks / Pct"}
            </span>
            <p className="text-lg font-black text-foreground">
              {currentObtained} <span className="text-xs font-normal text-muted-foreground">/ {currentTotal}</span>
              <span className="text-primary text-sm ml-2">({currentPct}%)</span>
            </p>
          </div>
          <div className="text-right">
            <span className="text-[10px] font-bold text-muted-foreground uppercase block">
              {language === "gu" ? "હાલનો દરજ્જો" : "Current Rank & Grade"}
            </span>
            <span className={`inline-block text-xs font-black px-2.5 py-1 rounded-full border ${currentGrade.color}`}>
              {currentGrade.grade} • {language === "gu" ? currentGrade.darjo : currentGrade.darjoEn}
            </span>
          </div>
        </div>

        {/* 10 Subjects Input Table */}
        <div className="bg-card rounded-2xl border border-border shadow-sm overflow-hidden">
          <div className="bg-muted px-3 py-2 border-b border-border flex justify-between items-center text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
            <span>વિષય (Subject Name)</span>
            <div className="flex gap-4 pr-1">
              <span>કુલ</span>
              <span>મેળવેલ</span>
            </div>
          </div>

          <div className="divide-y divide-border/60">
            {currentMarks.map((sub, idx) => {
              const isFail = sub.obtainedMarks < 50;
              return (
                <div key={sub.id} className="flex items-center justify-between p-2.5 hover:bg-muted/20 transition-colors">
                  <div className="flex items-center gap-2 flex-1 min-w-0 pr-2">
                    <span className="w-5 h-5 rounded-lg bg-muted text-foreground flex items-center justify-center font-bold text-[10px] flex-shrink-0">
                      {idx + 1}
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-foreground truncate">{sub.subject}</p>
                      {isFail && (
                        <span className="text-[9px] font-bold text-red-600 bg-red-50 dark:bg-red-950/40 px-1.5 py-0.2 rounded">
                          {language === "gu" ? "નાપાસ (<50)" : "Fail (<50)"}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="text-xs text-muted-foreground font-semibold w-8 text-center">{sub.totalMarks}</span>
                    <input
                      type="number"
                      max={sub.totalMarks}
                      min={0}
                      value={sub.obtainedMarks}
                      onChange={e => updateMark(sub.id, Number(e.target.value))}
                      className={`w-14 text-center font-black text-xs py-1.5 rounded-xl border outline-none transition-colors ${
                        isFail
                          ? "bg-red-50 text-red-700 border-red-300 dark:bg-red-950/50"
                          : "bg-input-background text-foreground border-border focus:border-primary"
                      }`}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Grading Scale Reference Box */}
        <div className="bg-card rounded-2xl p-3 border border-border shadow-xs space-y-2">
          <p className="text-[10px] font-black text-foreground uppercase tracking-wider flex items-center gap-1">
            <Info size={13} className="text-primary" />
            {language === "gu" ? "મદ્રસા ૬-સ્તરીય ગ્રેડિંગ માપદંડ (Reference):" : "Madrasa 6-Tier Grading Scale:"}
          </p>
          <div className="grid grid-cols-3 gap-1.5 text-[10px]">
            {madrasaGradingSystem.map(g => (
              <div key={g.grade} className={`p-1.5 rounded-lg border text-center font-bold ${g.color}`}>
                <span className="block text-xs font-black">{g.grade} ({g.range})</span>
                <span className="text-[9px] font-semibold">{language === "gu" ? g.darjo : g.darjoEn}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-2 pt-1">
          <PrimaryBtn
            label={language === "gu" ? "બધા ગુણ સાચવો અને રીઝલ્ટ જુઓ" : "Save All Marks & View Result"}
            onClick={handleSaveAll}
            icon={CheckCircle}
          />
          <OutlineBtn
            label={language === "gu" ? "વાર્ષિક રીઝલ્ટ પત્રક (Physical Card) જુઓ" : "View Physical Result Card"}
            onClick={() => onNav("marksheet")}
            icon={FileText}
          />
        </div>
      </div>
    </div>
  );
}


// ─── MADRASA ACADEMIC CALENDAR ───────────────────────────────────────────────

function AcademicCalendarScreen({ onBack, onNav }: { onBack: () => void; onNav: (s: Screen) => void }) {
  const { t, language } = useLanguage();

  // Dynamic Categories with localStorage persistence
  const [categories, setCategories] = useState<CustomEventCategory[]>(() => {
    try {
      const saved = localStorage.getItem("markaz_calendar_categories");
      if (saved) return JSON.parse(saved);
    } catch (e) {}
    return initialCalendarCategories;
  });

  // Events with localStorage persistence
  const [events, setEvents] = useState<CalendarEvent[]>(() => {
    try {
      const saved = localStorage.getItem("markaz_calendar_events");
      if (saved) return JSON.parse(saved);
    } catch (e) {}
    return initialAcademicCalendarData;
  });

  const [viewMode, setViewMode] = useState<"calendar" | "timeline">("timeline");
  const [selectedMonth, setSelectedMonth] = useState("August 2026");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedDate, setSelectedDate] = useState<number | null>(15);
  const [showAddEventModal, setShowAddEventModal] = useState(false);
  const [showCategoryModal, setShowCategoryModal] = useState(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  // New Category Creation State (Admin)
  const [newCatName, setNewCatName] = useState("");
  const [newCatNameGu, setNewCatNameGu] = useState("");
  const [newCatIsHoliday, setNewCatIsHoliday] = useState(true);
  const [newCatColorId, setNewCatColorId] = useState("rose");

  // New Event State
  const [newTitle, setNewTitle] = useState("");
  const [newDate, setNewDate] = useState("10 Sep 2026");
  const [newCategory, setNewCategory] = useState<string>("General Holidays");
  const [newDesc, setNewDesc] = useState("");
  const [newLoc, setNewLoc] = useState("Main Campus");

  const months = ["August 2026", "September 2026", "October 2026", "November 2026", "All Year"];

  // Helper to persist categories
  const saveCategories = (cats: CustomEventCategory[]) => {
    setCategories(cats);
    try {
      localStorage.setItem("markaz_calendar_categories", JSON.stringify(cats));
    } catch (e) {}
  };

  // Helper to persist events
  const saveEvents = (evs: CalendarEvent[]) => {
    setEvents(evs);
    try {
      localStorage.setItem("markaz_calendar_events", JSON.stringify(evs));
    } catch (e) {}
  };

  const handleCreateCategory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCatName.trim()) return;

    // Check if name already exists
    if (categories.some(c => c.name.toLowerCase() === newCatName.trim().toLowerCase())) {
      setToastMsg(language === "gu" ? "આ કેટેગરી પહેલેથી જ હાજર છે!" : "Category already exists!");
      setTimeout(() => setToastMsg(null), 2000);
      return;
    }

    const palette = categoryColorPalettes.find(p => p.id === newCatColorId) || categoryColorPalettes[0];
    const newCat: CustomEventCategory = {
      id: "cat_custom_" + Date.now(),
      name: newCatName.trim(),
      nameGu: newCatNameGu.trim() || newCatName.trim(),
      isHoliday: newCatIsHoliday,
      colorId: newCatColorId,
      badgeColor: palette.badge,
      colorDot: palette.dot,
      isDefault: false,
    };

    const updated = [...categories, newCat];
    saveCategories(updated);
    setNewCategory(newCat.name);
    setNewCatName("");
    setNewCatNameGu("");
    setToastMsg(
      language === "gu"
        ? `નવી કેટેગરી "${newCat.nameGu || newCat.name}" સફળતાપૂર્વક ઉમેરાઈ!`
        : `Category "${newCat.name}" created successfully!`
    );
    setTimeout(() => setToastMsg(null), 2500);
  };

  const handleDeleteCategory = (catId: string, catName: string) => {
    if (categories.length <= 1) return;
    const updated = categories.filter(c => c.id !== catId);
    saveCategories(updated);
    if (selectedCategory === catName) setSelectedCategory("All");
    if (newCategory === catName) setNewCategory(updated[0]?.name || "General Holidays");
    setToastMsg(
      language === "gu"
        ? `કેટેગરી "${catName}" હટાવી દેવામાં આવી.`
        : `Category "${catName}" removed.`
    );
    setTimeout(() => setToastMsg(null), 2500);
  };

  const filteredEvents = events.filter(e => {
    const matchMonth = selectedMonth === "All Year" || e.month === selectedMonth;
    let matchCat = true;
    if (selectedCategory === "All") {
      matchCat = true;
    } else if (selectedCategory === "__ALL_HOLIDAYS__") {
      const holidayCatNames = categories.filter(c => c.isHoliday).map(c => c.name);
      matchCat = holidayCatNames.includes(e.category) || e.category === "Holidays" || e.category.toLowerCase().includes("holiday");
    } else {
      matchCat = e.category === selectedCategory || (selectedCategory === "General Holidays" && e.category === "Holidays");
    }
    return matchMonth && matchCat;
  });

  const handleAddEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    const matchedCat = categories.find(c => c.name === newCategory);
    const badgeColor = matchedCat
      ? matchedCat.badgeColor
      : newCategory.toLowerCase().includes("holiday")
      ? "bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/40 dark:text-rose-300 dark:border-rose-800"
      : "bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950/40 dark:text-blue-300 dark:border-blue-800";

    const newEv: CalendarEvent = {
      id: Date.now(),
      title: newTitle.trim(),
      date: newDate,
      day: "Mon",
      month: selectedMonth === "All Year" ? "August 2026" : selectedMonth,
      category: newCategory,
      description: newDesc.trim() || (language === "gu" ? "મદરેસા શૈક્ષણિક કાર્યક્રમ." : "Madrasa scheduled program."),
      location: newLoc.trim() || (language === "gu" ? "મુખ્ય પરિસર" : "Main Campus"),
      badgeColor,
    };

    saveEvents([newEv, ...events]);
    setNewTitle("");
    setNewDesc("");
    setShowAddEventModal(false);
    setToastMsg(language === "gu" ? "નવો કાર્યક્રમ કેલેન્ડરમાં ઉમેરાયો!" : "New event added to calendar!");
    setTimeout(() => setToastMsg(null), 2200);
  };

  // 31 days for current month grid
  const daysInMonth = Array.from({ length: 31 }, (_, i) => i + 1);

  const selectedColorPalette = categoryColorPalettes.find(p => p.id === newCatColorId) || categoryColorPalettes[0];
  const holidayCategoriesCount = categories.filter(c => c.isHoliday).length;
  const eventCategoriesCount = categories.filter(c => !c.isHoliday).length;

  return (
    <div className="absolute inset-0 flex flex-col bg-background">
      <AppBar
        title={language === "gu" ? "શૈક્ષણિક કેલેન્ડર" : "Academic Calendar"}
        onBack={onBack}
        right={
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setViewMode(v => v === "timeline" ? "calendar" : "timeline")}
              className="p-2 rounded-full bg-muted text-foreground active:scale-95 transition-transform"
              title="Toggle View"
            >
              {viewMode === "timeline" ? <Calendar size={17} /> : <List size={17} />}
            </button>
            <button
              onClick={() => setShowCategoryModal(true)}
              className="p-2 rounded-full bg-muted text-foreground active:scale-95 transition-transform relative"
              title="Manage Categories"
            >
              <Tag size={17} className="text-primary" />
              {categories.some(c => !c.isDefault) && (
                <span className="absolute 1 top-1 right-1 w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
              )}
            </button>
            <button
              onClick={() => setShowAddEventModal(true)}
              className="w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center active:scale-95 shadow-sm transition-transform"
              title="Add Event"
            >
              <Plus size={18} />
            </button>
          </div>
        }
      />

      <div className="flex-1 overflow-y-auto px-4 pt-3 pb-24 space-y-3.5">
        {/* Toast Alert */}
        <AnimatePresence>
          {toastMsg && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="bg-emerald-600 text-white font-bold text-xs p-3 rounded-xl flex items-center justify-center gap-2 shadow-lg"
            >
              <CheckCircle size={16} /> {toastMsg}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Academic Calendar Header Card */}
        <div className="bg-gradient-to-r from-emerald-700 via-primary to-emerald-800 rounded-3xl p-4 text-white shadow-xl relative overflow-hidden">
          <div className="flex items-start justify-between mb-2">
            <div>
              <span className="text-[10px] font-black uppercase tracking-widest text-amber-300">
                {language === "gu" ? "મદરેસા કેલેન્ડર · સત્ર 2026–2027" : "MADRASA CALENDAR · 2026–2027"}
              </span>
              <h2 className="text-xl font-black text-white mt-0.5">
                {t(selectedMonth)}
              </h2>
            </div>
            <div className="w-10 h-10 rounded-2xl bg-white/15 border border-white/20 flex items-center justify-center text-amber-300">
              <Calendar size={20} />
            </div>
          </div>
          <p className="text-xs text-white/70">
            {language === "gu"
              ? "પરીક્ષાઓ, ઇસ્લામિક તહેવારો, રજાઓ અને મદરેસા કાર્યક્રમોનું સત્તાવાર સમયપત્રક"
              : "Official schedule for exams, Islamic holidays, and campus events"}
          </p>

          <div className="mt-3 flex items-center justify-between text-xs pt-3 border-t border-white/15">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-amber-400" />
              <span className="text-[11px] font-medium text-white/80">
                {filteredEvents.length} {language === "gu" ? "કાર્યક્રમો નોંધાયેલ" : "Events Scheduled"}
              </span>
            </div>
            <span className="text-[10px] font-bold bg-white/15 px-2.5 py-0.5 rounded-full">
              {getIslamicDate()}
            </span>
          </div>
        </div>

        {/* Admin Quick Action: Custom Holiday & Event Categories Bar */}
        <div className="bg-card rounded-2xl p-3 border border-border/80 shadow-xs flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0 text-primary">
              <Tag size={16} />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-bold text-foreground truncate">
                {language === "gu" ? "કસ્ટમ રજા કેટેગરીઝ" : "Custom Holiday Categories"}
              </p>
              <p className="text-[10px] text-muted-foreground truncate">
                {holidayCategoriesCount} {language === "gu" ? "રજાઓની કેટેગરી" : "Holiday types"} · {eventCategoriesCount} {language === "gu" ? "કાર્યક્રમ કેટેગરી" : "Event types"}
              </p>
            </div>
          </div>
          <button
            onClick={() => setShowCategoryModal(true)}
            className="flex items-center gap-1 text-[11px] font-bold px-3 py-1.5 rounded-xl bg-primary text-white shadow-xs active:scale-95 transition-transform flex-shrink-0"
          >
            <Plus size={13} />
            <span>{language === "gu" ? "કેટેગરી બનાવો" : "Manage / Add"}</span>
          </button>
        </div>

        {/* Month Selector Pills */}
        <div className="flex gap-1.5 overflow-x-auto pb-0.5 scrollbar-none">
          {months.map(m => (
            <Chip key={m} label={m} active={selectedMonth === m} onClick={() => setSelectedMonth(m)} />
          ))}
        </div>

        {/* Dynamic Category Filters (including All Holidays & Custom Categories) */}
        <div className="flex gap-1.5 overflow-x-auto pb-1 items-center scrollbar-none">
          <Chip label="All" active={selectedCategory === "All"} onClick={() => setSelectedCategory("All")} />
          <Chip
            label={language === "gu" ? "🌴 બધી રજાઓ" : "🌴 All Holidays"}
            active={selectedCategory === "__ALL_HOLIDAYS__"}
            onClick={() => setSelectedCategory("__ALL_HOLIDAYS__")}
          />
          {categories.map(c => {
            const label = language === "gu" && c.nameGu ? c.nameGu : c.name;
            const isAct = selectedCategory === c.name || (selectedCategory === "General Holidays" && c.name === "General Holidays");
            return (
              <button
                key={c.id}
                onClick={() => setSelectedCategory(c.name)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all border ${
                  isAct
                    ? "bg-primary text-white border-primary shadow-xs"
                    : "bg-card text-foreground border-border hover:bg-muted"
                }`}
              >
                <span className={`w-2 h-2 rounded-full ${c.colorDot}`} />
                <span>{c.isHoliday ? `🌴 ${label}` : label}</span>
              </button>
            );
          })}
          <button
            onClick={() => setShowCategoryModal(true)}
            className="flex items-center gap-1 text-xs font-semibold px-2.5 py-1.5 rounded-full bg-secondary text-primary border border-primary/20 whitespace-nowrap active:scale-95 hover:bg-primary/10 transition-colors"
          >
            <Plus size={13} /> {language === "gu" ? "નવી કેટેગરી" : "New Category"}
          </button>
        </div>

        {/* Interactive Calendar Month Grid (if in calendar view) */}
        {viewMode === "calendar" && (
          <div className="bg-card rounded-2xl p-4 border border-border shadow-sm space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-bold text-foreground">
                {selectedMonth === "All Year" ? "August 2026" : selectedMonth}
              </h4>
              <span className="text-[10px] text-muted-foreground font-semibold">
                {language === "gu" ? "તારીખ પસંદ કરો" : "Select date"}
              </span>
            </div>

            {/* Days of week header */}
            <div className="grid grid-cols-7 text-center text-[10px] font-bold text-muted-foreground">
              {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map(d => (
                <div key={d} className="py-1">{d}</div>
              ))}
            </div>

            {/* Dates Grid */}
            <div className="grid grid-cols-7 gap-1">
              {daysInMonth.map(dayNum => {
                const isSelected = selectedDate === dayNum;
                const hasEvent = events.some(e => e.date.startsWith(`${dayNum < 10 ? "0" + dayNum : dayNum}`));
                return (
                  <button
                    key={dayNum}
                    onClick={() => setSelectedDate(dayNum)}
                    className={`h-9 rounded-xl flex flex-col items-center justify-center text-xs font-semibold relative transition-all ${
                      isSelected
                        ? "bg-primary text-white shadow-sm font-bold scale-105"
                        : "hover:bg-muted text-foreground"
                    }`}
                  >
                    <span>{dayNum}</span>
                    {hasEvent && (
                      <span className={`w-1 h-1 rounded-full ${isSelected ? "bg-amber-300" : "bg-primary"} -mt-0.5`} />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Events Timeline / List */}
        <div className="space-y-3">
          <div className="flex items-center justify-between px-1">
            <h4 className="text-xs font-bold text-muted-foreground uppercase tracking-wider">
              {language === "gu" ? `કાર્યક્રમોની યાદી (${filteredEvents.length})` : `Scheduled Events (${filteredEvents.length})`}
            </h4>
            <span className="text-[10px] text-primary font-semibold">
              {viewMode === "timeline" ? (language === "gu" ? "સમયરેખા દૃશ્ય" : "Timeline View") : (language === "gu" ? "ગ્રીડ દૃશ્ય" : "Grid View")}
            </span>
          </div>

          {filteredEvents.length === 0 ? (
            <EmptyState
              icon={Calendar}
              title={language === "gu" ? "કોઈ કાર્યક્રમ મળ્યા નથી" : "No events scheduled"}
              desc={language === "gu" ? "આ ફિલ્ટર માટે કોઈ કાર્યક્રમ નથી" : "No scheduled events match your current filter."}
              action={language === "gu" ? "બધા કાર્યક્રમો જુઓ" : "View All Events"}
              onAction={() => { setSelectedMonth("All Year"); setSelectedCategory("All"); }}
            />
          ) : (
            filteredEvents.map((ev, i) => {
              const catObj = categories.find(c => c.name === ev.category);
              const isHoliday = catObj ? catObj.isHoliday : ev.category.toLowerCase().includes("holiday");
              return (
                <motion.div
                  key={ev.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.04 }}
                  className="bg-card rounded-2xl p-4 border border-border shadow-sm flex gap-3.5"
                >
                  {/* Date Badge */}
                  <div className="w-13 h-14 rounded-2xl bg-secondary border border-border flex flex-col items-center justify-center flex-shrink-0 text-center">
                    <span className="text-sm font-black text-primary leading-tight">
                      {ev.date.split(" ")[0]}
                    </span>
                    <span className="text-[10px] font-bold text-muted-foreground uppercase">
                      {ev.date.split(" ")[1]}
                    </span>
                    <span className="text-[9px] text-primary/70 font-semibold">
                      {t(ev.day)}
                    </span>
                  </div>

                  <div className="flex-1 min-w-0 space-y-1">
                    <div className="flex items-center justify-between gap-1 flex-wrap">
                      <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full border ${ev.badgeColor || "bg-primary/10 text-primary border-primary/20"} flex items-center gap-1`}>
                        {isHoliday && <span>🌴</span>}
                        <span>{t(ev.category)}</span>
                      </span>
                      {ev.location && (
                        <span className="text-[10px] text-muted-foreground truncate">
                          📍 {ev.location}
                        </span>
                      )}
                    </div>

                    <h3 className="font-bold text-sm text-foreground leading-snug">
                      {t(ev.title)}
                    </h3>

                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {t(ev.description)}
                    </p>
                  </div>
                </motion.div>
              );
            })
          )}
        </div>

        {/* Add Event Action Button */}
        <div className="pt-2 flex gap-2">
          <button
            onClick={() => setShowCategoryModal(true)}
            className="flex-1 py-3 px-3 bg-secondary text-primary border border-primary/20 rounded-2xl font-bold text-xs flex items-center justify-center gap-1.5 active:scale-95 transition-transform"
          >
            <Tag size={16} />
            <span>{language === "gu" ? "રજાઓની કેટેગરીઝ" : "Holiday Categories"}</span>
          </button>
          <div className="flex-[1.5]">
            <PrimaryBtn
              label={language === "gu" ? "નવો કાર્યક્રમ ઉમેરો" : "Schedule New Event"}
              icon={Calendar}
              onClick={() => setShowAddEventModal(true)}
            />
          </div>
        </div>
      </div>

      {/* ─── MODAL 1: Admin Custom Category Management Modal ─── */}
      {showCategoryModal && (
        <div className="absolute inset-0 z-50 bg-black/60 backdrop-blur-xs flex flex-col justify-end animate-in fade-in duration-200">
          <div className="bg-background rounded-t-[32px] p-6 border-t border-border shadow-2xl space-y-4 max-h-[88%] overflow-y-auto">
            <div className="w-10 h-1 bg-muted-foreground/30 rounded-full mx-auto" />
            
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold text-foreground flex items-center gap-2">
                  <Tag size={18} className="text-primary" />
                  <span>{language === "gu" ? "રજા અને કાર્યક્રમ કેટેગરીઝ" : "Holiday & Event Categories"}</span>
                </h3>
                <p className="text-xs text-muted-foreground">
                  {language === "gu"
                    ? "એડમિન પોતાની જરૂરિયાત મુજબ નવી રજા કેટેગરીઝ બનાવી શકે છે"
                    : "Create and customize holiday & academic categories for the Madrasa"}
                </p>
              </div>
              <button
                onClick={() => setShowCategoryModal(false)}
                className="p-1.5 rounded-full bg-muted text-muted-foreground hover:text-foreground"
              >
                <X size={17} />
              </button>
            </div>

            {/* Create New Category Form */}
            <form onSubmit={handleCreateCategory} className="bg-card rounded-2xl p-4 border border-border shadow-sm space-y-3">
              <div className="flex items-center justify-between border-b border-border/60 pb-2">
                <span className="text-xs font-bold text-primary flex items-center gap-1">
                  <Plus size={14} /> {language === "gu" ? "નવી કસ્ટમ કેટેગરી ઉમેરો" : "Create New Custom Category"}
                </span>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${selectedColorPalette.badge}`}>
                  {newCatName || (language === "gu" ? "પ્રિવ્યૂ બેજ" : "Preview Badge")}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <FormGroup label={language === "gu" ? "કેટેગરી નામ (English)" : "Category Name (English)"}>
                  <input
                    required
                    placeholder="e.g. Summer Vacation, Urs Holiday"
                    value={newCatName}
                    onChange={e => setNewCatName(e.target.value)}
                    className="w-full bg-input-background border border-border rounded-xl px-3 py-2 text-xs font-medium text-foreground outline-none focus:border-primary"
                  />
                </FormGroup>

                <FormGroup label={language === "gu" ? "ગુજરાતી નામ (વૈકલ્પિક)" : "Gujarati Name (Optional)"}>
                  <input
                    placeholder="દા.ત. ઉનાળુ વેકેશન, ઉર્સ રજા"
                    value={newCatNameGu}
                    onChange={e => setNewCatNameGu(e.target.value)}
                    className="w-full bg-input-background border border-border rounded-xl px-3 py-2 text-xs font-medium text-foreground outline-none focus:border-primary"
                  />
                </FormGroup>
              </div>

              {/* Holiday vs Event Switch */}
              <div className="space-y-1">
                <label className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest block">
                  {language === "gu" ? "કેટેગરી પ્રકાર" : "Category Type"}
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setNewCatIsHoliday(true)}
                    className={`py-2 px-3 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${
                      newCatIsHoliday
                        ? "bg-rose-50 border-rose-300 text-rose-700 dark:bg-rose-950/40 dark:text-rose-300 dark:border-rose-800 shadow-xs"
                        : "bg-card border-border text-muted-foreground hover:bg-muted"
                    }`}
                  >
                    <span>🌴</span>
                    <span>{language === "gu" ? "રજા / વેકેશન" : "Holiday / Vacation"}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setNewCatIsHoliday(false)}
                    className={`py-2 px-3 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${
                      !newCatIsHoliday
                        ? "bg-blue-50 border-blue-300 text-blue-700 dark:bg-blue-950/40 dark:text-blue-300 dark:border-blue-800 shadow-xs"
                        : "bg-card border-border text-muted-foreground hover:bg-muted"
                    }`}
                  >
                    <span>📅</span>
                    <span>{language === "gu" ? "કાર્યક્રમ / શૈક્ષણિક" : "Madrasa / Event"}</span>
                  </button>
                </div>
              </div>

              {/* Color Theme Selector */}
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest block">
                  {language === "gu" ? "કલર થીમ બેજ પસંદ કરો" : "Badge Color Theme"}
                </label>
                <div className="flex gap-2 flex-wrap">
                  {categoryColorPalettes.map(palette => (
                    <button
                      key={palette.id}
                      type="button"
                      onClick={() => setNewCatColorId(palette.id)}
                      className={`w-7 h-7 rounded-full ${palette.dot} flex items-center justify-center transition-transform ${
                        newCatColorId === palette.id ? "ring-2 ring-offset-2 ring-primary scale-110 shadow-sm" : "opacity-75 hover:opacity-100"
                      }`}
                      title={palette.name}
                    >
                      {newCatColorId === palette.id && <CheckCircle size={13} className="text-white" />}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-1">
                <button
                  type="submit"
                  className="w-full bg-primary text-white py-2.5 rounded-xl font-bold text-xs flex items-center justify-center gap-2 active:scale-95 shadow-sm transition-transform"
                >
                  <Plus size={15} />
                  <span>{language === "gu" ? "આ કેટેગરી કેલેન્ડરમાં ઉમેરો" : "Add Category to Calendar"}</span>
                </button>
              </div>
            </form>

            {/* List of Existing Categories */}
            <div className="space-y-2 pt-2">
              <div className="flex items-center justify-between px-1">
                <h4 className="text-xs font-bold text-muted-foreground uppercase tracking-wider">
                  {language === "gu" ? `હાજર કેટેગરીઝ (${categories.length})` : `Existing Categories (${categories.length})`}
                </h4>
                <span className="text-[10px] text-muted-foreground">
                  {language === "gu" ? "કસ્ટમ કેટેગરીઝ ડિલીટ કરી શકાય છે" : "Custom categories can be deleted"}
                </span>
              </div>

              <div className="space-y-2">
                {categories.map(c => {
                  const evCount = events.filter(e => e.category === c.name || (c.name === "General Holidays" && e.category === "Holidays")).length;
                  return (
                    <div
                      key={c.id}
                      className="bg-card rounded-2xl p-3 border border-border/80 shadow-xs flex items-center justify-between gap-3"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className={`w-3 h-3 rounded-full ${c.colorDot} flex-shrink-0`} />
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-xs text-foreground truncate">{c.name}</span>
                            {c.nameGu && c.nameGu !== c.name && (
                              <span className="text-[10px] text-muted-foreground">({c.nameGu})</span>
                            )}
                          </div>
                          <div className="flex items-center gap-2 mt-0.5">
                            <span className={`text-[9px] font-bold px-1.5 py-0.2 rounded-full border ${c.badgeColor}`}>
                              {c.isHoliday ? "🌴 Holiday" : "📅 Event"}
                            </span>
                            <span className="text-[10px] text-muted-foreground">
                              {evCount} {language === "gu" ? "કાર્યક્રમો" : "events"}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div>
                        {c.isDefault ? (
                          <span className="text-[10px] font-semibold text-muted-foreground/60 px-2 py-1 bg-muted rounded-lg">
                            Default
                          </span>
                        ) : (
                          <button
                            type="button"
                            onClick={() => handleDeleteCategory(c.id, c.name)}
                            className="p-1.5 text-rose-500 hover:bg-rose-50 rounded-lg active:scale-90 transition-transform"
                            title="Delete category"
                          >
                            <Trash2 size={15} />
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => setShowCategoryModal(false)}
                className="w-full py-2.5 rounded-xl border border-border text-foreground font-bold text-xs hover:bg-muted transition-colors"
              >
                {language === "gu" ? "બંધ કરો" : "Done / Close"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ─── MODAL 2: Add Event Modal with Dynamic Category Selector ─── */}
      {showAddEventModal && (
        <div className="absolute inset-0 z-50 bg-black/60 backdrop-blur-xs flex flex-col justify-end animate-in fade-in duration-200">
          <div className="bg-background rounded-t-[32px] p-6 border-t border-border shadow-2xl space-y-4 max-h-[85%] overflow-y-auto">
            <div className="w-10 h-1 bg-muted-foreground/30 rounded-full mx-auto" />
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold text-foreground">
                  {language === "gu" ? "નવો કાર્યક્રમ ઉમેરો" : "Schedule New Event"}
                </h3>
                <p className="text-xs text-muted-foreground">
                  {language === "gu" ? "શૈક્ષણિક કેલેન્ડરમાં સત્તાવાર નોંધણી" : "Official Entry to Madrasa Academic Calendar"}
                </p>
              </div>
              <button onClick={() => setShowAddEventModal(false)} className="p-1.5 rounded-full bg-muted">
                <X size={17} />
              </button>
            </div>

            <form onSubmit={handleAddEvent} className="space-y-3 pt-2">
              <FormGroup label={language === "gu" ? "કાર્યક્રમનું નામ" : "Event Title"}>
                <input
                  required
                  placeholder={language === "gu" ? "દા.ત. ઈદ-ઉલ-અઝહા રજા, વાર્ષિક જલસો..." : "e.g. Eid-ul-Adha Holidays, Annual Jalsa..."}
                  value={newTitle}
                  onChange={e => setNewTitle(e.target.value)}
                  className="w-full bg-card border border-border rounded-xl px-3 py-2.5 text-sm font-medium text-foreground outline-none focus:border-primary"
                />
              </FormGroup>

              <div className="grid grid-cols-2 gap-3">
                <FormGroup label={language === "gu" ? "તારીખ" : "Date"}>
                  <input
                    required
                    placeholder="e.g. 15 Sep 2026"
                    value={newDate}
                    onChange={e => setNewDate(e.target.value)}
                    className="w-full bg-card border border-border rounded-xl px-3 py-2.5 text-sm font-medium text-foreground outline-none focus:border-primary"
                  />
                </FormGroup>

                <FormGroup label={language === "gu" ? "સ્થળ" : "Location"}>
                  <input
                    placeholder="e.g. Main Campus / Campus Wide"
                    value={newLoc}
                    onChange={e => setNewLoc(e.target.value)}
                    className="w-full bg-card border border-border rounded-xl px-3 py-2.5 text-sm font-medium text-foreground outline-none focus:border-primary"
                  />
                </FormGroup>
              </div>

              {/* Dynamic Category Selector */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest block">
                    {language === "gu" ? "કાર્યક્રમ / રજા કેટેગરી" : "Event / Holiday Category"}
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      setShowAddEventModal(false);
                      setShowCategoryModal(true);
                    }}
                    className="text-[10px] text-primary font-bold hover:underline flex items-center gap-0.5"
                  >
                    <Plus size={11} /> {language === "gu" ? "+ નવી કેટેગરી બનાવો" : "+ New Custom Category"}
                  </button>
                </div>

                <select
                  value={newCategory}
                  onChange={e => setNewCategory(e.target.value)}
                  className="w-full bg-card border border-border rounded-xl px-3 py-2.5 text-sm font-medium text-foreground outline-none focus:border-primary"
                >
                  <optgroup label={language === "gu" ? "🌴 રજાઓ (Holidays)" : "🌴 Holidays & Vacations"}>
                    {categories.filter(c => c.isHoliday).map(c => (
                      <option key={c.id} value={c.name}>
                        {language === "gu" && c.nameGu ? c.nameGu : c.name}
                      </option>
                    ))}
                  </optgroup>
                  <optgroup label={language === "gu" ? "📅 શૈક્ષણિક / કાર્યક્રમો (Events)" : "📅 Madrasa Events & Exams"}>
                    {categories.filter(c => !c.isHoliday).map(c => (
                      <option key={c.id} value={c.name}>
                        {language === "gu" && c.nameGu ? c.nameGu : c.name}
                      </option>
                    ))}
                  </optgroup>
                </select>
              </div>

              <FormGroup label={language === "gu" ? "વિગત / સૂચના" : "Description"}>
                <textarea
                  rows={3}
                  placeholder={language === "gu" ? "કાર્યક્રમ અથવા રજાની વિગતવાર માહિતી..." : "Detailed instructions or holiday note..."}
                  value={newDesc}
                  onChange={e => setNewDesc(e.target.value)}
                  className="w-full bg-card border border-border rounded-xl px-3 py-2.5 text-sm font-medium text-foreground outline-none focus:border-primary resize-none"
                />
              </FormGroup>

              <div className="pt-2">
                <PrimaryBtn
                  label={language === "gu" ? "કેલેન્ડરમાં સાચવો" : "Save Event to Calendar"}
                  type="submit"
                  icon={CheckCircle}
                />
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

function AnnouncementsScreen({ onNav, onBack, role }: { onNav: (s: Screen) => void; onBack: () => void; role: Role }) {
  const [filter, setFilter] = useState("All");
  const filters = ["All", "Holiday", "Event", "Meeting", "Info"];
  const filtered = announcements.filter(a => filter === "All" || a.type === filter.toLowerCase());
  const typeColors: Record<string, string> = { holiday: "bg-red-50 text-red-600", event: "bg-blue-50 text-blue-700", meeting: "bg-purple-50 text-purple-700", info: "bg-emerald-50 text-emerald-700" };
  return (
    <div className="absolute inset-0 flex flex-col bg-background">
      <AppBar title="Announcements" onBack={onBack} right={
        (role === "admin" || role === "principal") ? (
          <button onClick={() => onNav("compose_announcement")} className="flex items-center gap-1.5 bg-primary px-3 py-1.5 rounded-full">
            <Edit2 size={13} className="text-white" /><span className="text-white text-xs font-semibold">Compose</span>
          </button>
        ) : undefined
      } />
      <div className="flex gap-2 px-4 py-3 overflow-x-auto flex-shrink-0">
        {filters.map(f => <Chip key={f} label={f} active={filter === f} onClick={() => setFilter(f)} />)}
      </div>
      <div className="flex-1 overflow-y-auto px-4 pb-4 space-y-3">
        {filtered.length === 0 ? <EmptyState icon={Bell} title="No announcements" desc="No announcements match this filter" action="Clear Filter" onAction={() => setFilter("All")} /> :
          filtered.map((a, i) => (
            <motion.div key={a.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} className="bg-card rounded-2xl p-4 shadow-sm border border-border">
              <div className="flex items-start justify-between gap-2 mb-2">
                <div className="flex items-center gap-2 flex-1">
                  {!a.read && <div className="w-2 h-2 bg-primary rounded-full flex-shrink-0" />}
                  <h4 className="font-semibold text-foreground text-sm">{a.title}</h4>
                </div>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full whitespace-nowrap capitalize ${typeColors[a.type]}`}>{a.type}</span>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">{a.body}</p>
              <div className="flex items-center justify-between mt-3 pt-3 border-t border-border/50">
                <span className="text-[10px] text-muted-foreground font-semibold">{a.author}</span>
                <span className="text-[10px] text-muted-foreground">{a.time}</span>
              </div>
            </motion.div>
          ))
        }
      </div>
      {/* FAB */}
      {(role === "admin" || role === "principal") && (
        <motion.button whileTap={{ scale: 0.9 }} onClick={() => onNav("compose_announcement")} className="absolute bottom-6 right-4 w-14 h-14 bg-primary rounded-2xl shadow-xl shadow-primary/30 flex items-center justify-center z-10">
          <Plus size={24} className="text-white" />
        </motion.button>
      )}
    </div>
  );
}

function ComposeAnnouncementScreen({ onBack }: { onBack: () => void }) {
  const [audience, setAudience] = useState<string[]>(["All"]);
  const [category, setCategory] = useState("Info");
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");
  const [channels, setChannels] = useState<Record<string, boolean>>({ "Push Notification": true, SMS: true, "In-App": true });
  const [error, setError] = useState("");
  const [toast, showToast] = useToast();
  const [sent, setSent] = useState(false);
  const send = () => {
    if (!title.trim() || !message.trim()) return setError("Please write a title and a message.");
    if (audience.length === 0) return setError("Please choose who to send it to.");
    if (!Object.values(channels).some(Boolean)) return setError("Please choose at least one way to notify.");
    setError("");
    setSent(true);
  };
  const toggleAudience = (a: string) => setAudience(prev => prev.includes(a) ? prev.filter(x => x !== a) : [...prev, a]);
  if (sent) return (
    <div className="absolute inset-0 flex flex-col items-center justify-center bg-background px-6 text-center">
      <motion.div initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring" }} className="flex flex-col items-center gap-5">
        <div className="w-24 h-24 bg-primary rounded-full flex items-center justify-center shadow-2xl shadow-primary/30"><Send size={44} className="text-white" /></div>
        <div><h2 className="text-2xl font-bold text-foreground mb-2">Sent!</h2><p className="text-muted-foreground text-sm">"{title}" sent to {audience.join(", ")} via {Object.keys(channels).filter(k => channels[k]).join(", ")}.</p></div>
        <PrimaryBtn label="Done" onClick={onBack} icon={CheckCircle} />
      </motion.div>
    </div>
  );
  return (
    <div className="absolute inset-0 flex flex-col bg-background">
      <AppBar title="Compose Announcement" onBack={onBack} />
      <div className="flex-1 overflow-y-auto px-4 pt-4 pb-4 space-y-4">
        <div>
          <label className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest mb-2 block">Title</label>
          <input value={title} onChange={e => setTitle(e.target.value)} placeholder="Announcement title..." className="w-full bg-input-background rounded-2xl px-4 py-3.5 text-sm text-foreground placeholder:text-muted-foreground outline-none" />
        </div>
        <div>
          <label className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest mb-2 block">Category</label>
          <div className="flex gap-2 flex-wrap">
            {["Holiday", "Event", "Meeting", "Info", "Urgent"].map(c => (
              <button key={c} onClick={() => setCategory(c)} className={`px-3 py-2 rounded-xl text-xs font-semibold border transition-colors ${category === c ? "bg-primary text-white border-primary" : "border-border text-muted-foreground bg-card"}`}>{c}</button>
            ))}
          </div>
        </div>
        <div>
          <label className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest mb-2 block">Message</label>
          <textarea value={message} onChange={e => setMessage(e.target.value)} placeholder="Write your announcement here..." rows={5} className="w-full bg-input-background rounded-2xl px-4 py-3.5 text-sm text-foreground placeholder:text-muted-foreground outline-none resize-none" />
        </div>
        <div>
          <label className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest mb-2 block">Send To</label>
          <div className="flex gap-2 flex-wrap">
            {["All", "Teachers", "Parents", "Students", "Admins"].map(a => (
              <button key={a} onClick={() => toggleAudience(a)} className={`px-3 py-2 rounded-xl text-xs font-semibold transition-colors ${audience.includes(a) ? "bg-primary text-white" : "border border-border text-muted-foreground bg-card"}`}>{a}</button>
            ))}
          </div>
        </div>
        <div>
          <label className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest mb-2 block">Notify Via</label>
          <div className="space-y-2">
            {[["Push Notification", Bell], ["SMS", Phone], ["In-App", MessageCircle]].map(([l, Icon]) => (
              <div key={l as string} className="bg-card border border-border rounded-2xl px-4 py-3 flex items-center gap-3">
                {/* @ts-ignore */}
                <Icon size={16} className="text-primary" />
                <span className="text-sm text-foreground flex-1">{l as string}</span>
                <Toggle on={channels[l as string]} onToggle={() => setChannels({ ...channels, [l as string]: !channels[l as string] })} />
              </div>
            ))}
          </div>
        </div>
        {error && <p className="text-xs text-red-600 font-semibold">{error}</p>}
        <div className="flex gap-3 pt-2">
          <OutlineBtn label="Save Draft" onClick={() => { showToast("Draft saved"); setTimeout(onBack, 900); }} />
          <button onClick={send} className="flex-1 bg-primary text-white rounded-2xl py-3.5 text-sm font-semibold flex items-center justify-center gap-2">
            <Send size={16} />Send Now
          </button>
        </div>
      </div>
      {toast}
    </div>
  );
}

// CSV content for each downloadable report, built from the app's data
function buildReport(name: string): string[][] {
  if (name.startsWith("Monthly Attendance")) return [["Roll", "Name", "Class", "Shift", "Attendance %"], ...students.map(s => [s.roll, s.name, s.class, s.shift, String(s.attendance)])];
  if (name.startsWith("Student Progress")) return [["Roll", "Name", "Class", "Attendance %", "Status"], ...students.map(s => [s.roll, s.name, s.class, String(s.attendance), s.status])];
  if (name.startsWith("Teacher Attendance")) return [["Name", "Subject", "Shift", "Attendance %"], ...teachers.map(t => [t.name, t.subject, t.shift, String(t.attendance)])];
  if (name.startsWith("Exam Results")) return [["Subject", "Marks", "Total"], ...examResults.map(r => [r.subject, String(r.marks), String(r.total)])];
  return [["Roll", "Name", "Class", "Month", "Amount", "Status", "Receipt"], ...feeRecordsData.map(withDueStatus).map(f => [f.roll, f.name, f.class, f.month, String(f.amount), f.status, f.receiptNo])];
}
const toCsv = (rows: string[][]) => rows.map(r => r.map(c => `"${c.replace(/"/g, '""')}"`).join(",")).join("\n");

function ReportsScreen({ onNav, onBack }: { onNav: (s: Screen) => void; onBack: () => void }) {
  const [preview, setPreview] = useState<string | null>(null);
  const [toast, showToast] = useToast();
  const download = (name: string) => { downloadFile(`${name.replace(/\s+/g, "_")}.csv`, toCsv(buildReport(name))); showToast(`Downloaded ${name}`); };
  return (
    <div className="absolute inset-0 flex flex-col bg-background">
      <AppBar title="Reports" onBack={onBack} right={<button onClick={() => onNav("analytics")} className="flex items-center gap-1.5 bg-secondary px-3 py-1.5 rounded-full"><Activity size={13} className="text-primary" /><span className="text-primary text-xs font-semibold">Analytics</span></button>} />
      <div className="flex-1 overflow-y-auto px-4 pt-4 pb-6 space-y-4">
        <div className="bg-card rounded-2xl p-4 shadow-sm border border-border">
          <SectionHeader title="6-Month Attendance Trend" />
          <ResponsiveContainer width="100%" height={130}>
            <AreaChart data={monthlyTrend}>
              <defs><linearGradient id="attGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#0D6B4E" stopOpacity={0.2} /><stop offset="95%" stopColor="#0D6B4E" stopOpacity={0} /></linearGradient></defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(0,0,0,0.04)" />
              <XAxis dataKey="month" tick={{ fontSize: 10, fill: "#5E7268" }} axisLine={false} tickLine={false} />
              <YAxis domain={[75, 100]} tick={{ fontSize: 10, fill: "#5E7268" }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: 10, fontSize: 11, border: "1px solid rgba(0,0,0,0.06)" }} />
              <Area type="monotone" dataKey="rate" stroke="#0D6B4E" strokeWidth={2.5} fill="url(#attGrad)" name="Attendance %" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div className="bg-card rounded-2xl p-4 shadow-sm border border-border">
          <SectionHeader title="Class-wise Student Count" />
          <ResponsiveContainer width="100%" height={130}>
            <BarChart data={classesData.map(c => ({ name: c.name.replace("Quran ", ""), students: c.students }))} barSize={12}>
              <XAxis dataKey="name" tick={{ fontSize: 9, fill: "#5E7268" }} axisLine={false} tickLine={false} />
              <YAxis hide />
              <Tooltip contentStyle={{ borderRadius: 10, fontSize: 11 }} />
              <Bar dataKey="students" fill="#0D6B4E" radius={[4, 4, 0, 0]} name="Students" />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div>
          <SectionHeader title="Download Reports" />
          <div className="space-y-2">
            <button onClick={() => onNav("class_attendance_report")} className="w-full bg-emerald-50 rounded-2xl px-4 py-3.5 border border-emerald-200 flex items-center gap-3 text-left active:scale-[0.98] transition-transform">
              <div className="w-9 h-9 bg-emerald-700 rounded-xl flex items-center justify-center flex-shrink-0"><FileSpreadsheet size={16} className="text-white" /></div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-emerald-900">Class-wise Attendance Report</p>
                <p className="text-[11px] text-emerald-700">Every class · date range · Excel (.xlsx)</p>
              </div>
              <ChevronRight size={16} className="text-emerald-700" />
            </button>
            {[["Monthly Attendance Report", "August 2026", FileText], ["Student Progress Summary", "All Classes", GraduationCap], ["Teacher Attendance Report", "August 2026", Users], ["Exam Results Report", "July Assessment", Award], ["Fee Collection Report", "August 2026", FileText], ["Annual Analytics Report", "2025–2026", BarChart2]].map(([name, desc, Icon]) => (
              <div key={name as string} className="bg-card rounded-2xl px-4 py-3.5 shadow-sm border border-border flex items-center gap-3 active:scale-[0.98] transition-transform">
                <div className="w-9 h-9 bg-secondary rounded-xl flex items-center justify-center flex-shrink-0">
                  {/* @ts-ignore */}
                  <Icon size={16} className="text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-foreground">{name as string}</p>
                  <p className="text-[11px] text-muted-foreground">{desc as string}</p>
                </div>
                <div className="flex gap-1.5">
                  <button onClick={() => setPreview(name as string)} className="p-1.5 rounded-lg bg-muted"><Eye size={14} className="text-muted-foreground" /></button>
                  <button onClick={() => download(name as string)} className="p-1.5 rounded-lg bg-primary"><Download size={14} className="text-white" /></button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      {preview && (
        <Sheet title={preview} onClose={() => setPreview(null)}>
          <div className="overflow-x-auto">
            <table className="w-full text-[11px] border-collapse">
              <thead><tr>{buildReport(preview)[0].map(h => <th key={h} className="text-left p-1.5 bg-muted font-semibold text-foreground whitespace-nowrap">{h}</th>)}</tr></thead>
              <tbody>{buildReport(preview).slice(1, 11).map((r, i) => <tr key={i} className="border-b border-border/50">{r.map((c, j) => <td key={j} className="p-1.5 text-foreground whitespace-nowrap">{c}</td>)}</tr>)}</tbody>
            </table>
          </div>
          <p className="text-[10px] text-muted-foreground">Showing up to 10 of {buildReport(preview).length - 1} rows</p>
          <PrimaryBtn label="Download CSV" icon={Download} onClick={() => { download(preview); setPreview(null); }} />
        </Sheet>
      )}
      {toast}
    </div>
  );
}

function AnalyticsDashboard({ onBack }: { onBack: () => void }) {
  const subjectAvg = [{ s: "Recitation", v: 82 }, { s: "Tajweed", v: 74 }, { s: "Islamic", v: 88 }, { s: "Arabic", v: 67 }, { s: "Hifz", v: 91 }];
  return (
    <div className="absolute inset-0 flex flex-col bg-background">
      <AppBar title="Analytics Dashboard" onBack={onBack} />
      <div className="flex-1 overflow-y-auto px-4 pt-4 pb-6 space-y-4">
        <div className="grid grid-cols-2 gap-3">
          {[["Attendance Rate", "89.7%", "↑ 2.3% MoM", "text-emerald-600"], ["Exam Avg", "78.4%", "↑ 4.1% MoM", "text-blue-600"], ["Homework Submit.", "84%", "↑ 1.2% MoM", "text-purple-600"], ["Teacher Attend.", "94.2%", "↑ 0.8% MoM", "text-amber-600"]].map(([k, v, t, tc]) => (
            <div key={k as string} className="bg-card rounded-2xl p-4 border border-border shadow-sm">
              <p className="text-2xl font-black text-foreground">{v as string}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{k as string}</p>
              <p className={`text-[10px] font-bold mt-1 ${tc}`}>{t as string}</p>
            </div>
          ))}
        </div>
        <div className="bg-card rounded-2xl p-4 border border-border shadow-sm">
          <SectionHeader title="Performance Radar" />
          <ResponsiveContainer width="100%" height={200}>
            <RadarChart data={radarData} outerRadius={80}>
              <PolarGrid stroke="rgba(0,0,0,0.06)" />
              <PolarAngleAxis dataKey="subject" tick={{ fontSize: 11, fill: "#5E7268" }} />
              <Radar dataKey="A" stroke="#0D6B4E" fill="#0D6B4E" fillOpacity={0.15} strokeWidth={2} />
            </RadarChart>
          </ResponsiveContainer>
        </div>
        <div className="bg-card rounded-2xl p-4 border border-border shadow-sm">
          <SectionHeader title="Subject Average Scores" />
          <div className="space-y-3">
            {subjectAvg.map(item => (
              <div key={item.s}>
                <div className="flex justify-between mb-1">
                  <span className="text-xs font-medium text-foreground">{item.s}</span>
                  <span className="text-xs font-bold text-primary">{item.v}%</span>
                </div>
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <motion.div initial={{ width: 0 }} animate={{ width: `${item.v}%` }} transition={{ duration: 0.8, delay: 0.1 }} className={`h-full rounded-full ${item.v >= 85 ? "bg-emerald-500" : item.v >= 70 ? "bg-primary" : "bg-amber-500"}`} />
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="bg-card rounded-2xl p-4 border border-border shadow-sm">
          <SectionHeader title="At-Risk Students" />
          {students.filter(s => s.attendance < 85).map(s => (
            <div key={s.id} className="flex items-center gap-3 py-2 border-b border-border/50 last:border-0">
              <Avatar initials={s.photo} size="sm" bg="red" />
              <div className="flex-1"><p className="text-sm font-semibold text-foreground">{s.name}</p><p className="text-xs text-muted-foreground">{s.class}</p></div>
              <span className="text-sm font-bold text-red-500">{s.attendance}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── TEACHER SCREENS ──────────────────────────────────────────────────────

// Sample absences with reasons; used to seed the shared attendance record
const studentAbsenceLog = [
  { id: 1, date: "2026-08-04", studentId: 4, shift: "Afternoon", reason: "No information from guardian" },
  { id: 2, date: "2026-08-03", studentId: 17, shift: "Afternoon", reason: "Sick leave (informed)" },
  { id: 3, date: "2026-08-03", studentId: 1, shift: "Morning", reason: "Family function (informed)" },
  { id: 4, date: "2026-07-31", studentId: 18, shift: "Morning", reason: "No information from guardian" },
  { id: 5, date: "2026-07-30", studentId: 1, shift: "Morning", reason: "Sick leave (informed)" },
  { id: 6, date: "2026-08-01", studentId: 4, shift: "Afternoon", reason: "Travelling out of town" },
  { id: 7, date: "2026-08-01", studentId: 17, shift: "Afternoon", reason: "No information from guardian" },
  { id: 8, date: "2026-07-28", studentId: 18, shift: "Morning", reason: "Fever (informed)" },
];

function TeacherAbsentListScreen({ onBack }: { onBack: () => void }) {
  const { language } = useLanguage();
  const [date, setDate] = useState("2026-08-04");
  const [shift, setShift] = useState("All");
  const [search, setSearch] = useState("");
  const { records } = useAttendance();
  const fmt = (d: string) => new Date(d + "T00:00:00").toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
  const absences = Object.entries(records)
    .flatMap(([d, day]) => students
      .filter(st => teacherClasses.includes(st.class) && day[st.id]?.status === "Absent")
      .map(st => ({ id: `${d}-${st.id}`, date: d, studentId: st.id, shift: st.shift, reason: day[st.id].reason ?? "Absent" })))
    .sort((a, b) => b.date.localeCompare(a.date));
  const rows = absences
    .filter(a => (!date || a.date === date) && (shift === "All" || a.shift === shift))
    .map(a => ({ ...a, student: students.find(s => s.id === a.studentId)! }))
    .filter(a => a.student && (a.student.name.toLowerCase().includes(search.toLowerCase()) || a.student.roll.toLowerCase().includes(search.toLowerCase())));
  return (
    <div className="absolute inset-0 flex flex-col bg-background">
      <AppBar title={language === "gu" ? "ગેરહાજર વિદ્યાર્થીઓ" : "Absent Students"} onBack={onBack} />
      <div className="px-4 py-3 flex-shrink-0 space-y-3">
        <div className="flex gap-2">
          <div className="flex-1 bg-card border border-border rounded-xl px-3 py-2 flex items-center gap-2">
            <Calendar size={15} className="text-muted-foreground flex-shrink-0" />
            <input type="date" value={date} onChange={e => setDate(e.target.value)} className="flex-1 bg-transparent text-sm font-medium text-foreground outline-none min-w-0" />
          </div>
          <button onClick={() => setDate("")} className={`px-3 rounded-xl text-xs font-semibold transition-colors ${!date ? "bg-primary text-white" : "bg-card border border-border text-muted-foreground"}`}>
            {language === "gu" ? "બધી તારીખો" : "All dates"}
          </button>
        </div>
        <div className="flex gap-2">
          {["All", "Morning", "Afternoon", "Evening"].map(s => (
            <button key={s} onClick={() => setShift(s)} className={`flex-1 py-2 rounded-xl text-xs font-semibold transition-colors ${shift === s ? "bg-primary text-white" : "bg-card border border-border text-muted-foreground"}`}>{s}</button>
          ))}
        </div>
        <SearchBar placeholder="Search by name or roll no..." value={search} onChange={setSearch} />
      </div>
      <div className="flex-1 overflow-y-auto px-4 pb-4 space-y-2">
        <p className="text-xs text-muted-foreground font-medium">
          {date
            ? `${fmt(date)} · ${rows.length} ${rows.length === 1 ? "student" : "students"} absent`
            : `${language === "gu" ? "બધી તારીખો" : "All dates"} · ${rows.length} ${rows.length === 1 ? "absence" : "absences"}`}
        </p>
        {rows.length === 0 && <EmptyState icon={CheckCircle} title="No absent students" desc="Everyone was present for this date and shift" />}
        {rows.map(a => (
          <div key={a.id} className="bg-card rounded-2xl p-3.5 shadow-sm border border-border flex items-center gap-3">
            <Avatar initials={a.student.photo} />
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-foreground text-sm truncate">{a.student.name}</p>
              <p className="text-[11px] text-muted-foreground">{a.student.roll} · {a.student.class}</p>
              <p className="text-[10px] font-semibold text-red-600 mt-0.5">{a.reason}</p>
            </div>
            <div className="flex flex-col items-end gap-1.5 flex-shrink-0">
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-red-50 text-red-600">{fmt(a.date).slice(0, 6)}</span>
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${a.shift === "Morning" ? "bg-amber-50 text-amber-700" : a.shift === "Afternoon" ? "bg-blue-50 text-blue-700" : "bg-purple-50 text-purple-700"}`}>{a.shift}</span>
            </div>
            <a href={`tel:${a.student.phone.replace(/\s/g, "")}`} className="w-9 h-9 bg-secondary rounded-full flex items-center justify-center flex-shrink-0"><Phone size={15} className="text-primary" /></a>
          </div>
        ))}
      </div>
    </div>
  );
}

const shiftTimes: Record<string, string> = { Morning: "7:00–9:00 AM", Afternoon: "2:30–4:30 PM", Evening: "7:30–9:30 PM" };

function TeacherDashboard({ onNav, pendingLeaves = 0, onViewStudents }: { onNav: (s: Screen) => void; pendingLeaves?: number; onViewStudents: (className: string) => void }) {
  const { t, language } = useLanguage();
  const { records } = useAttendance();
  const absentToday = students.filter(st => teacherClasses.includes(st.class) && records[APP_TODAY]?.[st.id]?.status === "Absent").length;
  const todayClasses = classesData
    .filter(c => teacherClasses.includes(c.name))
    .map(c => ({ time: shiftTimes[c.shift], class: c.name, students: c.students, shift: c.shift, room: c.room }))
    .sort((a, b) => ["Morning", "Afternoon", "Evening"].indexOf(a.shift) - ["Morning", "Afternoon", "Evening"].indexOf(b.shift));
  const assigned = todayClasses.reduce((sum, c) => sum + c.students, 0);
  return (
    <div className="absolute inset-0 flex flex-col bg-background">
      <div className="bg-primary px-4 pt-2 pb-7 flex-shrink-0">
        <div className="flex items-center justify-between mb-4">
          <span className="text-white font-bold text-sm">{language === "gu" ? "શિક્ષક પોર્ટલ" : "Teacher Portal"}</span>
          <div className="flex items-center gap-2">
            <LanguageToggle compact variant="glass" />
            <button onClick={() => onNav("notifications")} className="p-2 rounded-full bg-white/10"><Bell size={18} className="text-white" /></button>
            <button onClick={() => onNav("teacher_profile_screen")} className="w-9 h-9 bg-white/20 rounded-full flex items-center justify-center"><span className="text-xs font-bold text-white">QS</span></button>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center border border-white/30"><span className="text-lg font-bold text-white">QS</span></div>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="bg-white/15 text-amber-200 text-[10px] px-2.5 py-0.5 rounded-full font-semibold border border-white/20 flex items-center gap-1">
                <Moon size={10} className="text-amber-300 fill-amber-300" />
                {getIslamicDate()}
              </span>
            </div>
            <h2 className="text-white text-xl font-bold">Qari Saeed Ahmed</h2>
            <p className="text-white/40 text-xs">Quran Recitation · Para 1-10</p>
          </div>
        </div>
      </div>
      <div className="flex-1 overflow-y-auto px-4 pt-4 pb-24 space-y-4">
        {/* Hifz 3-Term Kaifiyat (Sabak, Sabak Para, Daur) Manager Banner */}
        <motion.button whileTap={{ scale: 0.98 }} onClick={() => onNav("hifz_kaifiyat")} className="w-full bg-gradient-to-r from-emerald-800 to-teal-900 rounded-2xl p-4 flex items-center gap-4 shadow-lg shadow-emerald-950/20 text-white border border-emerald-700/50">
          <div className="w-12 h-12 bg-white/15 rounded-2xl flex items-center justify-center flex-shrink-0"><BookOpen size={24} className="text-amber-300" /></div>
          <div className="text-left flex-1">
            <div className="flex items-center gap-2 mb-0.5">
              <span className="bg-amber-400/20 text-amber-300 text-[9px] font-black uppercase px-2 py-0.5 rounded-full">
                {language === "gu" ? "રોજ ૩ સત્રો" : "3 SESSIONS DAILY"}
              </span>
            </div>
            <p className="text-white font-bold text-sm">
              {language === "gu" ? "હિફ્ઝ ૩-સત્ર કૈફિયત (સબક, સબકી, દૌર)" : "Hifz 3-Term Kaifiyat (Sabak, Sabki, Daur)"}
            </p>
            <p className="text-white/70 text-xs mt-0.5">
              {language === "gu" ? "રોજિંદી રેટિંગ્સ, ભૂલો, અટકન અને સત્તાવાર અહેવાલ" : "Daily star ratings, mistakes, atkan & official report"}
            </p>
          </div>
          <ChevronRight size={18} className="text-white/70" />
        </motion.button>

        {/* QR Banner */}
        <motion.button whileTap={{ scale: 0.98 }} onClick={() => onNav("qr_scan")} className="w-full bg-primary rounded-2xl p-4 flex items-center gap-4 shadow-lg shadow-primary/25">
          <div className="w-12 h-12 bg-white/15 rounded-2xl flex items-center justify-center flex-shrink-0"><Scan size={24} className="text-white" /></div>
          <div className="text-left flex-1">
            <p className="text-white font-bold text-sm">{t("Mark My Attendance")}</p>
            <p className="text-white/60 text-xs mt-0.5">{t("Scan QR at madrasa entrance")}</p>
          </div>
          <ArrowRight size={18} className="text-white/50" />
        </motion.button>

        {/* Rapid daily Quran entry for the teacher's students */}
        <motion.button whileTap={{ scale: 0.98 }} onClick={() => onNav("today_quran_teacher")} className="w-full bg-card rounded-2xl p-4 flex items-center gap-4 border border-border shadow-sm">
          <div className="w-12 h-12 bg-emerald-50 text-emerald-700 rounded-2xl flex items-center justify-center flex-shrink-0"><BookOpen size={22} /></div>
          <div className="text-left flex-1">
            <p className="text-foreground font-bold text-sm">{language === "gu" ? "આજનો કુરાન વર્ગ" : "Today's Quran Class"}</p>
            <p className="text-muted-foreground text-xs mt-0.5">{language === "gu" ? "દરેક વિદ્યાર્થીની પ્રગતિ ઝડપથી નોંધો" : "Quickly record each student's progress"}</p>
          </div>
          <ChevronRight size={18} className="text-muted-foreground" />
        </motion.button>

        {/* Fee collection for the teacher's own classes */}
        <motion.button whileTap={{ scale: 0.98 }} onClick={() => onNav("teacher_fees")} className="w-full bg-card rounded-2xl p-4 flex items-center gap-4 border border-border shadow-sm">
          <div className="w-12 h-12 bg-amber-50 text-amber-700 rounded-2xl flex items-center justify-center flex-shrink-0"><Wallet size={22} /></div>
          <div className="text-left flex-1">
            <p className="text-foreground font-bold text-sm">{language === "gu" ? "ફી વ્યવસ્થાપન" : "Fee Management"}</p>
            <p className="text-muted-foreground text-xs mt-0.5">{language === "gu" ? "તમારા વર્ગના વિદ્યાર્થીઓની ફી વસૂલ કરો" : "Collect & track fees of your class students"}</p>
          </div>
          <ChevronRight size={18} className="text-muted-foreground" />
        </motion.button>

        {/* Student leave requests waiting for the class teacher */}
        <motion.button whileTap={{ scale: 0.98 }} onClick={() => onNav("teacher_leave_requests")} className="w-full bg-card rounded-2xl p-4 flex items-center gap-4 border border-border shadow-sm">
          <div className="w-12 h-12 bg-blue-50 text-blue-700 rounded-2xl flex items-center justify-center flex-shrink-0"><Calendar size={22} /></div>
          <div className="text-left flex-1">
            <p className="text-foreground font-bold text-sm">{language === "gu" ? "વિદ્યાર્થી રજા અરજીઓ" : "Student Leave Requests"}</p>
            <p className="text-muted-foreground text-xs mt-0.5">{language === "gu" ? "રજા મંજૂર અથવા નામંજૂર કરો" : "Approve or decline your students' leave"}</p>
          </div>
          {pendingLeaves > 0 && <span className="bg-red-500 text-white text-[10px] font-bold min-w-5 h-5 px-1.5 rounded-full flex items-center justify-center">{pendingLeaves}</span>}
          <ChevronRight size={18} className="text-muted-foreground" />
        </motion.button>
        {/* Academic Calendar Quick Access for Teachers */}
        <div className="grid grid-cols-1 gap-3">
          <motion.button
            whileTap={{ scale: 0.97 }}
            onClick={() => onNav("academic_calendar")}
            className="bg-card rounded-2xl p-3.5 border border-border shadow-sm flex items-center gap-3 text-left active:scale-[0.98] transition-transform"
          >
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center flex-shrink-0">
              <Calendar size={20} />
            </div>
            <div className="min-w-0 flex-1">
              <p className="font-bold text-xs text-foreground truncate">
                {language === "gu" ? "શૈક્ષણિક કેલેન્ડર" : "Academic Calendar"}
              </p>
              <p className="text-[10px] text-muted-foreground truncate">
                {language === "gu" ? "પરીક્ષાઓ અને રજાઓ" : "Exams & Holidays"}
              </p>
            </div>
          </motion.button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3">
          {[["Today", `${todayClasses.length} Classes`, "Scheduled"], ["Students", String(assigned), "Assigned"]].map(([k, v, s]) => (
            <div key={k} className="bg-card rounded-2xl p-3 text-center shadow-sm border border-border">
              <p className="text-lg font-bold text-primary">{t(v)}</p>
              <p className="text-[10px] text-foreground font-semibold">{t(k)}</p>
              <p className="text-[10px] text-muted-foreground">{t(s)}</p>
            </div>
          ))}
          <button onClick={() => onNav("teacher_absent_list")} className="bg-card rounded-2xl p-3 text-center shadow-sm border border-red-200 active:scale-95 transition-transform">
            <p className="text-lg font-bold text-red-600">{absentToday}</p>
            <p className="text-[10px] text-foreground font-semibold">{language === "gu" ? "ગેરહાજર" : "Absent"}</p>
            <p className="text-[10px] text-muted-foreground flex items-center justify-center gap-0.5">{language === "gu" ? "યાદી જુઓ" : "View list"}<ChevronRight size={10} /></p>
          </button>
        </div>
        {/* Today's Classes */}
        <div>
          <SectionHeader title="Today's Schedule" />
          {todayClasses.map((c, i) => (
            <div key={i} className="bg-card rounded-2xl p-4 shadow-sm border border-border mb-2">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <p className="font-bold text-foreground">{c.class}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{c.time} · {t(c.room)}</p>
                </div>
                <span className={`text-[10px] font-bold px-2 py-1 rounded-full ${c.shift === "Morning" ? "bg-amber-50 text-amber-700" : "bg-blue-50 text-blue-700"}`}>{t(c.shift)}</span>
              </div>
              <div className="flex items-center gap-2 mb-3">
                <Users size={13} className="text-muted-foreground" />
                <span className="text-xs text-muted-foreground">{t(`${c.students} students enrolled`)}</span>
              </div>
              <div className="flex gap-2">
                <button onClick={() => onNav("teacher_attendance")} className="flex-1 bg-primary text-white rounded-xl py-2.5 text-xs font-bold">{t("Mark Attendance")}</button>
                <button onClick={() => onViewStudents(c.class)} className="flex-1 border border-border rounded-xl py-2.5 text-xs font-semibold text-foreground">{t("View Students")}</button>
                <button onClick={() => onNav("teacher_homework")} className="flex-1 bg-secondary text-primary rounded-xl py-2.5 text-xs font-semibold">{t("Assign HW")}</button>
              </div>
            </div>
          ))}
        </div>
        {/* Pending Homework */}
        <div>
          <SectionHeader title="Pending Homework" action="Assign New" onAction={() => onNav("teacher_homework")} />
          {homeworkList.slice(0, 2).map(h => (
            <div key={h.id} className="bg-card rounded-2xl p-3.5 shadow-sm border border-border mb-2 flex gap-3">
              <div className="w-9 h-9 bg-secondary rounded-xl flex items-center justify-center flex-shrink-0"><BookOpen size={16} className="text-primary" /></div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-foreground truncate">{h.title}</p>
                <p className="text-xs text-muted-foreground">{h.class} · {t(`Due: ${h.due}`)}</p>
                <div className="mt-1.5 flex items-center gap-2">
                  <div className="flex-1 h-1 bg-muted rounded-full overflow-hidden"><div className="h-full bg-primary rounded-full" style={{ width: `${Math.round((h.submitted / h.total) * 100)}%` }} /></div>
                  <span className="text-[10px] font-bold text-primary">{h.submitted}/{h.total}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
        {/* Leave Request */}
        <button onClick={() => onNav("leave_request")} className="w-full bg-amber-50 border border-amber-200 rounded-2xl py-3.5 text-sm font-semibold text-amber-700 flex items-center justify-center gap-2">
          <Calendar size={16} />{t("Apply for Leave")}
        </button>
      </div>
      <TeacherBottomNav active="teacher_dashboard" onNav={onNav} />
    </div>
  );
}

function TeacherAttendanceScreen({ onBack, classes = teacherClasses }: { onBack: () => void; classes?: string[] }) {
  const { records, saveDay } = useAttendance();
  const [date, setDate] = useState(APP_TODAY);
  const [cls, setCls] = useState(classes[0]);
  const roster = students.filter(st => st.class === cls);
  const shift = classesData.find(c => c.name === cls)?.shift ?? "Morning";
  // Start from whatever is already recorded for this class on this date
  const loadMarks = (d: string, c: string) => {
    const saved = records[d] ?? {};
    const m: Record<number, AttendanceStatus> = {};
    students.filter(st => st.class === c).forEach(st => { if (saved[st.id]) m[st.id] = saved[st.id].status; });
    return m;
  };
  const [marked, setMarked] = useState<Record<number, AttendanceStatus>>(() => loadMarks(APP_TODAY, classes[0]));
  const [reasons, setReasons] = useState<Record<number, string>>({});
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const alreadySaved = roster.length > 0 && roster.every(st => records[date]?.[st.id]);
  const unmarked = roster.filter(st => !marked[st.id]).length;
  const count = (s: AttendanceStatus) => roster.filter(st => marked[st.id] === s).length;
  const switchTo = (d: string, c: string) => { setDate(d); setCls(c); setMarked(loadMarks(d, c)); setReasons({}); setError(""); };

  const submit = () => {
    if (isHoliday(date)) return setError("Sunday is a holiday – no attendance to mark.");
    if (unmarked > 0) return setError(`Please mark all students – ${unmarked} not marked yet.`);
    const prev = records[date] ?? {};
    const marks: Record<number, AttendanceMark> = {};
    roster.forEach(st => {
      const status = marked[st.id];
      marks[st.id] = status === "Absent"
        ? { status, reason: reasons[st.id]?.trim() || prev[st.id]?.reason || "No information from guardian" }
        : { status, time: prev[st.id]?.status === status && prev[st.id]?.time ? prev[st.id].time : checkInTime(shift, st.id, status === "Late" ? 12 : 0) };
    });
    saveDay(date, marks);
    setSubmitted(true);
  };

  if (submitted) return (
    <div className="absolute inset-0 flex items-center justify-center bg-background px-6 text-center">
      <motion.div initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring" }} className="flex flex-col items-center gap-5">
        <div className="w-24 h-24 bg-primary rounded-full flex items-center justify-center shadow-2xl shadow-primary/30"><CheckCheck size={48} className="text-white" /></div>
        <div>
          <h2 className="text-2xl font-bold text-foreground mb-2">Attendance Saved!</h2>
          <p className="text-muted-foreground text-sm">{cls} · {fmtLongDate(date)}<br />{count("Present")} present, {count("Late")} late, {count("Absent")} absent. The admin dashboard is updated{count("Absent") ? " and parents of absent students have been notified" : ""}.</p>
        </div>
        <PrimaryBtn label="Back" onClick={onBack} icon={Home} />
      </motion.div>
    </div>
  );

  return (
    <div className="absolute inset-0 flex flex-col bg-background">
      <AppBar title="Mark Attendance" onBack={onBack} />
      <div className="px-4 pt-3 flex-shrink-0 space-y-2">
        <DateField value={date} onChange={d => switchTo(d, cls)} />
        <div className="bg-secondary rounded-2xl px-4 py-3 flex items-center gap-3">
          <div className="flex-1 min-w-0">
            <p className="text-xs text-muted-foreground">{cls} · {shift} Shift</p>
            <p className="text-sm font-semibold text-foreground truncate">{fmtLongDate(date)}</p>
            {alreadySaved && <p className="text-[10px] text-primary font-semibold mt-0.5">Already saved – changes will update it</p>}
          </div>
          <div className="flex gap-3 text-center">
            <div><p className="text-lg font-bold text-emerald-600">{count("Present")}</p><p className="text-[10px] text-muted-foreground">Present</p></div>
            <div><p className="text-lg font-bold text-amber-600">{count("Late")}</p><p className="text-[10px] text-muted-foreground">Late</p></div>
            <div><p className="text-lg font-bold text-red-500">{count("Absent")}</p><p className="text-[10px] text-muted-foreground">Absent</p></div>
          </div>
        </div>
      </div>
      <div className="flex gap-2 px-4 py-2 flex-shrink-0 overflow-x-auto">
        {classes.map(c => <Chip key={c} label={c} active={cls === c} onClick={() => switchTo(date, c)} />)}
      </div>
      {isHoliday(date) ? (
        <div className="flex-1 px-4"><EmptyState icon={Calendar} title="Holiday" desc="Sunday is the weekly holiday – no attendance is taken." /></div>
      ) : <>
        <div className="flex gap-4 px-4 mb-2 flex-shrink-0">
          <button onClick={() => { const nm: Record<number, AttendanceStatus> = {}; roster.forEach(s => { nm[s.id] = "Present"; }); setMarked(nm); }} className="flex-1 bg-emerald-50 text-emerald-700 rounded-xl py-2.5 text-xs font-bold">Mark All Present</button>
          <button onClick={() => setMarked({})} className="flex-1 bg-muted text-muted-foreground rounded-xl py-2.5 text-xs font-bold">Clear All</button>
        </div>
        <div className="flex-1 overflow-y-auto px-4 pb-4 space-y-2">
          {roster.map(s => {
            const st = marked[s.id];
            return (
              <div key={s.id} className="bg-card rounded-2xl px-4 py-3 shadow-sm border border-border space-y-2">
                <div className="flex items-center gap-3">
                  <Avatar initials={s.photo} />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-foreground truncate">{s.name}</p>
                    <p className="text-xs text-muted-foreground">{s.roll}</p>
                  </div>
                  <div className="flex gap-1.5">
                    {(["Present", "Late", "Absent"] as const).map(status => (
                      <button key={status} title={status} onClick={() => setMarked(m => ({ ...m, [s.id]: status }))} className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all active:scale-90 ${st === status ? (status === "Present" ? "bg-emerald-500 text-white" : status === "Late" ? "bg-amber-500 text-white" : "bg-red-500 text-white") : "bg-muted text-muted-foreground"}`}>
                        {status === "Present" ? <CheckCircle size={17} /> : status === "Late" ? <Clock size={17} /> : <XCircle size={17} />}
                      </button>
                    ))}
                  </div>
                </div>
                {st === "Absent" && (
                  <input value={reasons[s.id] ?? records[date]?.[s.id]?.reason ?? ""} onChange={e => setReasons(r => ({ ...r, [s.id]: e.target.value }))} placeholder="Reason (optional), e.g. Sick leave (informed)" className="w-full bg-muted/60 rounded-xl px-3 py-2 text-xs text-foreground outline-none" />
                )}
              </div>
            );
          })}
        </div>
      </>}
      <div className="px-4 py-4 bg-card border-t border-border flex-shrink-0">
        {error && <p className="text-xs text-red-600 font-semibold mb-2">{error}</p>}
        <PrimaryBtn label={`${alreadySaved ? "Update" : "Submit"} Attendance (${count("Present") + count("Late")}/${roster.length})`} onClick={submit} icon={Send} />
      </div>
    </div>
  );
}

function LeaveRequestScreen({ onBack }: { onBack: () => void }) {
  const [type, setType] = useState("Sick Leave");
  const [from, setFrom] = useState("2026-08-05");
  const [to, setTo] = useState("2026-08-05");
  const [reason, setReason] = useState("");
  const [file, setFile] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const days = from && to ? Math.round((new Date(to).getTime() - new Date(from).getTime()) / 86400000) + 1 : 0;
  const submit = () => {
    if (days < 1) return setError("Please choose a valid From and To date.");
    if (!reason.trim()) return setError("Please explain the reason for leave.");
    setError("");
    setSubmitted(true);
  };
  if (submitted) return (
    <div className="absolute inset-0 flex items-center justify-center bg-background px-6 text-center">
      <motion.div initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring" }} className="flex flex-col items-center gap-5">
        <div className="w-24 h-24 bg-amber-50 rounded-full flex items-center justify-center"><Clock size={52} className="text-amber-500" /></div>
        <div><h2 className="text-2xl font-bold text-foreground mb-2">Request Submitted</h2><p className="text-muted-foreground text-sm">Your {type.toLowerCase()} request for {days} {days === 1 ? "day" : "days"} has been sent to the principal for approval. You'll be notified within 24 hours.</p></div>
        <PrimaryBtn label="Back to Dashboard" onClick={onBack} icon={Home} />
      </motion.div>
    </div>
  );
  return (
    <div className="absolute inset-0 flex flex-col bg-background">
      <AppBar title="Leave Request" onBack={onBack} />
      <div className="flex-1 overflow-y-auto px-4 pt-4 pb-4 space-y-4">
        <div>
          <label className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest mb-2 block">Leave Type</label>
          <div className="grid grid-cols-2 gap-2">
            {["Sick Leave", "Personal Leave", "Emergency Leave", "Casual Leave"].map(t => (
              <button key={t} onClick={() => setType(t)} className={`py-3 rounded-2xl text-xs font-semibold transition-colors ${type === t ? "bg-primary text-white" : "bg-card border border-border text-muted-foreground"}`}>{t}</button>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <FormGroup label="From"><input type="date" value={from} onChange={e => { setFrom(e.target.value); if (to < e.target.value) setTo(e.target.value); }} className={inputCls} /></FormGroup>
          <FormGroup label="To"><input type="date" value={to} min={from} onChange={e => setTo(e.target.value)} className={inputCls} /></FormGroup>
        </div>
        {days > 0 && <p className="text-xs text-primary font-semibold -mt-2">{days} {days === 1 ? "day" : "days"} of leave</p>}
        <FormGroup label="Reason">
          <textarea rows={4} value={reason} onChange={e => setReason(e.target.value)} placeholder="Explain your reason for leave..." className={`${inputCls} resize-none`} />
        </FormGroup>
        <FormGroup label="Supporting Document (Optional)">
          <label className="w-full border-2 border-dashed border-border rounded-2xl py-5 flex items-center justify-center gap-2 text-muted-foreground cursor-pointer">
            <Paperclip size={18} /><span className="text-sm font-medium truncate max-w-[240px]">{file ?? "Attach Medical Certificate"}</span>
            <input type="file" accept="application/pdf,image/*" className="hidden" onChange={e => setFile(e.target.files?.[0]?.name ?? null)} />
          </label>
        </FormGroup>
        <div className="bg-amber-50 rounded-2xl p-3.5 flex gap-3">
          <AlertTriangle size={15} className="text-amber-600 flex-shrink-0 mt-0.5" />
          <p className="text-xs text-amber-700 font-medium leading-relaxed">Leave requests must be submitted at least 24 hours in advance unless it's an emergency. Principal Mufti Salman will review your request.</p>
        </div>
        {error && <p className="text-xs text-red-600 font-semibold">{error}</p>}
        <PrimaryBtn label="Submit Request" onClick={submit} icon={Send} />
      </div>
    </div>
  );
}

// ─── PARENT/STUDENT SCREENS ──────────────────────────────────────────────────

type StudentLeave = { id: number; studentId: number; type: string; from: string; to: string; reason: string; status: "Pending" | "Approved" | "Rejected"; appliedOn: string; reviewedBy?: string };

// Shared between the student portal (apply) and the class teacher (approve / decline)
const initialStudentLeaves: StudentLeave[] = [
  { id: 5, studentId: 4, type: "Travel / Out of Town", from: "2026-08-06", to: "2026-08-08", reason: "Going to Ahmedabad for grandmother's treatment.", status: "Pending", appliedOn: "2026-08-04" },
  { id: 4, studentId: 2, type: "Family Function", from: "2026-08-07", to: "2026-08-07", reason: "Elder sister's wedding.", status: "Pending", appliedOn: "2026-08-03" },
  { id: 3, studentId: 4, type: "Sick Leave", from: "2026-08-01", to: "2026-08-01", reason: "Stomach ache.", status: "Rejected", appliedOn: "2026-08-01", reviewedBy: "Qari Saeed Ahmed" },
  { id: 2, studentId: 1, type: "Sick Leave", from: "2026-07-30", to: "2026-07-30", reason: "Fever and cold, doctor advised rest.", status: "Approved", appliedOn: "2026-07-29", reviewedBy: "Qari Saeed Ahmed" },
  { id: 1, studentId: 1, type: "Family Function", from: "2026-07-18", to: "2026-07-19", reason: "Cousin's Nikah in Surat.", status: "Approved", appliedOn: "2026-07-15", reviewedBy: "Qari Saeed Ahmed" },
];

const fmtLeaveDate = (d: string) => new Date(d + "T00:00:00").toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
const leaveBadge = (st: string) => st === "Approved" ? "bg-emerald-50 text-emerald-700" : st === "Rejected" ? "bg-red-50 text-red-600" : "bg-amber-50 text-amber-700";
const leaveDays = (from: string, to: string) => Math.round((new Date(to).getTime() - new Date(from).getTime()) / 86400000) + 1;

function TeacherLeaveRequestsScreen({ leaves, onDecide, onBack }: { leaves: StudentLeave[]; onDecide: (id: number, status: "Approved" | "Rejected") => void; onBack: () => void }) {
  const { language } = useLanguage();
  const [filter, setFilter] = useState<"Pending" | "Approved" | "Rejected" | "All">("Pending");
  // Only students in this teacher's classes
  const mine = leaves.filter(l => teacherClasses.includes(students.find(s => s.id === l.studentId)?.class ?? ""));
  const rows = filter === "All" ? mine : mine.filter(l => l.status === filter);
  const label = (st: string) => st === "Rejected" ? "Declined" : st;
  return (
    <div className="absolute inset-0 flex flex-col bg-background">
      <AppBar title={language === "gu" ? "વિદ્યાર્થી રજા અરજીઓ" : "Student Leave Requests"} onBack={onBack} />
      <div className="px-4 py-3 flex-shrink-0">
        <div className="flex gap-2">
          {(["Pending", "Approved", "Rejected", "All"] as const).map(f => (
            <button key={f} onClick={() => setFilter(f)} className={`flex-1 py-2 rounded-xl text-xs font-semibold transition-colors ${filter === f ? "bg-primary text-white" : "bg-card border border-border text-muted-foreground"}`}>
              {label(f)}{f === "Pending" ? ` (${mine.filter(l => l.status === "Pending").length})` : ""}
            </button>
          ))}
        </div>
      </div>
      <div className="flex-1 overflow-y-auto px-4 pb-4 space-y-2.5">
        {rows.length === 0 && <EmptyState icon={CheckCircle} title={filter === "Pending" ? "No pending requests" : "No requests"} desc="Leave requests from your class students will appear here" />}
        {rows.map(l => {
          const s = students.find(st => st.id === l.studentId)!;
          return (
            <div key={l.id} className="bg-card rounded-2xl p-3.5 border border-border shadow-sm space-y-2.5">
              <div className="flex items-center gap-3">
                <Avatar initials={s.photo} />
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-foreground text-sm truncate">{s.name}</p>
                  <p className="text-[11px] text-muted-foreground">{s.roll} · {s.class} · {s.shift}</p>
                </div>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${leaveBadge(l.status)}`}>{label(l.status)}</span>
              </div>
              <div className="bg-muted/50 rounded-xl p-2.5 text-xs space-y-1">
                <div className="flex justify-between">
                  <span className="font-semibold text-foreground">{l.type}</span>
                  <span className="text-muted-foreground">{leaveDays(l.from, l.to)} {leaveDays(l.from, l.to) === 1 ? "day" : "days"}</span>
                </div>
                <p className="text-muted-foreground">{l.from === l.to ? fmtLeaveDate(l.from) : `${fmtLeaveDate(l.from)} – ${fmtLeaveDate(l.to)}`}</p>
                <p className="text-foreground">{l.reason}</p>
                <p className="text-[10px] text-muted-foreground">Applied on {fmtLeaveDate(l.appliedOn)}</p>
              </div>
              {l.status === "Pending" ? (
                <div className="flex gap-2">
                  <button onClick={() => onDecide(l.id, "Rejected")} className="flex-1 border border-red-200 text-red-600 bg-red-50 rounded-xl py-2.5 text-xs font-bold flex items-center justify-center gap-1.5 active:scale-95"><XCircle size={14} />Decline</button>
                  <button onClick={() => onDecide(l.id, "Approved")} className="flex-1 bg-primary text-white rounded-xl py-2.5 text-xs font-bold flex items-center justify-center gap-1.5 active:scale-95"><CheckCircle size={14} />Approve</button>
                </div>
              ) : (
                <p className="text-[10px] text-muted-foreground">{label(l.status)} by {l.reviewedBy}</p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function StudentLeaveScreen({ leaves, onApply, onBack }: { leaves: StudentLeave[]; onApply: (l: StudentLeave) => void; onBack: () => void }) {
  const { language } = useLanguage();
  const s = students[0];
  const [type, setType] = useState("Sick Leave");
  const [from, setFrom] = useState("2026-08-05");
  const [to, setTo] = useState("2026-08-05");
  const [reason, setReason] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const days = from && to ? leaveDays(from, to) : 0;
  const myLeaves = leaves.filter(l => l.studentId === s.id);

  const submit = () => {
    if (!from || !to || days < 1) return setError(language === "gu" ? "કૃપા કરીને સાચી તારીખો પસંદ કરો" : "Please choose a valid From and To date.");
    if (!reason.trim()) return setError(language === "gu" ? "કૃપા કરીને કારણ લખો" : "Please write the reason for leave.");
    onApply({ id: Date.now(), studentId: s.id, type, from, to, reason: reason.trim(), status: "Pending", appliedOn: "2026-08-04" });
    setError("");
    setReason("");
    setSubmitted(true);
  };

  if (submitted) return (
    <div className="absolute inset-0 flex items-center justify-center bg-background px-6 text-center">
      <motion.div initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring" }} className="flex flex-col items-center gap-5">
        <div className="w-24 h-24 bg-amber-50 rounded-full flex items-center justify-center"><Clock size={52} className="text-amber-500" /></div>
        <div>
          <h2 className="text-2xl font-bold text-foreground mb-2">{language === "gu" ? "અરજી મોકલાઈ ગઈ" : "Leave Applied"}</h2>
          <p className="text-muted-foreground text-sm">{language === "gu" ? "તમારી રજાની અરજી ઉસ્તાદને મોકલવામાં આવી છે." : `${s.name}'s leave request has been sent to the class teacher for approval.`}</p>
        </div>
        <PrimaryBtn label={language === "gu" ? "મારી અરજીઓ જુઓ" : "View My Applications"} onClick={() => setSubmitted(false)} icon={FileText} />
      </motion.div>
    </div>
  );

  return (
    <div className="absolute inset-0 flex flex-col bg-background">
      <AppBar title={language === "gu" ? "રજા માટે અરજી" : "Apply for Leave"} onBack={onBack} />
      <div className="flex-1 overflow-y-auto px-4 pt-4 pb-6 space-y-4">
        <div className="bg-secondary rounded-2xl p-3 flex items-center gap-3 border border-primary/15">
          <Avatar initials={s.photo} />
          <div className="min-w-0">
            <p className="font-semibold text-foreground text-sm">{s.name}</p>
            <p className="text-[11px] text-muted-foreground">{s.roll} · {s.class} · {s.shift} Shift</p>
          </div>
        </div>
        <div>
          <label className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest mb-2 block">{language === "gu" ? "રજાનો પ્રકાર" : "Leave Type"}</label>
          <div className="grid grid-cols-2 gap-2">
            {["Sick Leave", "Family Function", "Travel / Out of Town", "Emergency"].map(lt => (
              <button key={lt} onClick={() => setType(lt)} className={`py-3 rounded-2xl text-xs font-semibold transition-colors ${type === lt ? "bg-primary text-white" : "bg-card border border-border text-muted-foreground"}`}>{lt}</button>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <FormGroup label={language === "gu" ? "થી" : "From"}>
            <input type="date" value={from} onChange={e => { setFrom(e.target.value); if (to < e.target.value) setTo(e.target.value); }} className="w-full bg-card border border-border rounded-xl px-3 py-2.5 text-sm font-medium text-foreground outline-none focus:border-primary" />
          </FormGroup>
          <FormGroup label={language === "gu" ? "સુધી" : "To"}>
            <input type="date" value={to} min={from} onChange={e => setTo(e.target.value)} className="w-full bg-card border border-border rounded-xl px-3 py-2.5 text-sm font-medium text-foreground outline-none focus:border-primary" />
          </FormGroup>
        </div>
        {days > 0 && <p className="text-xs text-primary font-semibold -mt-2">{days} {days === 1 ? "day" : "days"} of leave</p>}
        <FormGroup label={language === "gu" ? "કારણ" : "Reason"}>
          <textarea rows={3} value={reason} onChange={e => setReason(e.target.value)} placeholder={language === "gu" ? "રજાનું કારણ લખો..." : "Write the reason for leave..."} className="w-full bg-card border border-border rounded-xl px-3 py-2.5 text-sm text-foreground outline-none focus:border-primary resize-none" />
        </FormGroup>
        {error && <p className="text-xs text-red-600 font-semibold">{error}</p>}
        <PrimaryBtn label={language === "gu" ? "અરજી મોકલો" : "Submit Leave Request"} onClick={submit} icon={Send} />

        <div className="pt-2">
          <SectionHeader title={language === "gu" ? "મારી રજાની અરજીઓ" : "My Leave Applications"} />
          <div className="space-y-2 mt-2">
            {myLeaves.map(l => (
              <div key={l.id} className="bg-card rounded-2xl p-3.5 border border-border shadow-sm">
                <div className="flex items-center justify-between">
                  <p className="font-semibold text-foreground text-sm">{l.type}</p>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${leaveBadge(l.status)}`}>{l.status === "Rejected" ? "Declined" : l.status}</span>
                </div>
                <p className="text-[11px] text-muted-foreground mt-0.5">{l.from === l.to ? fmtLeaveDate(l.from) : `${fmtLeaveDate(l.from)} – ${fmtLeaveDate(l.to)}`}</p>
                <p className="text-xs text-foreground mt-1">{l.reason}</p>
                <p className="text-[10px] text-muted-foreground mt-1">
                  {l.status === "Pending" ? "Waiting for class teacher's approval" : `${l.status === "Rejected" ? "Declined" : "Approved"} by ${l.reviewedBy}`}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function ParentDashboard({ onNav, records = feeRecordsData }: { onNav: (s: Screen) => void; records?: FeeRecord[] }) {
  const { t, language } = useLanguage();
  const s = students[0];
  const { records: attendanceRecords } = useAttendance();
  const todayMark = attendanceRecords[APP_TODAY]?.[s.id];
  const childRate = attendanceRate(attendanceRecords, s.id);
  const feeRecord = records.find(f => (f.studentId === s.id || f.name === s.name) && f.month === CURRENT_FEE_MONTH);
  const isFeeDue = feeRecord ? (feeRecord.status === "Pending" || feeRecord.status === "Overdue") : false;

  return (
    <div className="absolute inset-0 flex flex-col bg-background">
      <div className="bg-primary px-4 pt-2 pb-8 flex-shrink-0">
        <div className="flex items-center justify-between mb-4">
          <span className="text-white font-bold text-sm">{language === "gu" ? "વાલી / વિદ્યાર્થી પોર્ટલ" : "Parent / Student Portal"}</span>
          <div className="flex items-center gap-2">
            <LanguageToggle compact variant="glass" />
            <button onClick={() => onNav("notifications")} className="p-2 rounded-full bg-white/10 relative"><Bell size={18} className="text-white" /><span className="absolute top-1.5 right-1.5 w-2 h-2 bg-accent rounded-full border border-primary" /></button>
          </div>
        </div>
        <div className="bg-white/10 rounded-2xl p-4 flex items-center gap-4 border border-white/15">
          <div className="w-14 h-14 bg-accent rounded-2xl flex items-center justify-center flex-shrink-0">
            <span className="text-xl font-bold text-foreground">{s.photo}</span>
          </div>
          <div className="flex-1">
            <h2 className="text-white font-bold text-lg">{s.name}</h2>
            <p className="text-white/60 text-xs">{s.roll} · {s.class}</p>
            <div className="flex items-center gap-2 mt-1.5">
              <span className="bg-white/15 text-white/80 text-[10px] font-semibold px-2 py-0.5 rounded-full">{t(s.shift)} {t("Shift")}</span>
              <span className="bg-emerald-500/30 text-emerald-200 text-[10px] font-semibold px-2 py-0.5 rounded-full">{t("Active")}</span>
            </div>
          </div>
          <button onClick={() => onNav("student_profile_parent")} className="p-2 rounded-full bg-white/10"><Eye size={17} className="text-white" /></button>
        </div>
      </div>
      <div className="flex-1 overflow-y-auto px-4 pt-4 pb-24 space-y-4">
        <div className="grid grid-cols-3 gap-3">
          {[[`${childRate}%`, "Attendance", "Last 30 days"], ["4/5", "Homework", "Submitted"], ["87%", "Last Exam", "July 2026"]].map(([v, k, sub]) => (
            <div key={k} className="bg-card rounded-2xl p-3 text-center border border-border shadow-sm">
              <p className="text-xl font-bold text-primary">{v}</p>
              <p className="text-[10px] text-foreground font-semibold mt-0.5">{t(k)}</p>
              <p className="text-[10px] text-muted-foreground">{t(sub)}</p>
            </div>
          ))}
        </div>

        {/* Red Highlighted Fee Reminder (Shown ONLY if fee is due/pending/overdue) */}
        {isFeeDue && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-rose-50 dark:bg-rose-950/40 border-2 border-rose-500/40 dark:border-rose-700/60 rounded-2xl p-3.5 shadow-sm relative overflow-hidden flex items-start gap-3"
          >
            <div className="w-10 h-10 rounded-xl bg-rose-500/15 border border-rose-500/30 flex items-center justify-center flex-shrink-0 text-rose-600 dark:text-rose-400 mt-0.5">
              <AlertCircle size={22} className="animate-pulse" />
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <span className="text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full bg-rose-600 text-white shadow-xs">
                  {language === "gu" ? "⚠️ ફી બાકી છે (Fee Due)" : "⚠️ Fee Due Reminder"}
                </span>
                <span className="text-[10px] font-bold text-rose-700 dark:text-rose-300">
                  {feeRecord?.month || "August 2026"}
                </span>
              </div>

              <div className="mt-1 flex items-baseline justify-between gap-2">
                <p className="text-sm font-black text-rose-950 dark:text-rose-100">
                  {language === "gu" ? "માસિક ફી બાકી:" : "Monthly Fee Due:"}{" "}
                  <span className="text-rose-600 dark:text-rose-400 text-base font-black">₹{feeRecord?.amount || 1200}</span>
                </p>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-rose-200/70 dark:bg-rose-900/60 text-rose-800 dark:text-rose-200">
                  {feeRecord?.status === "Overdue" ? (language === "gu" ? "મુદત વીતી ગઈ છે" : "Overdue") : (language === "gu" ? "બાકી છે" : "Pending")}
                </span>
              </div>

              <p className="text-[11px] text-rose-800/80 dark:text-rose-300/80 mt-0.5 leading-snug">
                {language === "gu"
                  ? "કૃપા કરીને આ મહિનાની ફી સમયસર જમા કરાવો અથવા ઑનલાઇન ચુકવો."
                  : "Please clear the pending fee before 10th August to avoid late charges."}
              </p>

              <div className="mt-2.5 flex items-center gap-2">
                <button
                  onClick={() => onNav("parent_fees")}
                  className="bg-rose-600 hover:bg-rose-700 active:scale-95 text-white font-bold text-xs px-3.5 py-1.5 rounded-xl shadow-xs transition-all flex items-center gap-1.5"
                >
                  <span>{language === "gu" ? "હમણાં ચૂકવો / વિગતો જુઓ" : "Pay Now / View Details"}</span>
                  <ChevronRight size={14} />
                </button>
              </div>
            </div>
          </motion.div>
        )}

        {/* Today Alert */}
        <button onClick={() => onNav("parent_attendance")} className={`w-full text-left rounded-2xl p-4 flex items-start gap-3 border ${!todayMark ? "bg-muted border-border" : todayMark.status === "Absent" ? "bg-red-50 border-red-200" : todayMark.status === "Late" ? "bg-amber-50 border-amber-200" : "bg-secondary border-primary/20"}`}>
          <div className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${!todayMark ? "bg-muted-foreground" : todayMark.status === "Absent" ? "bg-red-500" : todayMark.status === "Late" ? "bg-amber-500" : "bg-primary"}`}>
            {todayMark?.status === "Absent" ? <XCircle size={17} className="text-white" /> : todayMark?.status === "Late" ? <Clock size={17} className="text-white" /> : <CheckCircle size={17} className="text-white" />}
          </div>
          <div>
            <p className={`font-semibold text-sm ${!todayMark ? "text-foreground" : todayMark.status === "Absent" ? "text-red-700" : todayMark.status === "Late" ? "text-amber-800" : "text-primary"}`}>
              {!todayMark ? "Attendance not marked yet" : todayMark.status === "Absent" ? "Absent Today" : todayMark.status === "Late" ? "Late Today" : t("Present Today ✓")}
            </p>
            <p className="text-xs text-muted-foreground mt-0.5">
              {!todayMark ? `${s.shift} shift attendance will appear once the teacher marks it.` : todayMark.status === "Absent" ? (todayMark.reason ?? "Absent") : `Checked in for ${s.shift} shift at ${todayMark.time}`}
            </p>
          </div>
        </button>
        {/* Apply for Leave */}
        <motion.button whileTap={{ scale: 0.98 }} onClick={() => onNav("student_leave")} className="w-full bg-card rounded-2xl p-4 flex items-center gap-4 border border-border shadow-sm">
          <div className="w-11 h-11 bg-blue-50 text-blue-700 rounded-2xl flex items-center justify-center flex-shrink-0"><Calendar size={20} /></div>
          <div className="text-left flex-1">
            <p className="text-foreground font-bold text-sm">{language === "gu" ? "રજા માટે અરજી કરો" : "Apply for Leave"}</p>
            <p className="text-muted-foreground text-xs mt-0.5">{language === "gu" ? "રજાની અરજી મોકલો અને સ્થિતિ જુઓ" : "Send a leave request & track its status"}</p>
          </div>
          <ChevronRight size={18} className="text-muted-foreground" />
        </motion.button>
        {/* ─── TODAY'S HIFZ SABAK & KAIFIYAT CARD FOR PARENT ─────────────────── */}
        <div className="bg-card rounded-2xl p-4 border border-border shadow-sm space-y-3.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-foreground uppercase tracking-wider flex items-center gap-1.5">
              <Star size={15} className="text-amber-500 fill-amber-500" /> {language === "gu" ? "આજનો સબક અને કૈફિયત (Hifz Daily Diary)" : "Today's Sabak & Kaifiyat"}
            </span>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
              Mumtaz (5★)
            </span>
          </div>

          {/* 3-Session Quick Summary Box */}
          <div className="space-y-2">
            {/* 1. Sabak */}
            <div className="bg-emerald-50/70 dark:bg-emerald-950/30 p-2.5 rounded-xl border border-emerald-200/60">
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-[10px] font-bold text-emerald-900 dark:text-emerald-200 block">
                    {language === "gu" ? "૧. સબક (નવો પાઠ) • ફજર" : "1. Sabak (New Lesson) • Morning"}
                  </span>
                  <p className="text-xs font-bold text-foreground">
                    Para 7 • Surah Al-Ma'idah (Ayah 83-96)
                  </p>
                </div>
                <span className="text-[10px] font-bold text-emerald-700 dark:text-emerald-300">
                  18 {language === "gu" ? "લીટીઓ" : "Lines"}
                </span>
              </div>
              <div className="flex items-center gap-2 text-[10px] text-muted-foreground mt-1">
                <span className="bg-emerald-200/70 dark:bg-emerald-900 text-emerald-900 dark:text-emerald-200 px-1.5 py-0.2 rounded font-semibold">
                  0 {language === "gu" ? "ભૂલ" : "Mistakes"}
                </span>
                <span>•</span>
                <span>1 {language === "gu" ? "અટકન (અટકવું)" : "Atkan"}</span>
                <span>•</span>
                <span className="text-emerald-600 dark:text-emerald-400 font-medium">96% {language === "gu" ? "તજવીદ" : "Tajweed"}</span>
              </div>
            </div>

            {/* 2. Sabak Para & 3. Daur Mini Grid */}
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="bg-amber-50/70 dark:bg-amber-950/30 p-2.5 rounded-xl border border-amber-200/60">
                <span className="text-[10px] font-bold text-amber-900 dark:text-amber-200 block">
                  {language === "gu" ? "૨. સબક પારો (સબકી)" : "2. Sabak Para (Sabki)"}
                </span>
                <p className="font-bold text-[11px] text-foreground truncate">Para 6 First Half</p>
                <p className="text-[9px] text-muted-foreground mt-0.5">120 {language === "gu" ? "લીટીઓ" : "Lines"} • 1 {language === "gu" ? "ભૂલ" : "Mistake"} (4★)</p>
              </div>

              <div className="bg-purple-50/70 dark:bg-purple-950/30 p-2.5 rounded-xl border border-purple-200/60">
                <span className="text-[10px] font-bold text-purple-900 dark:text-purple-200 block">
                  {language === "gu" ? "૩. દૌર (જૂની રિવિઝન)" : "3. Daur (Old Rev.)"}
                </span>
                <p className="font-bold text-[11px] text-foreground truncate">Para 1 & 2 Full</p>
                <p className="text-[9px] text-muted-foreground mt-0.5">240 {language === "gu" ? "લીટીઓ" : "Lines"} • 0 {language === "gu" ? "ભૂલ" : "Mistakes"} (5★)</p>
              </div>
            </div>
          </div>

          {/* Teacher's Kaifiyat Observation */}
          <div className="bg-muted/50 p-2.5 rounded-xl border border-border/60">
            <span className="text-[9px] font-bold text-muted-foreground uppercase tracking-wider block mb-0.5">
              {language === "gu" ? "ઉસ્તાદની આજની કૈફિયત નોંધ (Teacher Remarks):" : "Today's Teacher Observation (Kaifiyat):"}
            </span>
            <p className="text-xs text-foreground italic">
              "MashaAllah recited with sharp memory, exact vocal makharij, and clear Ghunnah."
            </p>
            <div className="flex items-center justify-between pt-1.5 mt-1 border-t border-border/40 text-[10px]">
              <span className="text-muted-foreground">04 Aug 2026 (13 Rabi' I 1448)</span>
              <span className="font-serif font-bold text-primary">Qari Saeed Ahmed ✓</span>
            </div>
          </div>

          {/* Direct CTA button to full Diary */}
          <button
            onClick={() => onNav("hifz_kaifiyat")}
            className="w-full bg-primary/10 hover:bg-primary/20 text-primary py-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all active:scale-[0.98]"
          >
            <Table size={14} />
            {language === "gu" ? "સંપૂર્ણ દિવસવાર ડાયરી અને રજિસ્ટર જુઓ" : "Open Full Day-by-Day Hifz Diary & Register"}
            <ChevronRight size={14} />
          </button>
        </div>

        {/* Academic Calendar Alert Card for Student/Parent */}
        <div
          onClick={() => onNav("academic_calendar")}
          className="bg-gradient-to-r from-blue-900 to-indigo-950 rounded-2xl p-4 text-white shadow-sm flex items-center justify-between cursor-pointer active:scale-[0.98] transition-transform"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/15 border border-white/20 flex items-center justify-center text-amber-300 flex-shrink-0">
              <Calendar size={20} />
            </div>
            <div>
              <span className="text-[9px] font-black uppercase tracking-wider text-amber-300 block">
                {language === "gu" ? "શૈક્ષણિક કેલેન્ડર · આગામી કાર્યક્રમો" : "ACADEMIC CALENDAR & EXAMS"}
              </span>
              <p className="font-bold text-sm text-white">
                {language === "gu" ? "વાર્ષિક કેલેન્ડર અને પરીક્ષા સમયપત્રક" : "Madrasa Academic Calendar 2026–27"}
              </p>
              <p className="text-[10px] text-white/70">
                {language === "gu" ? "આગામી પરીક્ષાઓ, રજાઓ અને કાર્યક્રમો જુઓ" : "View exam dates, holidays & special events"}
              </p>
            </div>
          </div>
          <ChevronRight size={18} className="text-white/60 flex-shrink-0" />
        </div>

        {/* Quick Links */}
        <div className="grid grid-cols-2 gap-3">
          {[
            { label: "Hifz 3-Term Kaifiyat", icon: Star, s: "hifz_kaifiyat" as Screen, desc: "Sabak, Sabki, Daur" },
            { label: "Academic Calendar", icon: Calendar, s: "academic_calendar" as Screen, desc: "Exams & Holidays" },
            { label: "Fee Status", icon: FileText, s: "parent_fees" as Screen, desc: "Invoices & Receipts" },
            { label: "Attendance", icon: CheckSquare, s: "parent_attendance" as Screen, desc: "View full record" },
            { label: "Results", icon: Award, s: "marksheet" as Screen, desc: "Digital marksheet" },
            { label: "Homework", icon: BookOpen, s: "homework" as Screen, desc: "Pending tasks" },
            { label: "Timetable", icon: Clock, s: "timetable" as Screen, desc: "Class schedule" },
            { label: "Quran Progress", icon: BookOpen, s: "quran_progress" as Screen, desc: "Para-wise completion" },
            { label: "Progress Report", icon: TrendingUp, s: "progress_analytics" as Screen, desc: "Monthly analytics" },
            { label: "Apply for Leave", icon: Calendar, s: "student_leave" as Screen, desc: "Request & track leave" },
          ].map(a => (
            <motion.button key={a.label} whileTap={{ scale: 0.96 }} onClick={() => onNav(a.s)} className="bg-card rounded-2xl p-4 text-left shadow-sm border border-border active:scale-[0.98] transition-transform">
              <div className="w-10 h-10 bg-secondary rounded-xl flex items-center justify-center mb-2.5"><a.icon size={18} className="text-primary" /></div>
              <p className="font-semibold text-foreground text-sm">{t(a.label)}</p>
              <p className="text-[10px] text-muted-foreground mt-0.5">{t(a.desc)}</p>
            </motion.button>
          ))}
        </div>
        {/* Notices */}
        <div>
          <SectionHeader title="Latest Notices" action="All" onAction={() => onNav("announcements")} />
          {announcements.slice(0, 2).map(a => (
            <div key={a.id} onClick={() => onNav("announcements")} className="bg-card rounded-2xl p-3.5 border border-border shadow-sm mb-2 flex gap-3">
              <div className="w-2 h-2 bg-primary rounded-full mt-1.5 flex-shrink-0" />
              <div>
                <p className="text-sm font-semibold text-foreground">{a.title}</p>
                <p className="text-xs text-muted-foreground mt-0.5 line-clamp-2">{a.body}</p>
                <p className="text-[10px] text-muted-foreground/60 mt-1">{a.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <ParentBottomNav active="parent_dashboard" onNav={onNav} />
    </div>
  );
}

function ParentAttendanceScreen({ onBack }: { onBack: () => void }) {
  const { records } = useAttendance();
  const s = students[0];
  const rate = attendanceRate(records, s.id);
  const period = Object.keys(records).filter(d => d >= RECORD_FROM && d <= APP_TODAY);
  const count = (st: AttendanceStatus) => period.filter(d => records[d][s.id]?.status === st).length;
  const holidays = (() => {
    let n = 0;
    const d = new Date(RECORD_FROM + "T00:00:00");
    const end = new Date(APP_TODAY + "T00:00:00");
    while (d <= end) { if (d.getDay() === 0) n++; d.setDate(d.getDate() + 1); }
    return n;
  })();
  const days = recentDays(records, s.id, 10);
  return (
    <div className="absolute inset-0 flex flex-col bg-background">
      <AppBar title="Attendance Record" onBack={onBack} />
      <div className="flex-1 overflow-y-auto px-4 pt-4 pb-6 space-y-4">
        <div className="bg-card rounded-2xl p-4 shadow-sm border border-border flex items-center gap-4">
          <div className="relative w-24 h-24 flex-shrink-0">
            <PieChart width={96} height={96}>
              <Pie data={[{ value: rate }, { value: 100 - rate }]} cx={44} cy={44} innerRadius={28} outerRadius={44} dataKey="value" strokeWidth={0}>
                <Cell fill="#0D6B4E" /><Cell fill="#EEF1EC" />
              </Pie>
            </PieChart>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-base font-black text-primary">{rate}%</span>
              <span className="text-[8px] text-muted-foreground">Present</span>
            </div>
          </div>
          <div className="flex-1 space-y-2">
            <p className="text-[10px] text-muted-foreground font-semibold uppercase tracking-wide">{fmtShortDate(RECORD_FROM)} – {fmtShortDate(APP_TODAY)}</p>
            {[["Present Days", count("Present"), "text-emerald-600"], ["Late", count("Late"), "text-amber-600"], ["Absent Days", count("Absent"), "text-red-500"], ["Holidays", holidays, "text-blue-600"]].map(([l, v, c]) => (
              <div key={l as string} className="flex justify-between items-center">
                <span className="text-xs text-muted-foreground">{l}</span>
                <span className={`text-sm font-bold ${c}`}>{v}</span>
              </div>
            ))}
          </div>
        </div>
        <div>
          <SectionHeader title="Recent Attendance" />
          <div className="space-y-2">
            {days.map(d => {
              const label = d.holiday ? "Holiday" : d.mark?.status ?? "Not marked";
              return (
                <div key={d.date} className="bg-card rounded-xl px-4 py-3 flex items-center gap-3 border border-border">
                  <div className="w-10 text-center">
                    <p className="text-xs font-bold text-foreground">{fmtShortDate(d.date).split(" ")[0]}</p>
                    <p className="text-[10px] text-muted-foreground">{fmtShortDate(d.date).split(" ")[1]}</p>
                  </div>
                  <div className="w-px h-8 bg-border" />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-foreground">{weekdayShort(d.date)}</p>
                    {!d.holiday && d.mark && <p className="text-[10px] text-muted-foreground truncate">{d.mark.status === "Absent" ? d.mark.reason : `Checked in ${d.mark.time}`}</p>}
                  </div>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${statusBadge(label)}`}>{label}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

function ProgressAnalyticsScreen({ onBack }: { onBack: () => void }) {
  return (
    <div className="absolute inset-0 flex flex-col bg-background">
      <AppBar title="Progress Analytics" onBack={onBack} />
      <div className="flex-1 overflow-y-auto px-4 pt-4 pb-6 space-y-4">
        <div className="bg-card rounded-2xl p-4 border border-border shadow-sm">
          <SectionHeader title="Overall Performance" />
          <ResponsiveContainer width="100%" height={180}>
            <RadarChart data={radarData} outerRadius={70}>
              <PolarGrid stroke="rgba(0,0,0,0.06)" />
              <PolarAngleAxis dataKey="subject" tick={{ fontSize: 10, fill: "#5E7268" }} />
              <Radar dataKey="A" stroke="#0D6B4E" fill="#0D6B4E" fillOpacity={0.2} strokeWidth={2.5} />
            </RadarChart>
          </ResponsiveContainer>
        </div>
        <div className="bg-card rounded-2xl p-4 border border-border shadow-sm">
          <SectionHeader title="Attendance Trend" />
          <ResponsiveContainer width="100%" height={110}>
            <LineChart data={monthlyTrend}>
              <XAxis dataKey="month" tick={{ fontSize: 10, fill: "#5E7268" }} axisLine={false} tickLine={false} />
              <YAxis domain={[75, 100]} hide />
              <Tooltip contentStyle={{ borderRadius: 10, fontSize: 11 }} />
              <Line type="monotone" dataKey="rate" stroke="#0D6B4E" strokeWidth={2.5} dot={{ fill: "#0D6B4E", r: 3 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <div className="bg-card rounded-2xl p-4 border border-border shadow-sm space-y-3">
          <SectionHeader title="Subject Performance" />
          {examResults.map(r => {
            const p = Math.round((r.marks / r.total) * 100);
            return (
              <div key={r.subject}>
                <div className="flex justify-between mb-1">
                  <span className="text-xs font-medium text-foreground">{r.subject}</span>
                  <span className={`text-xs font-bold ${p >= 80 ? "text-primary" : p >= 65 ? "text-amber-600" : "text-red-500"}`}>{r.marks}%</span>
                </div>
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <motion.div initial={{ width: 0 }} animate={{ width: `${p}%` }} transition={{ duration: 0.8 }} className={`h-full rounded-full ${p >= 80 ? "bg-primary" : p >= 65 ? "bg-amber-500" : "bg-red-400"}`} />
                </div>
              </div>
            );
          })}
        </div>
        <div className="bg-secondary rounded-2xl p-4 flex gap-3">
          <Award size={20} className="text-primary flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-bold text-primary mb-0.5">Teacher's Remarks</p>
            <p className="text-xs text-primary/70 leading-relaxed">Ahmed is performing exceptionally well in Memorization (95%). Focus more on Arabic to improve overall score. Keep attending regularly!</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TimetableScreen({ onBack }: { onBack: () => void }) {
  const shifts = [
    { name: "Morning Shift", time: "7:00 AM – 9:00 AM", color: "bg-amber-50 border-amber-200", textColor: "text-amber-700", classes: [{ subject: "Quran Para 4–10", teacher: "Qari Saeed Ahmed", room: "Hall B" }] },
    { name: "Afternoon Shift", time: "2:30 PM – 4:30 PM", color: "bg-blue-50 border-blue-200", textColor: "text-blue-700", classes: [{ subject: "Amma – Tajweed", teacher: "Maulana Zubair", room: "Hall A" }] },
    { name: "Evening Extra", time: "7:30 PM – 9:30 PM", color: "bg-purple-50 border-purple-200", textColor: "text-purple-700", classes: [] },
  ];
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const [activeDay, setActiveDay] = useState("Mon");
  return (
    <div className="absolute inset-0 flex flex-col bg-background">
      <AppBar title="Class Timetable" onBack={onBack} />
      <div className="flex gap-1.5 px-4 py-3 overflow-x-auto flex-shrink-0">
        {days.map(d => <button key={d} onClick={() => setActiveDay(d)} className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-colors whitespace-nowrap ${activeDay === d ? "bg-primary text-white" : "bg-card border border-border text-muted-foreground"}`}>{d}</button>)}
      </div>
      <div className="flex-1 overflow-y-auto px-4 pb-6 space-y-4">
        {shifts.map(s => (
          <div key={s.name}>
            <div className={`${s.color} border rounded-2xl p-3 mb-2`}>
              <p className={`font-bold text-sm ${s.textColor}`}>{s.name}</p>
              <p className={`text-xs ${s.textColor} opacity-70 mt-0.5`}>{s.time}</p>
            </div>
            {s.classes.length === 0 ? (
              <div className="bg-card border border-dashed border-border rounded-2xl p-4 text-center">
                <p className="text-xs text-muted-foreground">No class scheduled</p>
              </div>
            ) : s.classes.map((c, i) => (
              <div key={i} className="bg-card rounded-2xl p-4 shadow-sm border border-border flex items-center gap-3">
                <div className="w-1.5 h-12 bg-primary rounded-full flex-shrink-0" />
                <div className="flex-1">
                  <p className="font-semibold text-foreground">{c.subject}</p>
                  <p className="text-xs text-muted-foreground">{c.teacher}</p>
                  <p className="text-[10px] text-muted-foreground/60 mt-0.5">{c.room}</p>
                </div>
                <span className="text-[10px] bg-secondary text-primary font-semibold px-2 py-0.5 rounded-full">{c.room}</span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── UTILITY SCREENS ──────────────────────────────────────────────────────────

function EmptyState({ icon: Icon, title, desc, action, onAction }: { icon: React.ElementType; title: string; desc: string; action?: string; onAction?: () => void }) {
  const { t } = useLanguage();
  return (
    <div className="flex flex-col items-center justify-center py-16 px-6 text-center">
      <div className="w-20 h-20 bg-muted rounded-3xl flex items-center justify-center mb-4"><Icon size={36} className="text-muted-foreground/50" /></div>
      <h3 className="font-bold text-foreground text-base mb-2">{t(title)}</h3>
      <p className="text-sm text-muted-foreground mb-6 leading-relaxed">{t(desc)}</p>
      {action && <button onClick={onAction} className="bg-primary text-white px-6 py-3 rounded-2xl text-sm font-semibold">{t(action)}</button>}
    </div>
  );
}

function ErrorStateScreen({ onBack, onRetry }: { onBack: () => void; onRetry: () => void }) {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center bg-background px-6 text-center">
      <motion.div initial={{ scale: 0.7, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="flex flex-col items-center gap-5">
        <div className="w-24 h-24 bg-red-50 rounded-full flex items-center justify-center"><WifiOff size={44} className="text-red-400" /></div>
        <div><h2 className="text-xl font-bold text-foreground mb-2">Connection Error</h2><p className="text-muted-foreground text-sm leading-relaxed">Unable to connect to the server. Please check your internet connection and try again.</p></div>
        <div className="bg-muted rounded-2xl p-3 w-full text-xs text-muted-foreground font-mono">Error: Network request failed (502)</div>
        <div className="flex gap-3 w-full">
          <OutlineBtn label="Go Back" onClick={onBack} />
          <button onClick={onRetry} className="flex-1 bg-primary text-white rounded-2xl py-3.5 text-sm font-semibold flex items-center justify-center gap-2"><RefreshCw size={16} />Retry</button>
        </div>
      </motion.div>
    </div>
  );
}

function SkeletonListScreen({ onBack, title }: { onBack: () => void; title: string }) {
  return (
    <div className="absolute inset-0 flex flex-col bg-background">
      <AppBar title={title} onBack={onBack} />
      <div className="px-4 py-3"><div className="bg-muted rounded-2xl h-12 animate-pulse" /></div>
      <div className="px-4 space-y-3 pt-2">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="bg-card rounded-2xl p-4 border border-border flex items-center gap-3" style={{ opacity: 1 - i * 0.12 }}>
            <div className="w-12 h-12 bg-muted rounded-full animate-pulse" />
            <div className="flex-1 space-y-2">
              <div className="h-3.5 bg-muted rounded-full animate-pulse w-3/4" />
              <div className="h-2.5 bg-muted rounded-full animate-pulse w-1/2" />
              <div className="h-1.5 bg-muted rounded-full animate-pulse w-full" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function NotificationsScreen({ onBack }: { onBack: () => void }) {
  const [items, setItems] = useState(notifications);
  return (
    <div className="absolute inset-0 flex flex-col bg-background">
      <AppBar title="Notifications" onBack={onBack} right={<button onClick={() => setItems([])} className="text-xs text-primary font-semibold">Clear all</button>} />
      <div className="flex-1 overflow-y-auto px-4 pt-3 pb-4">
        {items.length === 0 ? <EmptyState icon={Bell} title="All caught up!" desc="You have no notifications at this time." /> : (
          <div className="space-y-2">
            {items.map((n, i) => (
              <motion.div key={n.id} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }} className="bg-card rounded-2xl p-4 shadow-sm border border-border flex items-start gap-3">
                <div className="w-10 h-10 bg-muted rounded-xl flex items-center justify-center flex-shrink-0"><n.icon size={18} className={n.color} /></div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground leading-relaxed">{n.text}</p>
                  <p className="text-[10px] text-muted-foreground mt-1">{n.time}</p>
                </div>
                <button onClick={() => setItems(prev => prev.filter(x => x.id !== n.id))} className="p-1 rounded-full hover:bg-muted"><X size={14} className="text-muted-foreground" /></button>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

const roleProfiles: Record<string, { name: string; initials: string; title: string; email: string; phone: string }> = {
  admin: { name: "Mufti Salman", initials: "MS", title: "Administrator", email: "mufti.salman@markazmaktab.org", phone: "+91 98100 10001" },
  principal: { name: "Mufti Salman", initials: "MS", title: "Principal", email: "mufti.salman@markazmaktab.org", phone: "+91 98100 10001" },
  teacher: { name: "Qari Saeed Ahmed", initials: "QS", title: "Teacher · Quran Recitation", email: "qari.saeed@markazmaktab.org", phone: "+91 98100 12345" },
  parent: { name: "Muhammad Bilal", initials: "MB", title: "Parent of Ahmed Bilal (MD-001)", email: "muhammad.bilal@gmail.com", phone: "+91 98765 43210" },
};

function SettingsScreen({ onBack, onLogout, darkMode, setDarkMode, role = "admin" }: { onBack: () => void; onLogout: () => void; darkMode: boolean; setDarkMode: (v: boolean) => void; role?: Role }) {
  const { language, t } = useLanguage();
  const [langModalOpen, setLangModalOpen] = useState(false);
  const [profile, setProfile] = useState(roleProfiles[role ?? "admin"]);
  const [push, setPush] = useState(true);
  const [sms, setSms] = useState(false);
  const [sheet, setSheet] = useState<null | "profile" | "password" | "phone" | "privacy" | "rate">(null);
  const [draft, setDraft] = useState({ name: profile.name, email: profile.email, phone: profile.phone, current: "", next: "", confirm: "", otp: "" });
  const [error, setError] = useState("");
  const [toast, showToast] = useToast();
  const open = (s: typeof sheet) => { setDraft({ name: profile.name, email: profile.email, phone: profile.phone, current: "", next: "", confirm: "", otp: "" }); setError(""); setSheet(s); };
  const chevron = <ChevronRight size={16} className="text-muted-foreground" />;

  const groups = [
    { label: t("account"), items: [
      { icon: User, label: t("editProfile"), right: chevron, onClick: () => open("profile") },
      { icon: Lock, label: t("changePassword"), right: chevron, onClick: () => open("password") },
      { icon: Phone, label: t("updatePhone"), right: chevron, onClick: () => open("phone") },
    ]},
    { label: t("preferences"), items: [
      { icon: darkMode ? Moon : Sun, label: t("darkMode"), right: <Toggle on={darkMode} onToggle={() => setDarkMode(!darkMode)} /> },
      { icon: Bell, label: t("pushNotifications"), right: <Toggle on={push} onToggle={() => setPush(!push)} /> },
      { icon: MessageCircle, label: t("smsAlerts"), right: <Toggle on={sms} onToggle={() => setSms(!sms)} /> },
      {
        icon: Globe,
        label: t("language"),
        right: (
          <button
            onClick={() => setLangModalOpen(true)}
            className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary text-primary text-xs font-semibold hover:bg-secondary/80 transition-all active:scale-95"
          >
            <span>{language === "gu" ? "ગુજરાતી" : "English"}</span>
            <ChevronRight size={13} className="opacity-60" />
          </button>
        )
      },
    ]},
    { label: t("system"), items: [
      { icon: Shield, label: t("privacySecurity"), right: chevron, onClick: () => open("privacy") },
      { icon: Info, label: t("aboutMarkaz"), right: <span className="text-xs text-muted-foreground">v2.0</span> },
      { icon: Star, label: t("rateApp"), right: chevron, onClick: () => open("rate") },
      { icon: RotateCcw, label: language === "gu" ? "ડેમો ડેટા રીસેટ કરો" : "Reset Demo Data", right: chevron, onClick: () => { if (window.confirm("Reset all demo data (fees, leaves, homework, diary) to the original sample?")) resetDemoData(); } },
    ]},
  ];

  const saveProfile = () => {
    if (!draft.name.trim() || !draft.email.includes("@")) return setError("Please enter your name and a valid email.");
    setProfile({ ...profile, name: draft.name.trim(), email: draft.email.trim() });
    setSheet(null);
    showToast("Profile updated");
  };
  const savePassword = () => {
    if (!draft.current) return setError("Please enter your current password.");
    if (draft.next.length < 8) return setError("New password must be at least 8 characters.");
    if (draft.next !== draft.confirm) return setError("New passwords do not match.");
    setSheet(null);
    showToast("Password changed");
  };
  const savePhone = () => {
    if (draft.phone.replace(/\D/g, "").length < 10) return setError("Please enter a valid 10-digit phone number.");
    if (draft.otp.length !== 4) return setError("Enter the 4-digit OTP sent to the new number.");
    setProfile({ ...profile, phone: draft.phone });
    setSheet(null);
    showToast("Phone number updated");
  };

  return (
    <div className="absolute inset-0 flex flex-col bg-background">
      <AppBar title={t("settings")} onBack={onBack} />
      <div className="flex-1 overflow-y-auto pb-6">
        <div className="px-4 py-5">
          <div className="bg-card rounded-2xl p-4 border border-border flex items-center gap-4">
            <div className="w-14 h-14 bg-primary rounded-2xl flex items-center justify-center flex-shrink-0"><span className="text-xl font-bold text-white">{profile.initials}</span></div>
            <div className="flex-1 min-w-0">
              <p className="font-bold text-foreground">{profile.name}</p>
              <p className="text-xs text-muted-foreground">{profile.title}</p>
              <p className="text-xs text-primary font-semibold mt-0.5 truncate">{profile.email}</p>
            </div>
            <button onClick={() => open("profile")} className="p-2 rounded-full bg-muted"><Edit2 size={16} className="text-muted-foreground" /></button>
          </div>
        </div>
        {groups.map(g => (
          <div key={g.label} className="px-4 mb-5">
            <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-2 px-1">{g.label}</p>
            <div className="bg-card rounded-2xl border border-border overflow-hidden">
              {g.items.map((item, i, arr) => {
                const cls = `w-full flex items-center gap-3 px-4 py-3.5 text-left ${i < arr.length - 1 ? "border-b border-border/50" : ""}`;
                const body = <>
                  <div className="w-8 h-8 bg-secondary rounded-xl flex items-center justify-center flex-shrink-0"><item.icon size={16} className="text-primary" /></div>
                  <span className="text-sm font-medium text-foreground flex-1">{item.label}</span>
                  {item.right}
                </>;
                return "onClick" in item && item.onClick
                  ? <button key={item.label} onClick={item.onClick} className={`${cls} active:bg-muted/50`}>{body}</button>
                  : <div key={item.label} className={cls}>{body}</div>;
              })}
            </div>
          </div>
        ))}
        <div className="px-4">
          <button onClick={onLogout} className="w-full border border-red-200 bg-red-50 rounded-2xl py-3.5 text-sm font-semibold text-red-600 flex items-center justify-center gap-2"><LogOut size={16} />{t("signOut")}</button>
          <p className="text-center text-[10px] text-muted-foreground mt-4">Markaz Maktab v2.0 · Maktab Management System</p>
        </div>
      </div>
      {sheet === "profile" && (
        <Sheet title={t("editProfile")} onClose={() => setSheet(null)}>
          <FormGroup label="Full Name"><input value={draft.name} onChange={e => setDraft({ ...draft, name: e.target.value })} className={inputCls} /></FormGroup>
          <FormGroup label="Email"><input type="email" value={draft.email} onChange={e => setDraft({ ...draft, email: e.target.value })} className={inputCls} /></FormGroup>
          {error && <p className="text-xs text-red-600 font-semibold">{error}</p>}
          <PrimaryBtn label="Save Profile" icon={CheckCircle} onClick={saveProfile} />
        </Sheet>
      )}
      {sheet === "password" && (
        <Sheet title={t("changePassword")} onClose={() => setSheet(null)}>
          <FormGroup label="Current Password"><input type="password" value={draft.current} onChange={e => setDraft({ ...draft, current: e.target.value })} className={inputCls} /></FormGroup>
          <FormGroup label="New Password"><input type="password" value={draft.next} onChange={e => setDraft({ ...draft, next: e.target.value })} placeholder="At least 8 characters" className={inputCls} /></FormGroup>
          <FormGroup label="Confirm New Password"><input type="password" value={draft.confirm} onChange={e => setDraft({ ...draft, confirm: e.target.value })} className={inputCls} /></FormGroup>
          {error && <p className="text-xs text-red-600 font-semibold">{error}</p>}
          <PrimaryBtn label="Update Password" icon={Lock} onClick={savePassword} />
        </Sheet>
      )}
      {sheet === "phone" && (
        <Sheet title={t("updatePhone")} onClose={() => setSheet(null)}>
          <p className="text-xs text-muted-foreground">Current: {profile.phone}</p>
          <FormGroup label="New Phone Number"><input type="tel" value={draft.phone} onChange={e => setDraft({ ...draft, phone: e.target.value })} className={inputCls} /></FormGroup>
          <FormGroup label="OTP"><input inputMode="numeric" maxLength={4} value={draft.otp} onChange={e => setDraft({ ...draft, otp: e.target.value.replace(/\D/g, "") })} placeholder="4-digit code" className={inputCls} /></FormGroup>
          {error && <p className="text-xs text-red-600 font-semibold">{error}</p>}
          <PrimaryBtn label="Verify & Update" icon={CheckCircle} onClick={savePhone} />
        </Sheet>
      )}
      {sheet === "privacy" && (
        <Sheet title={t("privacySecurity")} onClose={() => setSheet(null)}>
          {["Your data is visible only to madrasa staff and your own family.", "Student records are never shared with third parties.", "Sign out on shared phones after use.", "Contact the madrasa office to delete your account."].map(line => (
            <p key={line} className="text-xs text-foreground flex gap-2"><Shield size={14} className="text-primary flex-shrink-0 mt-0.5" />{line}</p>
          ))}
        </Sheet>
      )}
      {sheet === "rate" && (
        <Sheet title={t("rateApp")} onClose={() => setSheet(null)}>
          <p className="text-xs text-muted-foreground">How is your experience with Markaz Maktab?</p>
          <div className="flex justify-center gap-2">
            {[1, 2, 3, 4, 5].map(n => (
              <button key={n} onClick={() => { setSheet(null); showToast("JazakAllah for your feedback!"); }}><Star size={30} className="text-amber-400 fill-amber-400" /></button>
            ))}
          </div>
        </Sheet>
      )}
      {toast}
      <LanguageModal open={langModalOpen} onClose={() => setLangModalOpen(false)} />
    </div>
  );
}

function Toggle({ on, onToggle }: { on: boolean; onToggle: () => void }) {
  return (
    <button onClick={onToggle} className={`w-11 h-6 rounded-full transition-colors flex items-center p-0.5 ${on ? "bg-primary justify-end" : "bg-switch-background justify-start"}`}>
      <motion.div layout className="w-5 h-5 bg-white rounded-full shadow-sm" transition={{ type: "spring", stiffness: 400, damping: 30 }} />
    </button>
  );
}

function SchoolSettingsScreen({ onBack }: { onBack: () => void }) {
  return (
    <div className="absolute inset-0 flex flex-col bg-background">
      <AppBar title="School Settings" onBack={onBack} />
      <div className="flex-1 overflow-y-auto px-4 pt-4 pb-6 space-y-4">
        <div className="bg-card rounded-2xl p-4 border border-border shadow-sm space-y-3">
          <p className="font-semibold text-foreground text-sm mb-2">Madrasa Information</p>
          {[["Name", "Markaz Maktab"], ["Principal", "Mufti Salman"], ["City", "Anand, Gujarat"], ["Established", "2010"], ["Students", String(students.length)], ["Teachers", String(teachers.length)]].map(([k, v]) => (
            <div key={k} className="flex justify-between py-1.5 border-b border-border/50 last:border-0">
              <span className="text-xs text-muted-foreground">{k}</span>
              <span className="text-xs font-semibold text-foreground">{v}</span>
            </div>
          ))}
        </div>
        <div className="bg-card rounded-2xl p-4 border border-border shadow-sm space-y-3">
          <p className="font-semibold text-foreground text-sm mb-2">Shift Timings</p>
          {[["Morning Shift", "7:00 AM – 9:00 AM"], ["Afternoon Shift", "2:30 PM – 4:30 PM"], ["Evening Extra", "7:30 PM – 9:30 PM"]].map(([s, t]) => (
            <div key={s} className="flex justify-between py-1.5 border-b border-border/50 last:border-0">
              <span className="text-xs text-muted-foreground">{s}</span>
              <span className="text-xs font-semibold text-primary">{t}</span>
            </div>
          ))}
        </div>
        {[["Academic Year", "2025 – 2026"], ["Auto SMS Alerts", "Enabled"], ["QR Validity", "Per Shift"], ["GPS Radius", "200 meters"], ["Late Mark After", "15 minutes"]].map(([k, v]) => (
          <div key={k} className="bg-card rounded-2xl px-4 py-3.5 border border-border shadow-sm flex justify-between items-center">
            <span className="text-sm font-medium text-foreground">{k}</span>
            <span className="text-sm font-semibold text-primary">{v}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── LIBRARY SCREENS ────────────────────────────────────────────────────────

function FormGroup({ label, children }: { label: string; children: React.ReactNode }) {
  const { t } = useLanguage();
  return (
    <div>
      <label className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest mb-2 block">{t(label)}</label>
      {children}
    </div>
  );
}

function LibraryDashboardScreen({ onNav, onBack }: { onNav: (s: Screen) => void; onBack: () => void }) {
  const totalBooks = libraryBooks.reduce((acc, b) => acc + b.total, 0);
  const availableBooks = libraryBooks.reduce((acc, b) => acc + b.available, 0);
  const issuedBooks = totalBooks - availableBooks;
  const overdueCount = borrowedBooksData.filter(b => b.status === "overdue").length;

  return (
    <div className="absolute inset-0 flex flex-col bg-background">
      <AppBar title="Library Management" onBack={onBack} right={
        <button onClick={() => onNav("add_book")} className="p-1.5 rounded-full bg-primary/10 text-primary active:scale-90"><Plus size={18} /></button>
      } />

      <div className="flex-1 overflow-y-auto px-4 pt-3 pb-24 space-y-4">
        {/* Banner with Islamic Date */}
        <div className="bg-primary rounded-2xl p-4 text-white shadow-md relative overflow-hidden">
          <div className="absolute -right-4 -bottom-4 w-28 h-28 bg-white/10 rounded-full blur-xl pointer-events-none" />
          <div className="flex items-center justify-between mb-2">
            <span className="bg-white/20 text-amber-200 text-[10px] font-bold px-2.5 py-0.5 rounded-full flex items-center gap-1 border border-white/20">
              <Moon size={10} className="fill-amber-300 text-amber-300" /> {getIslamicDate()}
            </span>
            <span className="text-[10px] text-white/60 font-medium">Maktabah Portal</span>
          </div>
          <h3 className="text-lg font-bold">Maktabah Markaz Maktab</h3>
          <p className="text-white/70 text-xs mt-0.5">Manage Islamic books, Tafseer, Hadith & Student Circulation</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-4 gap-2">
          {[
            { label: "Total", val: totalBooks, sub: "Volumes", color: "text-primary" },
            { label: "Available", val: availableBooks, sub: "In Rack", color: "text-emerald-600" },
            { label: "Issued", val: issuedBooks, sub: "Borrowed", color: "text-amber-600" },
            { label: "Overdue", val: overdueCount, sub: "Late Returns", color: "text-rose-600" },
          ].map(stat => (
            <div key={stat.label} className="bg-card rounded-2xl p-2 text-center border border-border shadow-sm">
              <p className={`text-lg font-black ${stat.color}`}>{stat.val}</p>
              <p className="text-[10px] font-bold text-foreground">{stat.label}</p>
              <p className="text-[9px] text-muted-foreground">{stat.sub}</p>
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        <div>
          <SectionHeader title="Library Actions" />
          <div className="grid grid-cols-4 gap-2.5 mt-2">
            {[
              { label: "Book Catalog", icon: BookMarked, s: "library_books" as Screen, c: "bg-teal-50 text-teal-700 dark:bg-teal-950/40 dark:text-teal-400" },
              { label: "Issue Book", icon: BookOpen, s: "issue_book" as Screen, c: "bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:text-blue-400" },
              { label: "Return Book", icon: RefreshCw, s: "return_book" as Screen, c: "bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-400" },
              { label: "Borrowers", icon: Users, s: "borrowers_list" as Screen, c: "bg-purple-50 text-purple-700 dark:bg-purple-950/40 dark:text-purple-400" },
            ].map(a => (
              <button key={a.label} onClick={() => onNav(a.s)} className="flex flex-col items-center gap-1.5 active:scale-95 transition-transform">
                <div className={`w-12 h-12 ${a.c} rounded-2xl flex items-center justify-center shadow-sm`}>
                  <a.icon size={20} />
                </div>
                <span className="text-[10px] font-semibold text-foreground text-center leading-tight">{a.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Recent Circulation */}
        <div className="bg-card rounded-2xl p-4 border border-border shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <SectionHeader title="Active & Overdue Loans" />
            <button onClick={() => onNav("borrowers_list")} className="text-xs text-primary font-semibold flex items-center gap-0.5">
              View All <ChevronRight size={14} />
            </button>
          </div>
          <div className="space-y-2.5">
            {borrowedBooksData.slice(0, 4).map(b => (
              <div key={b.id} className="flex items-center justify-between p-2.5 rounded-xl bg-muted/50 border border-border/40">
                <div className="flex items-center gap-3 min-w-0">
                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center font-bold text-xs flex-shrink-0 ${b.status === "overdue" ? "bg-rose-100 text-rose-700" : "bg-emerald-100 text-emerald-700"}`}>
                    <BookOpen size={16} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-foreground truncate">{b.bookTitle}</p>
                    <p className="text-[10px] text-muted-foreground truncate">{b.borrowerName} • {b.borrowerRole}</p>
                  </div>
                </div>
                <div className="text-right flex-shrink-0">
                  <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full capitalize ${b.status === "overdue" ? "bg-rose-500/15 text-rose-600" : "bg-emerald-500/15 text-emerald-600"}`}>
                    {b.status === "overdue" ? `${b.daysOverdue}d Late` : "Active"}
                  </span>
                  <p className="text-[9px] text-muted-foreground mt-0.5">Due: {b.dueDate}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function LibraryBooksScreen({ onNav, onBack }: { onNav: (s: Screen) => void; onBack: () => void }) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const categories = ["All", "Quran & Tafseer", "Hadith", "Fiqh", "Seerah", "Arabic Language"];

  const filtered = libraryBooks.filter(b => {
    const matchSearch = b.title.toLowerCase().includes(search.toLowerCase()) || b.author.toLowerCase().includes(search.toLowerCase()) || b.isbn.toLowerCase().includes(search.toLowerCase());
    const matchCat = category === "All" || b.category === category;
    return matchSearch && matchCat;
  });

  return (
    <div className="absolute inset-0 flex flex-col bg-background">
      <AppBar title="Book Catalog" onBack={onBack} right={
        <button onClick={() => onNav("add_book")} className="p-1.5 rounded-full bg-primary/10 text-primary active:scale-90"><Plus size={18} /></button>
      } />

      <div className="p-4 bg-background border-b border-border space-y-3 flex-shrink-0">
        <SearchBar value={search} onChange={setSearch} placeholder="Search title, author, or ISBN..." />
        <div className="flex gap-2 overflow-x-auto pb-1">
          {categories.map(c => (
            <Chip key={c} label={c} active={category === c} onClick={() => setCategory(c)} />
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-3 pb-20">
        {filtered.length === 0 ? (
          <EmptyState icon={BookOpen} title="No books found" desc="Try adjusting your search or category filter" action="Reset Filters" onAction={() => { setSearch(""); setCategory("All"); }} />
        ) : (
          filtered.map(b => (
            <div key={b.id} className="bg-card rounded-2xl p-4 border border-border shadow-sm flex flex-col gap-3">
              <div className="flex items-start justify-between gap-3">
                <div className="flex gap-3">
                  <div className={`w-12 h-14 rounded-xl flex items-center justify-center font-bold text-xs p-2 text-center border ${b.bg} flex-shrink-0`}>
                    <BookMarked size={22} />
                  </div>
                  <div>
                    <span className="text-[9px] font-bold uppercase tracking-wider text-muted-foreground">{b.category}</span>
                    <h4 className="font-bold text-foreground text-sm leading-snug">{b.title}</h4>
                    <p className="text-xs text-muted-foreground">{b.author}</p>
                  </div>
                </div>
                <span className="text-[10px] font-mono font-bold bg-muted text-muted-foreground px-2 py-0.5 rounded-md">{b.isbn}</span>
              </div>

              <div className="flex items-center justify-between text-xs pt-2 border-t border-border/50">
                <div className="flex items-center gap-3">
                  <span className="text-muted-foreground text-[11px]">Rack: <strong className="text-foreground">{b.rack}</strong></span>
                  <span className="text-muted-foreground text-[11px]">Avail: <strong className={b.available > 0 ? "text-emerald-600" : "text-rose-600"}>{b.available}/{b.total}</strong></span>
                </div>
                <button onClick={() => onNav("issue_book")} className="bg-primary text-white text-xs font-semibold px-3 py-1.5 rounded-xl active:scale-95 transition-transform flex items-center gap-1">
                  <BookOpen size={13} /> Issue
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

function IssueBookScreen({ onBack }: { onBack: () => void }) {
  const [selectedBook, setSelectedBook] = useState(libraryBooks[0].id);
  const [selectedBorrower, setSelectedBorrower] = useState(students[0].name);
  const [dueDate, setDueDate] = useState("2026-09-09");
  const [success, setSuccess] = useState(false);
  const [outsiderName, setOutsiderName] = useState("");
  const isOutsider = selectedBorrower === "__outsider__";
  const borrowerName = isOutsider ? `${outsiderName} (Outsider)` : selectedBorrower;

  const handleIssue = (e: React.FormEvent) => {
    e.preventDefault();
    setSuccess(true);
  };

  if (success) {
    return (
      <div className="absolute inset-0 flex flex-col items-center justify-center p-6 bg-background text-center space-y-4">
        <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center shadow-lg">
          <CheckCircle size={40} />
        </div>
        <h2 className="text-xl font-bold text-foreground">Book Issued Successfully!</h2>
        <p className="text-xs text-muted-foreground max-w-xs leading-relaxed">
          The book has been issued to <strong>{borrowerName}</strong>. Due return date set to <strong>{dueDate}</strong>.
        </p>
        <PrimaryBtn label="Done" onClick={onBack} />
      </div>
    );
  }

  return (
    <div className="absolute inset-0 flex flex-col bg-background">
      <AppBar title="Issue Book" onBack={onBack} />
      <form onSubmit={handleIssue} className="flex-1 overflow-y-auto p-4 space-y-4">
        <FormGroup label="Select Book">
          <select value={selectedBook} onChange={e => setSelectedBook(Number(e.target.value))} className="w-full bg-card border border-border rounded-xl px-3 py-2.5 text-sm font-medium text-foreground outline-none focus:border-primary">
            {libraryBooks.map(b => (
              <option key={b.id} value={b.id}>{b.title} ({b.available} available)</option>
            ))}
          </select>
        </FormGroup>

        <FormGroup label="Select Borrower (Student, Teacher or Outsider)">
          <select value={selectedBorrower} onChange={e => setSelectedBorrower(e.target.value)} className="w-full bg-card border border-border rounded-xl px-3 py-2.5 text-sm font-medium text-foreground outline-none focus:border-primary">
            <optgroup label="Students">
              {students.map(s => <option key={s.id} value={s.name}>{s.name} ({s.roll})</option>)}
            </optgroup>
            <optgroup label="Teachers">
              {teachers.map(t => <option key={t.id} value={t.name}>{t.name} (Teacher)</option>)}
            </optgroup>
            <optgroup label="Others">
              <option value="__outsider__">+ Outsider (Visitor)</option>
            </optgroup>
          </select>
          {isOutsider && (
            <div className="mt-2 space-y-2">
              <input type="text" placeholder="Full name" required autoFocus value={outsiderName} onChange={e => setOutsiderName(e.target.value)} className="w-full bg-card border border-border rounded-xl px-3 py-2.5 text-sm font-medium text-foreground outline-none focus:border-primary" />
              <input type="tel" placeholder="Contact number" required inputMode="tel" className="w-full bg-card border border-border rounded-xl px-3 py-2.5 text-sm font-medium text-foreground outline-none focus:border-primary" />
              <textarea placeholder="Address" required rows={2} className="w-full bg-card border border-border rounded-xl px-3 py-2.5 text-sm font-medium text-foreground outline-none focus:border-primary resize-none" />
            </div>
          )}
        </FormGroup>

        <FormGroup label="Due Return Date">
          <input type="date" value={dueDate} onChange={e => setDueDate(e.target.value)} className="w-full bg-card border border-border rounded-xl px-3 py-2.5 text-sm font-medium text-foreground outline-none focus:border-primary" />
        </FormGroup>

        <FormGroup label="Condition / Remark (Optional)">
          <input type="text" placeholder="e.g. Good condition, Volume 1" className="w-full bg-card border border-border rounded-xl px-3 py-2.5 text-sm font-medium text-foreground outline-none focus:border-primary" />
        </FormGroup>

        <div className="pt-4">
          <PrimaryBtn label="Confirm Book Issue" type="submit" icon={BookOpen} />
        </div>
      </form>
    </div>
  );
}

function ReturnBookScreen({ onBack }: { onBack: () => void }) {
  const [loans, setLoans] = useState(borrowedBooksData);
  const [returnedId, setReturnedId] = useState<number | null>(null);
  const [toast, showToast] = useToast();
  const renew = (id: number) => {
    setLoans(l => l.map(item => {
      if (item.id !== id) return item;
      const due = new Date(item.dueDate);
      const base = isNaN(due.getTime()) || due < new Date("2026-08-04") ? new Date("2026-08-04") : due;
      base.setDate(base.getDate() + 14);
      const dueDate = base.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
      showToast(`Renewed – new due date ${dueDate}`);
      return { ...item, dueDate, status: "active", daysOverdue: 0 };
    }));
  };

  const handleReturn = (id: number) => {
    setReturnedId(id);
    setTimeout(() => {
      setLoans(l => l.filter(item => item.id !== id));
      setReturnedId(null);
    }, 600);
  };

  return (
    <div className="absolute inset-0 flex flex-col bg-background">
      <AppBar title="Return / Renew Book" onBack={onBack} />
      <div className="flex-1 overflow-y-auto p-4 space-y-3 pb-20">
        <p className="text-xs text-muted-foreground font-medium">Select an active issued loan to record return or extend due date:</p>
        {loans.length === 0 ? (
          <EmptyState icon={CheckCircle} title="All books returned!" desc="There are no active pending loans." action="Back to Library" onAction={onBack} />
        ) : (
          loans.map(loan => (
            <div key={loan.id} className="bg-card rounded-2xl p-4 border border-border shadow-sm space-y-3">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h4 className="font-bold text-foreground text-sm">{loan.bookTitle}</h4>
                  <p className="text-xs text-muted-foreground">{loan.borrowerName} • {loan.borrowerRole}</p>
                </div>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full capitalize ${loan.status === "overdue" ? "bg-rose-100 text-rose-700" : "bg-emerald-100 text-emerald-700"}`}>
                  {loan.status === "overdue" ? `${loan.daysOverdue} days late` : "Active Loan"}
                </span>
              </div>
              <div className="flex items-center justify-between text-xs text-muted-foreground py-2 border-t border-b border-border/40">
                <span>Issued: <strong className="text-foreground">{loan.issueDate}</strong></span>
                <span>Due: <strong className="text-foreground">{loan.dueDate}</strong></span>
              </div>
              <div className="flex gap-2">
                <button onClick={() => handleReturn(loan.id)} className="flex-1 bg-primary text-white text-xs font-semibold py-2.5 rounded-xl active:scale-95 transition-transform flex items-center justify-center gap-1.5">
                  {returnedId === loan.id ? <CheckCircle size={14} /> : <RefreshCw size={14} />}
                  {returnedId === loan.id ? "Returned!" : "Process Return"}
                </button>
                <button onClick={() => renew(loan.id)} className="px-4 border border-border text-foreground text-xs font-semibold py-2.5 rounded-xl active:scale-95 transition-transform">
                  Renew
                </button>
              </div>
            </div>
          ))
        )}
      </div>
      {toast}
    </div>
  );
}

function BorrowersListScreen({ onBack }: { onBack: () => void }) {
  const [filter, setFilter] = useState("All");

  const filtered = borrowedBooksData.filter(b => filter === "All" || (filter === "Overdue" && b.status === "overdue") || (filter === "Active" && b.status === "active"));

  return (
    <div className="absolute inset-0 flex flex-col bg-background">
      <AppBar title="Active Borrowers" onBack={onBack} />
      <div className="flex gap-2 p-4 bg-background border-b border-border flex-shrink-0">
        {["All", "Active", "Overdue"].map(f => (
          <Chip key={f} label={f} active={filter === f} onClick={() => setFilter(f)} />
        ))}
      </div>
      <div className="flex-1 overflow-y-auto p-4 space-y-3 pb-20">
        {filtered.map(b => (
          <div key={b.id} className="bg-card rounded-2xl p-4 border border-border shadow-sm space-y-2.5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-accent/30 text-foreground font-bold flex items-center justify-center text-xs">
                  {b.borrowerName.split(" ").map(n => n[0]).join("")}
                </div>
                <div>
                  <h4 className="font-bold text-foreground text-sm">{b.borrowerName}</h4>
                  <p className="text-[11px] text-muted-foreground">{b.borrowerRole}</p>
                </div>
              </div>
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${b.status === "overdue" ? "bg-rose-500/15 text-rose-600" : "bg-emerald-500/15 text-emerald-600"}`}>
                {b.status === "overdue" ? "Overdue" : "On Time"}
              </span>
            </div>
            <div className="bg-muted/50 rounded-xl p-3 text-xs space-y-1 border border-border/40">
              <p className="font-semibold text-foreground">📖 {b.bookTitle}</p>
              <p className="text-muted-foreground text-[10px]">Issued: {b.issueDate} | Due: {b.dueDate}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function AddBookScreen({ onBack }: { onBack: () => void }) {
  const [success, setSuccess] = useState(false);
  const [category, setCategory] = useState("Quran & Tafseer");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSuccess(true);
  };

  if (success) {
    return (
      <div className="absolute inset-0 flex flex-col items-center justify-center p-6 bg-background text-center space-y-4">
        <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center shadow-lg">
          <CheckCircle size={40} />
        </div>
        <h2 className="text-xl font-bold text-foreground">Book Added to Library!</h2>
        <p className="text-xs text-muted-foreground max-w-xs leading-relaxed">
          The new book title has been registered into the Maktabah catalog.
        </p>
        <PrimaryBtn label="Back to Library" onClick={onBack} />
      </div>
    );
  }

  return (
    <div className="absolute inset-0 flex flex-col bg-background">
      <AppBar title="Add New Book" onBack={onBack} />
      <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-4 space-y-4">
        <FormGroup label="Book Title">
          <input type="text" placeholder="e.g. Riyad as-Salihin" required className="w-full bg-card border border-border rounded-xl px-3 py-2.5 text-sm font-medium text-foreground outline-none focus:border-primary" />
        </FormGroup>

        <FormGroup label="Author Name">
          <input type="text" placeholder="e.g. Imam An-Nawawi" required className="w-full bg-card border border-border rounded-xl px-3 py-2.5 text-sm font-medium text-foreground outline-none focus:border-primary" />
        </FormGroup>

        <FormGroup label="Category">
          <select value={category} onChange={(e) => setCategory(e.target.value)} className="w-full bg-card border border-border rounded-xl px-3 py-2.5 text-sm font-medium text-foreground outline-none focus:border-primary">
            <option>Quran & Tafseer</option>
            <option>Hadith</option>
            <option>Fiqh</option>
            <option>Seerah</option>
            <option>Arabic Language</option>
            <option>General Islamic Literature</option>
            <option value="__custom__">+ Custom Category</option>
          </select>
          {category === "__custom__" && (
            <input
              type="text"
              placeholder="Enter new category name"
              required
              autoFocus
              className="mt-2 w-full bg-card border border-border rounded-xl px-3 py-2.5 text-sm font-medium text-foreground outline-none focus:border-primary"
            />
          )}
        </FormGroup>

        <div className="grid grid-cols-2 gap-3">
          <FormGroup label="ISBN / Code">
            <input type="text" placeholder="e.g. LIB-601" required className="w-full bg-card border border-border rounded-xl px-3 py-2.5 text-sm font-medium text-foreground outline-none focus:border-primary" />
          </FormGroup>
          <FormGroup label="Rack / Shelf">
            <input type="text" placeholder="e.g. A-05" required className="w-full bg-card border border-border rounded-xl px-3 py-2.5 text-sm font-medium text-foreground outline-none focus:border-primary" />
          </FormGroup>
        </div>

        <FormGroup label="Total Copies">
          <input type="number" defaultValue="5" min="1" required className="w-full bg-card border border-border rounded-xl px-3 py-2.5 text-sm font-medium text-foreground outline-none focus:border-primary" />
        </FormGroup>

        <div className="pt-4">
          <PrimaryBtn label="Save to Catalog" type="submit" icon={Plus} />
        </div>
      </form>
    </div>
  );
}

// ─── TODAY'S QURAN TEACHER SCREEN (RAPID ENTRY) ──────────────────────────────

function TodayQuranTeacherScreen({
  onBack,
  studentProfiles,
  onSaveProgress
}: {
  onBack: () => void;
  studentProfiles: StudentQuranProfile[];
  onSaveProgress: (profile: StudentQuranProfile, log: Omit<QuranDailyLog, "id">) => void;
}) {
  const teacherId = 1;
  const assignedStudents = studentProfiles.filter(s => s.teacherId === teacherId || true);

  const [currentIndex, setCurrentIndex] = useState(0);
  const student = assignedStudents[currentIndex] || assignedStudents[0];

  const [actionType, setActionType] = useState<"continue" | "repeat" | "custom">("continue");
  const [customSurahId, setCustomSurahId] = useState<number>(student?.currentSurahId || 1);
  const [customStartAyah, setCustomStartAyah] = useState<number>(student ? (student.lastCompletedAyah + 1 <= student.totalSurahAyahs ? student.lastCompletedAyah + 1 : 1) : 1);
  const [customEndAyah, setCustomEndAyah] = useState<number>(student ? (student.lastCompletedAyah + 10 <= student.totalSurahAyahs ? student.lastCompletedAyah + 10 : student.totalSurahAyahs) : 10);

  const [performance, setPerformance] = useState<"Excellent" | "Good" | "Needs Practice">("Excellent");
  const [mistakes, setMistakes] = useState<number>(0);
  const [notes, setNotes] = useState<string>("");
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  useEffect(() => {
    if (student) {
      setActionType("continue");
      setCustomSurahId(student.currentSurahId);
      const nextStart = student.lastCompletedAyah + 1 <= student.totalSurahAyahs ? student.lastCompletedAyah + 1 : 1;
      setCustomStartAyah(nextStart);
      const targetSurah = quranSurahs.find(s => s.id === student.currentSurahId);
      const maxAyahs = targetSurah ? targetSurah.totalAyahs : 30;
      setCustomEndAyah(Math.min(nextStart + 9, maxAyahs));
      setPerformance("Excellent");
      setMistakes(0);
      setNotes("");
    }
  }, [currentIndex, student?.studentId]);

  if (!student) {
    return (
      <div className="absolute inset-0 flex flex-col bg-background">
        <AppBar title="Today's Quran Progress" onBack={onBack} />
        <div className="flex-1 flex items-center justify-center p-6 text-center text-muted-foreground">
          No students assigned to your class.
        </div>
      </div>
    );
  }

  const currentSurahObj = quranSurahs.find(s => s.id === student.currentSurahId) || quranSurahs[4];

  let calculatedSurahId = student.currentSurahId;
  let calculatedSurahName = student.currentSurahName;
  let calculatedStartAyah = 1;
  let calculatedEndAyah = 10;
  let calculatedJuz = student.currentJuz;

  if (actionType === "continue") {
    if (student.lastCompletedAyah >= student.totalSurahAyahs) {
      const nextSurahObj = quranSurahs.find(s => s.id === student.currentSurahId + 1) || currentSurahObj;
      calculatedSurahId = nextSurahObj.id;
      calculatedSurahName = nextSurahObj.name;
      calculatedStartAyah = 1;
      calculatedEndAyah = Math.min(10, nextSurahObj.totalAyahs);
      calculatedJuz = nextSurahObj.juz;
    } else {
      calculatedStartAyah = student.lastCompletedAyah + 1;
      calculatedEndAyah = Math.min(calculatedStartAyah + 9, student.totalSurahAyahs);
    }
  } else if (actionType === "repeat") {
    calculatedStartAyah = student.lastStartAyah;
    calculatedEndAyah = student.lastCompletedAyah;
  } else {
    const selSurah = quranSurahs.find(s => s.id === customSurahId) || currentSurahObj;
    calculatedSurahId = selSurah.id;
    calculatedSurahName = selSurah.name;
    calculatedStartAyah = customStartAyah;
    calculatedEndAyah = customEndAyah;
    calculatedJuz = selSurah.juz;
  }

  const selectedSurahMeta = quranSurahs.find(s => s.id === calculatedSurahId) || currentSurahObj;
  const isInvalidRange = calculatedStartAyah > calculatedEndAyah || calculatedEndAyah > selectedSurahMeta.totalAyahs || calculatedStartAyah < 1;

  const handleSave = () => {
    if (isInvalidRange) return;

    const updatedProfile: StudentQuranProfile = {
      ...student,
      currentJuz: calculatedJuz,
      currentSurahId: calculatedSurahId,
      currentSurahName: calculatedSurahName,
      lastStartAyah: calculatedStartAyah,
      lastCompletedAyah: calculatedEndAyah,
      totalSurahAyahs: selectedSurahMeta.totalAyahs,
      updatedToday: true,
      lastUpdatedDate: "2026-08-26"
    };

    const newLog: Omit<QuranDailyLog, "id"> = {
      studentId: student.studentId,
      studentName: student.studentName,
      teacherId: student.teacherId,
      teacherName: student.teacherName,
      date: "2026-08-26",
      juz: calculatedJuz,
      surahId: calculatedSurahId,
      surahName: calculatedSurahName,
      startAyah: calculatedStartAyah,
      endAyah: calculatedEndAyah,
      lessonType: actionType,
      performance,
      mistakes,
      notes: notes.trim(),
      timestamp: "Today, 6:45 PM"
    };

    onSaveProgress(updatedProfile, newLog);

    setToastMsg(`Saved ${student.studentName}!`);
    setTimeout(() => setToastMsg(null), 1200);

    if (currentIndex < assignedStudents.length - 1) {
      setCurrentIndex(prev => prev + 1);
    }
  };

  return (
    <div className="absolute inset-0 flex flex-col bg-background">
      <AppBar title="Today's Quran Progress" onBack={onBack} right={
        <span className="text-xs font-bold bg-primary/10 text-primary px-2.5 py-1 rounded-full">
          {currentIndex + 1} of {assignedStudents.length}
        </span>
      } />

      <div className="flex-1 overflow-y-auto p-4 space-y-4 pb-24">
        <AnimatePresence>
          {toastMsg && (
            <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="bg-emerald-600 text-white font-bold text-xs p-3 rounded-xl flex items-center justify-center gap-2 shadow-lg">
              <CheckCircle size={16} /> {toastMsg}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Student Navigator Header */}
        <div className="bg-card rounded-2xl p-4 border border-border shadow-sm flex items-center justify-between">
          <button onClick={() => setCurrentIndex(prev => Math.max(0, prev - 1))} disabled={currentIndex === 0} className="p-2 rounded-xl bg-muted disabled:opacity-30 active:scale-95">
            <ChevronLeft size={20} className="text-foreground" />
          </button>

          <div className="text-center">
            <div className="flex items-center justify-center gap-2">
              <Avatar initials={student.studentName.split(" ").map(n => n[0]).join("")} size="sm" />
              <div className="text-left">
                <h3 className="font-bold text-foreground text-sm leading-tight">{student.studentName}</h3>
                <p className="text-[11px] text-muted-foreground">{student.roll} • {student.class}</p>
              </div>
            </div>
          </div>

          <button onClick={() => setCurrentIndex(prev => Math.min(assignedStudents.length - 1, prev + 1))} disabled={currentIndex === assignedStudents.length - 1} className="p-2 rounded-xl bg-muted disabled:opacity-30 active:scale-95">
            <ChevronRight size={20} className="text-foreground" />
          </button>
        </div>

        {/* Auto Remembered Position Card */}
        <div className="bg-emerald-900/90 text-white rounded-2xl p-4 shadow-md space-y-2">
          <div className="flex justify-between items-center text-xs opacity-80 font-medium">
            <span>Last Quran Position</span>
            <span className="bg-white/20 text-amber-200 text-[10px] font-bold px-2 py-0.5 rounded-full">Auto Remembered</span>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="text-lg font-bold text-amber-300">Surah {student.currentSurahName}</p>
              <p className="text-xs text-white/80">Juz {student.currentJuz} • Ayah 1–{student.lastCompletedAyah} / {student.totalSurahAyahs}</p>
            </div>
            <div className="text-right">
              <span className="text-xs font-mono font-bold bg-white/10 px-2.5 py-1 rounded-xl">
                Ayah {student.lastCompletedAyah}
              </span>
            </div>
          </div>
        </div>

        {/* Lesson Action Buttons (1-Tap) */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-foreground uppercase tracking-wider">Select Today's Lesson</label>
          <div className="grid grid-cols-3 gap-2">
            <button type="button" onClick={() => setActionType("continue")} className={`p-3 rounded-2xl text-xs font-bold flex flex-col items-center gap-1 border transition-all ${actionType === "continue" ? "bg-primary text-white border-primary shadow-sm" : "bg-card text-foreground border-border"}`}>
              <Play size={16} />
              <span>1. Continue</span>
            </button>

            <button type="button" onClick={() => setActionType("repeat")} className={`p-3 rounded-2xl text-xs font-bold flex flex-col items-center gap-1 border transition-all ${actionType === "repeat" ? "bg-primary text-white border-primary shadow-sm" : "bg-card text-foreground border-border"}`}>
              <RotateCcw size={16} />
              <span>2. Repeat</span>
            </button>

            <button type="button" onClick={() => setActionType("custom")} className={`p-3 rounded-2xl text-xs font-bold flex flex-col items-center gap-1 border transition-all ${actionType === "custom" ? "bg-primary text-white border-primary shadow-sm" : "bg-card text-foreground border-border"}`}>
              <Sliders size={16} />
              <span>3. Custom</span>
            </button>
          </div>
        </div>

        {/* Active Lesson Display */}
        {actionType !== "custom" ? (
          <div className="bg-amber-50 dark:bg-amber-950/30 border border-amber-300/60 rounded-2xl p-4 text-xs space-y-1">
            <span className="text-[10px] font-bold text-amber-800 dark:text-amber-300 uppercase">
              {actionType === "continue" ? "Auto Suggested Today's Lesson" : "Repeated Yesterday's Lesson"}
            </span>
            <p className="text-sm font-black text-amber-950 dark:text-amber-100">
              Surah {calculatedSurahName} (Ayah {calculatedStartAyah} – {calculatedEndAyah})
            </p>
            <p className="text-[10px] text-amber-700 dark:text-amber-400">
              {actionType === "continue" ? `Next ${calculatedEndAyah - calculatedStartAyah + 1} Ayahs automatically assigned` : `Re-assessing Ayah ${calculatedStartAyah} to ${calculatedEndAyah}`}
            </p>
          </div>
        ) : (
          <div className="bg-card rounded-2xl p-4 border border-border space-y-3">
            <FormGroup label="Surah">
              <select value={customSurahId} onChange={e => {
                const sId = Number(e.target.value);
                setCustomSurahId(sId);
                const sObj = quranSurahs.find(s => s.id === sId);
                if (sObj) {
                  setCustomStartAyah(1);
                  setCustomEndAyah(Math.min(10, sObj.totalAyahs));
                }
              }} className="w-full bg-background border border-border rounded-xl px-3 py-2.5 text-sm font-medium text-foreground outline-none focus:border-primary">
                {quranSurahs.map(s => (
                  <option key={s.id} value={s.id}>{s.id}. {s.name} ({s.totalAyahs} Ayahs)</option>
                ))}
              </select>
            </FormGroup>

            <div className="grid grid-cols-2 gap-3">
              <FormGroup label="Start Ayah">
                <input type="number" min={1} max={selectedSurahMeta.totalAyahs} value={customStartAyah} onChange={e => setCustomStartAyah(Number(e.target.value))} className="w-full bg-background border border-border rounded-xl px-3 py-2.5 text-sm font-bold text-foreground outline-none focus:border-primary" />
              </FormGroup>
              <FormGroup label="End Ayah">
                <input type="number" min={1} max={selectedSurahMeta.totalAyahs} value={customEndAyah} onChange={e => setCustomEndAyah(Number(e.target.value))} className="w-full bg-background border border-border rounded-xl px-3 py-2.5 text-sm font-bold text-foreground outline-none focus:border-primary" />
              </FormGroup>
            </div>

            {isInvalidRange && (
              <p className="text-[11px] font-bold text-rose-600 bg-rose-50 p-2 rounded-xl">
                ⚠️ Invalid Range! Ayah must be between 1 and {selectedSurahMeta.totalAyahs}, and Start Ayah ≤ End Ayah.
              </p>
            )}
          </div>
        )}

        {/* Performance Inputs */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-foreground uppercase tracking-wider">Performance Rating</label>
          <div className="grid grid-cols-3 gap-2">
            {[
              { label: "Excellent", emoji: "🌟", color: "bg-emerald-600 text-white" },
              { label: "Good", emoji: "👍", color: "bg-blue-600 text-white" },
              { label: "Needs Practice", emoji: "⚠️", color: "bg-amber-600 text-white" },
            ].map(p => (
              <button type="button" key={p.label} onClick={() => setPerformance(p.label as any)} className={`p-3 rounded-2xl text-xs font-bold border transition-all flex flex-col items-center gap-1 ${performance === p.label ? `${p.color} border-transparent shadow-md` : "bg-card text-foreground border-border"}`}>
                <span className="text-base">{p.emoji}</span>
                <span className="text-[11px] leading-tight text-center">{p.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Mistakes Counter (+ and - Buttons) */}
        <div className="bg-card rounded-2xl p-4 border border-border flex items-center justify-between">
          <div>
            <p className="text-xs font-bold text-foreground uppercase tracking-wider">Mistakes Count</p>
            <p className="text-[10px] text-muted-foreground">Tap + or - to count recitation errors</p>
          </div>

          <div className="flex items-center gap-3">
            <button type="button" onClick={() => setMistakes(prev => Math.max(0, prev - 1))} className="w-11 h-11 bg-muted rounded-2xl flex items-center justify-center font-bold text-lg text-foreground active:scale-90 transition-transform">
              -
            </button>
            <span className="w-8 text-center text-xl font-black text-primary">{mistakes}</span>
            <button type="button" onClick={() => setMistakes(prev => prev + 1)} className="w-11 h-11 bg-primary text-white rounded-2xl flex items-center justify-center font-bold text-lg active:scale-90 transition-transform">
              +
            </button>
          </div>
        </div>

        {/* Optional Note */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-foreground uppercase tracking-wider">Teacher Remarks / Notes</label>
          <div className="flex gap-1.5 overflow-x-auto pb-1">
            {["Tajweed error", "Good speed", "Fluency needed", "Makhraj practice"].map(tag => (
              <button type="button" key={tag} onClick={() => setNotes(prev => prev ? `${prev}, ${tag}` : tag)} className="text-[10px] font-semibold bg-muted hover:bg-muted/80 text-foreground px-2.5 py-1 rounded-full whitespace-nowrap">
                + {tag}
              </button>
            ))}
          </div>
          <input type="text" value={notes} onChange={e => setNotes(e.target.value)} placeholder="Type optional short note..." className="w-full bg-card border border-border rounded-xl px-3 py-2.5 text-xs text-foreground outline-none focus:border-primary" />
        </div>

        {/* Large SAVE & NEXT STUDENT Button */}
        <div className="pt-2">
          <button type="button" onClick={handleSave} disabled={isInvalidRange} className="w-full bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white font-bold py-4 rounded-2xl shadow-lg shadow-emerald-900/20 active:scale-[0.98] transition-all flex items-center justify-center gap-2 text-sm">
            <CheckCircle size={20} />
            <span>SAVE & NEXT STUDENT ({currentIndex + 1}/{assignedStudents.length})</span>
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── ADMIN QURAN PROGRESS SCREEN ─────────────────────────────────────────────

function AdminQuranProgressScreen({
  onBack,
  studentProfiles,
  dailyLogs
}: {
  onBack: () => void;
  studentProfiles: StudentQuranProfile[];
  dailyLogs: QuranDailyLog[];
}) {
  const [search, setSearch] = useState("");
  const [selectedTeacher, setSelectedTeacher] = useState("All");
  const [selectedClass, setSelectedClass] = useState("All");
  const [onlyMissing, setOnlyMissing] = useState(false);

  const updatedTodayCount = studentProfiles.filter(s => s.updatedToday).length;
  const pendingCount = studentProfiles.length - updatedTodayCount;

  const filteredStudents = studentProfiles.filter(s => {
    const matchSearch = s.studentName.toLowerCase().includes(search.toLowerCase()) || s.roll.toLowerCase().includes(search.toLowerCase());
    const matchTeacher = selectedTeacher === "All" || s.teacherName === selectedTeacher;
    const matchClass = selectedClass === "All" || s.class === selectedClass;
    const matchMissing = !onlyMissing || !s.updatedToday;
    return matchSearch && matchTeacher && matchClass && matchMissing;
  });

  return (
    <div className="absolute inset-0 flex flex-col bg-background">
      <AppBar title="Admin - Quran Progress Overview" onBack={onBack} />

      <div className="flex-1 overflow-y-auto p-4 space-y-4 pb-20">
        {/* Summary Cards */}
        <div className="grid grid-cols-3 gap-2.5">
          <div className="bg-card rounded-2xl p-3 text-center border border-border shadow-sm">
            <p className="text-xl font-black text-foreground">{studentProfiles.length}</p>
            <p className="text-[10px] font-bold text-muted-foreground mt-0.5">Total Students</p>
          </div>
          <div className="bg-card rounded-2xl p-3 text-center border border-border shadow-sm">
            <p className="text-xl font-black text-emerald-600">{updatedTodayCount}</p>
            <p className="text-[10px] font-bold text-emerald-700 dark:text-emerald-400 mt-0.5">Updated Today</p>
          </div>
          <div className="bg-card rounded-2xl p-3 text-center border border-border shadow-sm">
            <p className="text-xl font-black text-rose-600">{pendingCount}</p>
            <p className="text-[10px] font-bold text-rose-700 dark:text-rose-400 mt-0.5">No Update</p>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-card rounded-2xl p-3.5 border border-border space-y-2.5 shadow-sm">
          <div className="relative">
            <Search size={15} className="absolute left-3 top-3 text-muted-foreground" />
            <input type="text" value={search} onChange={e => setSearch(e.target.value)} placeholder="Search student name or roll..." className="w-full bg-background border border-border rounded-xl pl-9 pr-3 py-2 text-xs font-medium text-foreground outline-none focus:border-primary" />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <select value={selectedTeacher} onChange={e => setSelectedTeacher(e.target.value)} className="bg-background border border-border rounded-xl px-2.5 py-1.5 text-xs text-foreground outline-none">
              <option value="All">All Teachers</option>
              <option value="Qari Saeed Ahmed">Qari Saeed Ahmed</option>
              <option value="Maulana Zubair Hussain">Maulana Zubair</option>
              <option value="Hafiz Tariq Mehmood">Hafiz Tariq</option>
              <option value="Ustad Bilal Khan">Ustad Bilal Khan</option>
            </select>

            <select value={selectedClass} onChange={e => setSelectedClass(e.target.value)} className="bg-background border border-border rounded-xl px-2.5 py-1.5 text-xs text-foreground outline-none">
              <option value="All">All Classes</option>
              <option value="Quran Para 4–10">Para 4-10</option>
              <option value="Amma">Amma</option>
              <option value="High Class 1">High Class 1</option>
              <option value="Qaida 1">Qaida 1</option>
            </select>
          </div>

          <div className="flex items-center justify-between pt-1">
            <span className="text-xs font-semibold text-foreground">Show Only Missing Today</span>
            <button type="button" onClick={() => setOnlyMissing(!onlyMissing)} className={`w-10 h-5 rounded-full p-0.5 transition-colors ${onlyMissing ? "bg-rose-600" : "bg-muted"}`}>
              <div className={`w-4 h-4 rounded-full bg-white transition-transform ${onlyMissing ? "translate-x-5" : "translate-x-0"}`} />
            </button>
          </div>
        </div>

        {/* Student List */}
        <div className="space-y-3">
          <SectionHeader title={`Student Progress (${filteredStudents.length})`} />
          {filteredStudents.map(s => {
            const studentLog = dailyLogs.find(l => l.studentId === s.studentId);
            return (
              <div key={s.studentId} className="bg-card rounded-2xl p-4 border border-border shadow-sm space-y-2.5">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <Avatar initials={s.studentName.split(" ").map(n => n[0]).join("")} size="sm" />
                    <div>
                      <h4 className="font-bold text-foreground text-sm">{s.studentName}</h4>
                      <p className="text-xs text-muted-foreground">{s.roll} • {s.class} • Teacher: {s.teacherName}</p>
                    </div>
                  </div>

                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${s.updatedToday ? "bg-emerald-100 text-emerald-700" : "bg-rose-100 text-rose-700"}`}>
                    {s.updatedToday ? "✓ Updated Today" : "No Update"}
                  </span>
                </div>

                <div className="bg-muted/50 rounded-xl p-2.5 text-xs flex justify-between items-center border border-border/40">
                  <div>
                    <p className="font-bold text-foreground">Juz {s.currentJuz} • Surah {s.currentSurahName}</p>
                    <p className="text-[10px] text-muted-foreground mt-0.5">Last: Ayah 1–{s.lastCompletedAyah} / {s.totalSurahAyahs}</p>
                  </div>

                  <span className="text-xs font-mono font-bold text-primary">
                    Ayah {s.lastCompletedAyah}
                  </span>
                </div>

                {studentLog && (
                  <div className="text-[11px] text-muted-foreground flex justify-between items-center border-t border-border/40 pt-2">
                    <span>Latest Note: "{studentLog.notes || "Good recitation"}"</span>
                    <span className="font-bold text-foreground">{studentLog.performance} ({studentLog.mistakes} mistakes)</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ─── HIFZ 3-TERM KAIFIYAT & DAILY PROGRESS SYSTEM ────────────────────────────

function HifzKaifiyatScreen({
  onBack,
  onNav,
  role = "teacher",
  data,
  setData
}: {
  onBack: () => void;
  onNav: (s: Screen) => void;
  role?: Role;
  // Lifted to AppContent so diary entries (and mistake notes) logged by the teacher are visible to admin
  data: StudentHifzKaifiyat[];
  setData: React.Dispatch<React.SetStateAction<StudentHifzKaifiyat[]>>;
}) {
  const { t, language } = useLanguage();
  // Default to student 1 (Ahmed Bilal) for Parent, or selected student for Teacher
  const [selectedId, setSelectedId] = useState<number>(1);
  const [activeTab, setActiveTab] = useState<"today" | "diary">("diary");
  const [diaryViewMode, setDiaryViewMode] = useState<"table" | "cards">("table");
  const [activeSession, setActiveSession] = useState<"all" | "sabak" | "sabakPara" | "daur">("all");
  const [shiftCount, setShiftCount] = useState<"3_shifts" | "2_shifts">("3_shifts");
  const [showReportModal, setShowReportModal] = useState<boolean>(false);
  const [showAddDayModal, setShowAddDayModal] = useState<boolean>(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  // Add Day Form State
  const [newDayNum, setNewDayNum] = useState<number>(16);
  const [newDate, setNewDate] = useState<string>("05 Aug 2026");
  const [newSabakSurah, setNewSabakSurah] = useState<string>("Al-Ma'idah");
  const [newSabakAyahs, setNewSabakAyahs] = useState<string>("Ayah 97-110");
  const [newSabakLines, setNewSabakLines] = useState<number>(18);
  const [newSabakStars, setNewSabakStars] = useState<number>(5);
  const [newSabakMistakes, setNewSabakMistakes] = useState<number>(0);
  const [newSabakAtkan, setNewSabakAtkan] = useState<number>(1);
  const [newSabkiPortion, setNewSabkiPortion] = useState<string>("Para 6 (Wa Law Annana) - 2nd Half");
  const [newSabkiStars, setNewSabkiStars] = useState<number>(4);
  const [newSabkiMistakes, setNewSabkiMistakes] = useState<number>(1);
  const [newDaurPortion, setNewDaurPortion] = useState<string>("Para 2 & 3 Revision");
  const [newDaurStars, setNewDaurStars] = useState<number>(5);
  const [newDaurMistakes, setNewDaurMistakes] = useState<number>(0);
  const [newSabakMistakeNote, setNewSabakMistakeNote] = useState<string>("");
  const [newSabkiMistakeNote, setNewSabkiMistakeNote] = useState<string>("");
  const [newDaurMistakeNote, setNewDaurMistakeNote] = useState<string>("");
  const [newKaifiyatNote, setNewKaifiyatNote] = useState<string>("Memorized with exceptional fluency and clear Tajweed.");

  const student = data.find(s => s.studentId === selectedId) || data[0];

  const updateTerm = (
    term: "sabak" | "sabakPara" | "daur",
    field: keyof HifzTermLog,
    val: any
  ) => {
    setData(prev => prev.map(s => {
      if (s.studentId === student.studentId) {
        const updatedTerm = { ...s[term], [field]: val };
        if (field === "rating") {
          const starsMap: Record<HifzRating, number> = {
            Mumtaz: 5,
            "Jayyid Jiddan": 4,
            Jayyid: 3,
            Maqbool: 2,
            Rasib: 1,
          };
          updatedTerm.stars = starsMap[val as HifzRating] || 5;
        } else if (field === "stars") {
          const ratingMap: Record<number, HifzRating> = {
            5: "Mumtaz",
            4: "Jayyid Jiddan",
            3: "Jayyid",
            2: "Maqbool",
            1: "Rasib",
          };
          updatedTerm.rating = ratingMap[val as number] || "Mumtaz";
        }
        return { ...s, [term]: updatedTerm };
      }
      return s;
    }));
  };

  const handleSaveToday = () => {
    setToastMsg(language === "gu" ? "આજની હિફ્ઝ કૈફિયત સફળતાપૂર્વક સાચવી લેવાઈ!" : "Today's Hifz Kaifiyat & Ratings Saved Successfully!");
    setTimeout(() => setToastMsg(null), 2500);
  };

  const handleAddDaySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const ratingMap: Record<number, HifzRating> = { 5: "Mumtaz", 4: "Jayyid Jiddan", 3: "Jayyid", 2: "Maqbool", 1: "Rasib" };
    const totMistakes = newSabakMistakes + newSabkiMistakes + newDaurMistakes;
    const avgSt = Math.round((newSabakStars + newSabkiStars + newDaurStars) / 3);

    const newEntry: HifzDiaryEntry = {
      id: Date.now(),
      dayLabel: `Day ${newDayNum}`,
      date: newDate,
      hijriDate: "14 Rabi' I 1448",
      sabakPara: student.currentPara,
      sabakSurah: newSabakSurah,
      sabakAyahRange: newSabakAyahs,
      sabakLines: newSabakLines,
      sabakRating: ratingMap[newSabakStars] || "Mumtaz",
      sabakStars: newSabakStars,
      sabakMistakes: newSabakMistakes,
      sabakMistakeNote: newSabakMistakes > 0 ? newSabakMistakeNote.trim() : "",
      sabakAtkan: newSabakAtkan,
      sabkiPortion: newSabkiPortion,
      sabkiRating: ratingMap[newSabkiStars] || "Jayyid Jiddan",
      sabkiStars: newSabkiStars,
      sabkiMistakes: newSabkiMistakes,
      sabkiMistakeNote: newSabkiMistakes > 0 ? newSabkiMistakeNote.trim() : "",
      daurPortion: newDaurPortion,
      daurRating: ratingMap[newDaurStars] || "Mumtaz",
      daurStars: newDaurStars,
      daurMistakes: newDaurMistakes,
      daurMistakeNote: newDaurMistakes > 0 ? newDaurMistakeNote.trim() : "",
      totalMistakes: totMistakes,
      dayRating: ratingMap[avgSt] || "Mumtaz",
      dayStars: avgSt,
      kaifiyatNote: newKaifiyatNote,
      teacherSig: "Qari Saeed",
    };

    setData(prev => prev.map(s => {
      if (s.studentId === student.studentId) {
        return { ...s, diary: [newEntry, ...s.diary] };
      }
      return s;
    }));

    setShowAddDayModal(false);
    setNewDayNum(n => n + 1);
    setNewSabakMistakeNote("");
    setNewSabkiMistakeNote("");
    setNewDaurMistakeNote("");
    setToastMsg(language === "gu" ? `દિવસ ${newDayNum} ડાયરીમાં સફળતાપૂર્વક ઉમેરાયો!` : `Day ${newDayNum} logged into Hifz Diary!`);
    setTimeout(() => setToastMsg(null), 2500);
  };

  const totalLinesToday = student.sabak.lines + student.sabakPara.lines + student.daur.lines;
  const avgStars = Number(((student.sabak.stars + student.sabakPara.stars + student.daur.stars) / 3).toFixed(1));
  const isParent = role === "parent";

  return (
    <div className="absolute inset-0 flex flex-col bg-background">
      {/* App Bar */}
      <AppBar
        title={
          isParent
            ? (language === "gu" ? "મારા બાળકની હિફ્ઝ ડાયરી અને કૈફિયત" : "Child's Hifz Diary & Kaifiyat")
            : (language === "gu" ? "હિફ્ઝ ૩-સત્ર કૈફિયત અને ડાયરી" : "Hifz 3-Term Kaifiyat & Diary")
        }
        onBack={onBack}
        right={
          <button
            onClick={() => setShowReportModal(true)}
            className="flex items-center gap-1.5 bg-primary/10 text-primary hover:bg-primary/20 px-3 py-1.5 rounded-full text-xs font-bold active:scale-95 transition-all"
            title="Generate Official Report"
          >
            <FileText size={14} />
            <span>{language === "gu" ? "અહેવાલ" : "Report"}</span>
          </button>
        }
      />

      <div className="flex-1 overflow-y-auto px-4 pt-3 pb-24 space-y-4">
        {/* Toast Alert */}
        <AnimatePresence>
          {toastMsg && (
            <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="bg-emerald-600 text-white font-bold text-xs p-3 rounded-xl flex items-center justify-center gap-2 shadow-lg">
              <CheckCircle size={16} /> {toastMsg}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Parent Header Badge or Teacher Student Selector */}
        {isParent ? (
          <div className="bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200/60 rounded-2xl p-3 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-emerald-600 text-white flex items-center justify-center font-bold text-xs">
                {student.studentName.split(" ").map(w => w[0]).join("")}
              </div>
              <div>
                <p className="text-xs font-bold text-foreground">{student.studentName} ({student.roll})</p>
                <p className="text-[10px] text-muted-foreground">{student.class} • {language === "gu" ? "દૈનિક પ્રગતિ અહેવાલ" : "Daily Progress Record"}</p>
              </div>
            </div>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-200 text-emerald-900">
              {language === "gu" ? "વાલી દૃશ્ય" : "Parent Portal"}
            </span>
          </div>
        ) : (
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-muted-foreground uppercase tracking-wider">
                {language === "gu" ? "હિફ્ઝ વિદ્યાર્થી પસંદ કરો" : "Select Hifz Student"}
              </span>
              <span className="text-[10px] text-primary font-bold">
                {data.length} {language === "gu" ? "વિદ્યાર્થીઓ" : "Students"}
              </span>
            </div>
            <div className="flex gap-2 overflow-x-auto pb-1">
              {data.map(s => {
                const active = s.studentId === student.studentId;
                return (
                  <button
                    key={s.studentId}
                    onClick={() => setSelectedId(s.studentId)}
                    className={`flex items-center gap-2 px-3 py-2 rounded-2xl border transition-all flex-shrink-0 text-left ${
                      active
                        ? "bg-primary text-white border-primary shadow-sm"
                        : "bg-card text-foreground border-border hover:bg-muted"
                    }`}
                  >
                    <div className={`w-8 h-8 rounded-xl flex items-center justify-center font-bold text-xs ${active ? "bg-white/20 text-white" : "bg-primary/10 text-primary"}`}>
                      {s.studentName.split(" ").map(w => w[0]).join("")}
                    </div>
                    <div>
                      <p className="text-xs font-bold leading-tight">{s.studentName}</p>
                      <p className={`text-[10px] ${active ? "text-white/80" : "text-muted-foreground"}`}>
                        Para {s.currentPara} • {s.roll}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* ─── COMPLETE STUDENT HIFZ PROFILE DOSSIER ─────────────────── */}
        <div className="bg-card rounded-2xl p-4 border border-border shadow-sm space-y-3">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center font-bold text-base border border-primary/20 flex-shrink-0">
                {student.studentName.split(" ").map(w => w[0]).join("")}
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <h3 className="font-bold text-sm text-foreground">{student.studentName}</h3>
                  <span className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-primary/10 text-primary">
                    {student.roll}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground">{student.class}</p>
              </div>
            </div>
            <div className="text-right">
              <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2.5 py-1 rounded-full">
                {student.completedParasCount} / 30 Paras ({Math.round(student.completedParasCount / 30 * 100)}%)
              </span>
            </div>
          </div>

          {/* Detailed Metadata Grid */}
          <div className="grid grid-cols-2 gap-2 bg-muted/40 p-3 rounded-xl text-xs">
            <div className="space-y-0.5">
              <span className="text-[10px] font-bold text-muted-foreground flex items-center gap-1">
                <Calendar size={11} className="text-primary" /> {language === "gu" ? "જોડાવાની તારીખ" : "Date of Joining"}:
              </span>
              <p className="font-bold text-foreground text-xs">{student.joiningDate}</p>
            </div>

            <div className="space-y-0.5">
              <span className="text-[10px] font-bold text-muted-foreground flex items-center gap-1">
                <BookOpen size={11} className="text-emerald-600" /> {language === "gu" ? "ચાલુ પારો અને શરૂઆત" : "Current Para & Started"}:
              </span>
              <p className="font-bold text-foreground text-xs">Para {student.currentPara} ({student.paraStartDate})</p>
            </div>

            <div className="space-y-0.5">
              <span className="text-[10px] font-bold text-muted-foreground flex items-center gap-1">
                <Bookmark size={11} className="text-amber-600" /> {language === "gu" ? "ચાલુ સુરહ અને આયત" : "Current Surah & Ayah"}:
              </span>
              <p className="font-bold text-foreground text-xs">{student.currentSurah} • {student.currentAyah}</p>
            </div>

            <div className="space-y-0.5">
              <span className="text-[10px] font-bold text-muted-foreground flex items-center gap-1">
                <Clock size={11} className="text-blue-600" /> {language === "gu" ? "ઉસ્તાદ અને લક્ષિત તારીખ" : "Teacher & Target"}:
              </span>
              <p className="font-bold text-foreground text-xs">{student.teacherName} ({student.targetCompletionDate})</p>
            </div>
          </div>
        </div>

        {/* ─── VIEW SELECTOR: Day-by-Day Diary vs Today's 3-Session Entry ── */}
        <div className="flex bg-muted p-1 rounded-2xl">
          <button
            onClick={() => setActiveTab("diary")}
            className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
              activeTab === "diary" ? "bg-primary text-white shadow-sm" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <Table size={14} />
            {language === "gu" ? "દિવસવાર ડાયરી રજિસ્ટર" : "Day-by-Day Diary Register"}
          </button>
          <button
            onClick={() => setActiveTab("today")}
            className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
              activeTab === "today" ? "bg-primary text-white shadow-sm" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <Clock size={14} />
            {language === "gu" ? "આજની ૩-સત્ર કૈફિયત" : "Today's 3 Sessions Entry"}
          </button>
        </div>

        {/* ════════════════ TAB 1: DAY-BY-DAY PROGRESS DIARY ════════════════ */}
        {activeTab === "diary" && (
          <div className="space-y-3">
            {/* Action & View Switcher Bar */}
            <div className="flex items-center justify-between">
              <div>
                <h4 className="text-xs font-bold text-foreground">
                  {language === "gu" ? "હિફ્ઝ દૈનિક પ્રગતિ રજિસ્ટર" : "Hifz Daily Progress Register"}
                </h4>
                <p className="text-[10px] text-muted-foreground">
                  {student.diary.length} {language === "gu" ? "દિવસો નોંધાયેલ" : "Recorded Days"} • {student.studentName}
                </p>
              </div>

              <div className="flex items-center gap-1.5">
                {/* Table vs Cards Toggle */}
                <div className="flex bg-muted p-0.5 rounded-lg text-[10px] font-bold">
                  <button
                    onClick={() => setDiaryViewMode("table")}
                    className={`px-2 py-1 rounded-md transition-all ${
                      diaryViewMode === "table" ? "bg-card text-foreground shadow-xs" : "text-muted-foreground"
                    }`}
                  >
                    {language === "gu" ? "કોષ્ટક" : "Table"}
                  </button>
                  <button
                    onClick={() => setDiaryViewMode("cards")}
                    className={`px-2 py-1 rounded-md transition-all ${
                      diaryViewMode === "cards" ? "bg-card text-foreground shadow-xs" : "text-muted-foreground"
                    }`}
                  >
                    {language === "gu" ? "કાર્ડ્સ" : "Cards"}
                  </button>
                </div>

                {/* Add Day Button (for Teacher) */}
                {!isParent && (
                  <button
                    onClick={() => setShowAddDayModal(true)}
                    className="bg-primary text-white text-[10px] font-bold px-2.5 py-1.5 rounded-xl flex items-center gap-1 active:scale-95 shadow-xs"
                  >
                    <Plus size={12} /> {language === "gu" ? "+ દિવસ" : "+ Day"}
                  </button>
                )}

                {/* Print Diary Button */}
                <button
                  onClick={() => setShowReportModal(true)}
                  className="bg-secondary text-primary text-[10px] font-bold px-2.5 py-1.5 rounded-xl flex items-center gap-1 active:scale-95"
                >
                  <Printer size={12} /> {language === "gu" ? "પ્રિન્ટ" : "Print"}
                </button>
              </div>
            </div>

            {/* DIARY VIEW 1: HORIZONTALLY SCROLLABLE TABLE REGISTER */}
            {diaryViewMode === "table" ? (
              <div className="bg-card rounded-2xl border border-border shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="bg-muted text-muted-foreground border-b border-border text-[10px] font-black uppercase tracking-wider">
                        <th className="p-2.5 whitespace-nowrap min-w-[85px]">{language === "gu" ? "દિવસ / તારીખ" : "Day & Date"}</th>
                        <th className="p-2.5 whitespace-nowrap min-w-[160px]">{language === "gu" ? "૧. સબક (નવો પાઠ)" : "1. Sabak (New)"}</th>
                        <th className="p-2.5 whitespace-nowrap min-w-[140px]">{language === "gu" ? "૨. સબક પારો" : "2. Sabak Para"}</th>
                        <th className="p-2.5 whitespace-nowrap min-w-[140px]">{language === "gu" ? "૩. દૌર / મંઝિલ" : "3. Daur (Old)"}</th>
                        <th className="p-2.5 whitespace-nowrap text-center min-w-[65px]">{language === "gu" ? "કુલ ભૂલ" : "Mistakes"}</th>
                        <th className="p-2.5 whitespace-nowrap text-center min-w-[80px]">{language === "gu" ? "ગ્રેડ" : "Grade"}</th>
                        <th className="p-2.5 whitespace-nowrap min-w-[160px]">{language === "gu" ? "કૈફિયત શેરો / ઉસ્તાદ સહી" : "Kaifiyat / Signature"}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                      {student.diary.map(entry => (
                        <tr key={entry.id} className="hover:bg-muted/30 transition-colors">
                          <td className="p-2.5 whitespace-nowrap">
                            <span className="font-bold text-foreground block">{entry.dayLabel}</span>
                            <span className="text-[10px] text-muted-foreground">{entry.date}</span>
                          </td>
                          <td className="p-2.5">
                            <p className="font-semibold text-foreground text-[11px]">{entry.sabakSurah} {entry.sabakAyahRange}</p>
                            <div className="flex items-center gap-1.5 mt-0.5">
                              <span className="text-[9px] bg-emerald-100 text-emerald-800 font-bold px-1.5 py-0.5 rounded">
                                {entry.sabakRating} ({entry.sabakStars}★)
                              </span>
                              <span className="text-[9px] text-muted-foreground">{entry.sabakLines}L • {entry.sabakMistakes}M</span>
                            </div>
                            {entry.sabakMistakeNote && <p className="text-[9px] text-red-600 mt-1 max-w-[160px]">⚠ {entry.sabakMistakeNote}</p>}
                          </td>
                          <td className="p-2.5">
                            <p className="font-semibold text-foreground text-[11px] truncate max-w-[130px]">{entry.sabkiPortion}</p>
                            <div className="flex items-center gap-1.5 mt-0.5">
                              <span className="text-[9px] bg-amber-100 text-amber-800 font-bold px-1.5 py-0.5 rounded">
                                {entry.sabkiRating} ({entry.sabkiStars}★)
                              </span>
                              <span className="text-[9px] text-muted-foreground">{entry.sabkiMistakes}M</span>
                            </div>
                            {entry.sabkiMistakeNote && <p className="text-[9px] text-red-600 mt-1 max-w-[140px]">⚠ {entry.sabkiMistakeNote}</p>}
                          </td>
                          <td className="p-2.5">
                            <p className="font-semibold text-foreground text-[11px] truncate max-w-[130px]">{entry.daurPortion}</p>
                            <div className="flex items-center gap-1.5 mt-0.5">
                              <span className="text-[9px] bg-purple-100 text-purple-800 font-bold px-1.5 py-0.5 rounded">
                                {entry.daurRating} ({entry.daurStars}★)
                              </span>
                              <span className="text-[9px] text-muted-foreground">{entry.daurMistakes}M</span>
                            </div>
                            {entry.daurMistakeNote && <p className="text-[9px] text-red-600 mt-1 max-w-[140px]">⚠ {entry.daurMistakeNote}</p>}
                          </td>
                          <td className="p-2.5 text-center font-bold font-mono">
                            <span className={`px-2 py-0.5 rounded-full text-[10px] ${entry.totalMistakes === 0 ? "bg-emerald-100 text-emerald-800" : entry.totalMistakes <= 2 ? "bg-amber-100 text-amber-800" : "bg-red-100 text-red-800"}`}>
                              {entry.totalMistakes}
                            </span>
                          </td>
                          <td className="p-2.5 text-center whitespace-nowrap">
                            <span className="text-[10px] font-black text-amber-500 block">{entry.dayStars}★</span>
                            <span className="text-[9px] font-bold text-muted-foreground">{entry.dayRating}</span>
                          </td>
                          <td className="p-2.5">
                            <p className="text-[10px] text-muted-foreground italic line-clamp-2">"{entry.kaifiyatNote}"</p>
                            <span className="text-[9px] font-bold text-primary font-serif block mt-0.5">{entry.teacherSig} ✓</span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ) : (
              /* DIARY VIEW 2: EXPANDABLE CARDS */
              <div className="space-y-2.5">
                {student.diary.map(entry => (
                  <div key={entry.id} className="bg-card rounded-2xl p-3.5 border border-border shadow-sm space-y-2">
                    <div className="flex items-center justify-between border-b border-border/50 pb-2">
                      <div className="flex items-center gap-2">
                        <span className="w-8 h-8 rounded-xl bg-primary/10 text-primary font-bold text-xs flex items-center justify-center">
                          {entry.dayLabel.replace("Day ", "D")}
                        </span>
                        <div>
                          <p className="font-bold text-xs text-foreground">{entry.dayLabel} • {entry.date}</p>
                          <p className="text-[10px] text-muted-foreground">{entry.hijriDate}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="text-xs font-black text-amber-500">{entry.dayStars}★ {entry.dayRating}</span>
                        <p className="text-[9px] text-muted-foreground">{entry.totalMistakes} {language === "gu" ? "કુલ ભૂલ" : "Total Mistakes"}</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-2 text-[10px]">
                      <div className="bg-emerald-50/60 dark:bg-emerald-950/20 p-2 rounded-xl border border-emerald-200/50">
                        <span className="font-bold text-emerald-900 dark:text-emerald-200 block">1. Sabak</span>
                        <p className="text-foreground truncate font-medium">{entry.sabakSurah} {entry.sabakAyahRange}</p>
                        <span className="text-muted-foreground">{entry.sabakLines}L • {entry.sabakMistakes}M ({entry.sabakRating})</span>
                      </div>
                      <div className="bg-amber-50/60 dark:bg-amber-950/20 p-2 rounded-xl border border-amber-200/50">
                        <span className="font-bold text-amber-900 dark:text-amber-200 block">2. Sabki</span>
                        <p className="text-foreground truncate font-medium">{entry.sabkiPortion}</p>
                        <span className="text-muted-foreground">{entry.sabkiMistakes}M ({entry.sabkiRating})</span>
                      </div>
                      <div className="bg-purple-50/60 dark:bg-purple-950/20 p-2 rounded-xl border border-purple-200/50">
                        <span className="font-bold text-purple-900 dark:text-purple-200 block">3. Daur</span>
                        <p className="text-foreground truncate font-medium">{entry.daurPortion}</p>
                        <span className="text-muted-foreground">{entry.daurMistakes}M ({entry.daurRating})</span>
                      </div>
                    </div>

                    {(entry.sabakMistakeNote || entry.sabkiMistakeNote || entry.daurMistakeNote) && (
                      <div className="bg-red-50/70 dark:bg-red-950/20 border border-red-200/60 px-2.5 py-2 rounded-xl space-y-1 text-[10px]">
                        <p className="font-bold text-red-700">{language === "gu" ? "ભૂલોની વિગત" : "Mistake Details"}</p>
                        {entry.sabakMistakeNote && <p className="text-foreground"><span className="font-semibold text-emerald-800">Sabak:</span> {entry.sabakMistakeNote}</p>}
                        {entry.sabkiMistakeNote && <p className="text-foreground"><span className="font-semibold text-amber-800">Sabki:</span> {entry.sabkiMistakeNote}</p>}
                        {entry.daurMistakeNote && <p className="text-foreground"><span className="font-semibold text-purple-800">Daur:</span> {entry.daurMistakeNote}</p>}
                      </div>
                    )}

                    <div className="bg-muted/40 px-2.5 py-1.5 rounded-xl flex items-center justify-between text-[10px]">
                      <span className="text-muted-foreground italic truncate max-w-[220px]">"{entry.kaifiyatNote}"</span>
                      <span className="font-serif font-bold text-primary">{entry.teacherSig}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ════════════════ TAB 2: TODAY'S 3-SESSION ENTRY ══════════════════ */}
        {activeTab === "today" && (
          <div className="space-y-4">
            {/* Shift Logic Card (3 Times vs 2 Times daily) */}
            <div className="bg-card rounded-2xl p-3.5 border border-border shadow-sm space-y-2.5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-xl bg-amber-500/10 text-amber-600 flex items-center justify-center">
                    <Clock size={16} />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-foreground">
                      {language === "gu" ? "હાફિઝ સત્ર સમયપત્રક" : "Hifz Daily Sessions"}
                    </p>
                    <p className="text-[10px] text-muted-foreground">
                      {shiftCount === "3_shifts"
                        ? (language === "gu" ? "રોજ 3 સત્રો (ફજર · અસર · ઇશા)" : "3 Shifts: Fajr (Sabak) · Asr (Sabki) · Isha (Daur)")
                        : (language === "gu" ? "રોજ 2 સત્રો (સવાર અને સાંજ)" : "2 Shifts: Morning (Sabak/Sabki) · Evening (Daur)")}
                    </p>
                  </div>
                </div>
                {/* Shift Mode Toggle */}
                {!isParent && (
                  <div className="flex items-center bg-muted p-1 rounded-xl">
                    <button
                      onClick={() => setShiftCount("3_shifts")}
                      className={`text-[10px] font-bold px-2 py-1 rounded-lg transition-all ${
                        shiftCount === "3_shifts" ? "bg-primary text-white shadow-xs" : "text-muted-foreground"
                      }`}
                    >
                      3 {language === "gu" ? "સત્ર" : "Times"}
                    </button>
                    <button
                      onClick={() => setShiftCount("2_shifts")}
                      className={`text-[10px] font-bold px-2 py-1 rounded-lg transition-all ${
                        shiftCount === "2_shifts" ? "bg-primary text-white shadow-xs" : "text-muted-foreground"
                      }`}
                    >
                      2 {language === "gu" ? "સત્ર" : "Times"}
                    </button>
                  </div>
                )}
              </div>

              {/* Session Switcher Chips */}
              <div className="grid grid-cols-4 gap-1.5 pt-1">
                {[
                  { id: "all", label: language === "gu" ? "બધા 3" : "All 3" },
                  { id: "sabak", label: language === "gu" ? "1. સબક" : "1. Sabak" },
                  { id: "sabakPara", label: language === "gu" ? "2. સબકી" : "2. Sabki" },
                  { id: "daur", label: language === "gu" ? "3. દૌર" : "3. Daur" },
                ].map(tab => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveSession(tab.id as any)}
                    className={`py-1.5 text-center text-xs font-bold rounded-xl transition-all ${
                      activeSession === tab.id
                        ? "bg-primary text-white shadow-sm"
                        : "bg-muted text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Student Daily Summary Badge */}
            <div className="bg-gradient-to-br from-emerald-800 to-teal-950 rounded-3xl p-4 text-white shadow-xl relative overflow-hidden">
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-1.5 mb-1">
                    <span className="text-[10px] font-black uppercase tracking-wider text-amber-300">
                      {student.roll} • {student.class}
                    </span>
                    <span className="bg-white/20 text-white text-[9px] px-2 py-0.5 rounded-full font-bold">
                      Para {student.currentPara}
                    </span>
                  </div>
                  <h2 className="text-xl font-black text-white">{student.studentName}</h2>
                  <p className="text-white/70 text-xs mt-0.5">
                    {language === "gu" ? "દૈનિક હિફ્ઝ કૈફિયત અને પઠન અહેવાલ" : "Daily Hifz Kaifiyat & Recitation Progress"}
                  </p>
                </div>
                <div className="text-right">
                  <span className="text-2xl font-black text-amber-300">{avgStars}★</span>
                  <p className="text-[10px] font-bold text-white/80">{student.overallGrade}</p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 mt-3 pt-3 border-t border-white/15 text-center text-xs">
                <div>
                  <span className="text-[9px] text-white/60 block">{language === "gu" ? "કુલ લીટીઓ" : "Total Lines"}</span>
                  <span className="font-bold text-white text-sm">{totalLinesToday} {language === "gu" ? "લીટીઓ" : "Lines"}</span>
                </div>
                <div>
                  <span className="text-[9px] text-white/60 block">{language === "gu" ? "કુલ ભૂલો" : "Mistakes"}</span>
                  <span className="font-bold text-amber-300 text-sm">{student.sabak.mistakes + student.sabakPara.mistakes + student.daur.mistakes}</span>
                </div>
                <div>
                  <span className="text-[9px] text-white/60 block">{language === "gu" ? "તજવીદ સરેરાશ" : "Tajweed Avg"}</span>
                  <span className="font-bold text-emerald-300 text-sm">
                    {Math.round((student.sabak.tajweedScore + student.sabakPara.tajweedScore + student.daur.tajweedScore) / 3)}%
                  </span>
                </div>
              </div>
            </div>

            {/* ─── TERM 1: SABAK (NEW LESSON) ─────────────────────────── */}
            {(activeSession === "all" || activeSession === "sabak") && (
              <div className="bg-card rounded-2xl p-4 border border-border shadow-sm space-y-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center font-black text-base flex-shrink-0">
                      ૧
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-bold text-sm text-foreground">
                          {language === "gu" ? "૧. સબક (નવો પાઠ)" : "1. Sabak (New Lesson)"}
                        </h3>
                        <span className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                          {language === "gu" ? "ફજર / સવાર" : "Morning"}
                        </span>
                      </div>
                      <p className="text-[10px] text-muted-foreground">{student.sabak.sessionTime}</p>
                    </div>
                  </div>

                  {/* Star Rating Display */}
                  <div className="text-right">
                    <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                      {student.sabak.rating}
                    </span>
                    <div className="flex gap-0.5 mt-1 justify-end">
                      {[1, 2, 3, 4, 5].map(star => (
                        <button
                          key={star}
                          disabled={isParent}
                          onClick={() => updateTerm("sabak", "stars", star)}
                          className={`p-0.5 ${!isParent && "active:scale-125"} transition-transform`}
                        >
                          <Star
                            size={15}
                            className={star <= student.sabak.stars ? "text-amber-400 fill-amber-400" : "text-gray-300"}
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Inputs: Portion & Lines */}
                <div className="grid grid-cols-3 gap-2">
                  <div className="col-span-2">
                    <label className="text-[10px] font-bold text-muted-foreground block mb-1">
                      {language === "gu" ? "સબક ભાગ / સુરહ અને આયત" : "Sabak Portion / Surah Range"}
                    </label>
                    <input
                      type="text"
                      disabled={isParent}
                      value={student.sabak.portion}
                      onChange={e => updateTerm("sabak", "portion", e.target.value)}
                      className="w-full bg-card border border-border rounded-xl px-2.5 py-2 text-xs font-semibold text-foreground outline-none focus:border-primary disabled:opacity-80"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-muted-foreground block mb-1">
                      {language === "gu" ? "લીટીઓ" : "Lines"}
                    </label>
                    <input
                      type="number"
                      disabled={isParent}
                      value={student.sabak.lines}
                      onChange={e => updateTerm("sabak", "lines", Number(e.target.value))}
                      className="w-full bg-card border border-border rounded-xl px-2.5 py-2 text-xs font-bold text-foreground text-center outline-none focus:border-primary disabled:opacity-80"
                    />
                  </div>
                </div>

                {/* Kaifiyat Counters: Mistakes & Atkan */}
                <div className="grid grid-cols-2 gap-2 bg-muted/40 p-2.5 rounded-xl text-xs">
                  <div className="flex items-center justify-between bg-card px-2.5 py-1.5 rounded-lg border border-border">
                    <span className="text-[11px] font-semibold text-foreground">{language === "gu" ? "ભૂલો (ગલતી):" : "Mistakes:"}</span>
                    <div className="flex items-center gap-2">
                      {!isParent && <button onClick={() => updateTerm("sabak", "mistakes", Math.max(0, student.sabak.mistakes - 1))} className="w-6 h-6 rounded-md bg-muted flex items-center justify-center font-bold text-foreground active:scale-90">-</button>}
                      <span className="font-mono font-bold text-foreground">{student.sabak.mistakes}</span>
                      {!isParent && <button onClick={() => updateTerm("sabak", "mistakes", student.sabak.mistakes + 1)} className="w-6 h-6 rounded-md bg-muted flex items-center justify-center font-bold text-foreground active:scale-90">+</button>}
                    </div>
                  </div>

                  <div className="flex items-center justify-between bg-card px-2.5 py-1.5 rounded-lg border border-border">
                    <span className="text-[11px] font-semibold text-foreground">{language === "gu" ? "અટકન (અટકવું):" : "Atkan:"}</span>
                    <div className="flex items-center gap-2">
                      {!isParent && <button onClick={() => updateTerm("sabak", "atkan", Math.max(0, student.sabak.atkan - 1))} className="w-6 h-6 rounded-md bg-muted flex items-center justify-center font-bold text-foreground active:scale-90">-</button>}
                      <span className="font-mono font-bold text-foreground">{student.sabak.atkan}</span>
                      {!isParent && <button onClick={() => updateTerm("sabak", "atkan", student.sabak.atkan + 1)} className="w-6 h-6 rounded-md bg-muted flex items-center justify-center font-bold text-foreground active:scale-90">+</button>}
                    </div>
                  </div>
                </div>

                {/* Kaifiyat Remarks */}
                <div>
                  <label className="text-[10px] font-bold text-muted-foreground block mb-1">
                    {language === "gu" ? "ઉસ્તાદની કૈફિયત / શેરો (Kaifiyat Remarks)" : "Teacher's Kaifiyat Observation"}
                  </label>
                  <textarea
                    rows={2}
                    disabled={isParent}
                    value={student.sabak.kaifiyat}
                    onChange={e => updateTerm("sabak", "kaifiyat", e.target.value)}
                    className="w-full bg-card border border-border rounded-xl px-2.5 py-1.5 text-xs text-foreground outline-none focus:border-primary resize-none disabled:opacity-80"
                  />
                </div>
              </div>
            )}

            {/* ─── TERM 2: SABAK PARA (RECENT REVISION) ───────────────── */}
            {(activeSession === "all" || activeSession === "sabakPara") && (
              <div className="bg-card rounded-2xl p-4 border border-border shadow-sm space-y-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center font-black text-base flex-shrink-0">
                      ૨
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-bold text-sm text-foreground">
                          {language === "gu" ? "૨. સબક પારો / સબકી" : "2. Sabak Para / Sabki"}
                        </h3>
                        <span className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-800">
                          {language === "gu" ? "બપોર / અસર" : "Afternoon"}
                        </span>
                      </div>
                      <p className="text-[10px] text-muted-foreground">{student.sabakPara.sessionTime}</p>
                    </div>
                  </div>

                  {/* Star Rating Display */}
                  <div className="text-right">
                    <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-800">
                      {student.sabakPara.rating}
                    </span>
                    <div className="flex gap-0.5 mt-1 justify-end">
                      {[1, 2, 3, 4, 5].map(star => (
                        <button
                          key={star}
                          disabled={isParent}
                          onClick={() => updateTerm("sabakPara", "stars", star)}
                          className={`p-0.5 ${!isParent && "active:scale-125"} transition-transform`}
                        >
                          <Star
                            size={15}
                            className={star <= student.sabakPara.stars ? "text-amber-400 fill-amber-400" : "text-gray-300"}
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Inputs: Portion & Lines */}
                <div className="grid grid-cols-3 gap-2">
                  <div className="col-span-2">
                    <label className="text-[10px] font-bold text-muted-foreground block mb-1">
                      {language === "gu" ? "સબક પારો ભાગ / પાના" : "Sabak Para Portion (Pages / Rub)"}
                    </label>
                    <input
                      type="text"
                      disabled={isParent}
                      value={student.sabakPara.portion}
                      onChange={e => updateTerm("sabakPara", "portion", e.target.value)}
                      className="w-full bg-card border border-border rounded-xl px-2.5 py-2 text-xs font-semibold text-foreground outline-none focus:border-primary disabled:opacity-80"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-muted-foreground block mb-1">
                      {language === "gu" ? "લીટીઓ" : "Lines"}
                    </label>
                    <input
                      type="number"
                      disabled={isParent}
                      value={student.sabakPara.lines}
                      onChange={e => updateTerm("sabakPara", "lines", Number(e.target.value))}
                      className="w-full bg-card border border-border rounded-xl px-2.5 py-2 text-xs font-bold text-foreground text-center outline-none focus:border-primary disabled:opacity-80"
                    />
                  </div>
                </div>

                {/* Kaifiyat Counters */}
                <div className="grid grid-cols-2 gap-2 bg-muted/40 p-2.5 rounded-xl text-xs">
                  <div className="flex items-center justify-between bg-card px-2.5 py-1.5 rounded-lg border border-border">
                    <span className="text-[11px] font-semibold text-foreground">{language === "gu" ? "ભૂલો (ગલતી):" : "Mistakes:"}</span>
                    <div className="flex items-center gap-2">
                      {!isParent && <button onClick={() => updateTerm("sabakPara", "mistakes", Math.max(0, student.sabakPara.mistakes - 1))} className="w-6 h-6 rounded-md bg-muted flex items-center justify-center font-bold text-foreground active:scale-90">-</button>}
                      <span className="font-mono font-bold text-foreground">{student.sabakPara.mistakes}</span>
                      {!isParent && <button onClick={() => updateTerm("sabakPara", "mistakes", student.sabakPara.mistakes + 1)} className="w-6 h-6 rounded-md bg-muted flex items-center justify-center font-bold text-foreground active:scale-90">+</button>}
                    </div>
                  </div>

                  <div className="flex items-center justify-between bg-card px-2.5 py-1.5 rounded-lg border border-border">
                    <span className="text-[11px] font-semibold text-foreground">{language === "gu" ? "અટકન (અટકવું):" : "Atkan:"}</span>
                    <div className="flex items-center gap-2">
                      {!isParent && <button onClick={() => updateTerm("sabakPara", "atkan", Math.max(0, student.sabakPara.atkan - 1))} className="w-6 h-6 rounded-md bg-muted flex items-center justify-center font-bold text-foreground active:scale-90">-</button>}
                      <span className="font-mono font-bold text-foreground">{student.sabakPara.atkan}</span>
                      {!isParent && <button onClick={() => updateTerm("sabakPara", "atkan", student.sabakPara.atkan + 1)} className="w-6 h-6 rounded-md bg-muted flex items-center justify-center font-bold text-foreground active:scale-90">+</button>}
                    </div>
                  </div>
                </div>

                {/* Remarks */}
                <div>
                  <label className="text-[10px] font-bold text-muted-foreground block mb-1">
                    {language === "gu" ? "સબકી કૈફિયત નોંધ" : "Sabak Para Kaifiyat Notes"}
                  </label>
                  <textarea
                    rows={2}
                    disabled={isParent}
                    value={student.sabakPara.kaifiyat}
                    onChange={e => updateTerm("sabakPara", "kaifiyat", e.target.value)}
                    className="w-full bg-card border border-border rounded-xl px-2.5 py-1.5 text-xs text-foreground outline-none focus:border-primary resize-none disabled:opacity-80"
                  />
                </div>
              </div>
            )}

            {/* ─── TERM 3: DAUR / MANZIL (OLD REVISION) ───────────────── */}
            {(activeSession === "all" || activeSession === "daur") && (
              <div className="bg-card rounded-2xl p-4 border border-border shadow-sm space-y-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-700 flex items-center justify-center font-black text-base flex-shrink-0">
                      ૩
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-bold text-sm text-foreground">
                          {language === "gu" ? "૩. દૌર / મંઝિલ (જૂની રિવિઝન)" : "3. Daur / Manzil (Old Revision)"}
                        </h3>
                        <span className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-purple-100 text-purple-800">
                          {language === "gu" ? "સાંજ / ઇશા" : "Evening"}
                        </span>
                      </div>
                      <p className="text-[10px] text-muted-foreground">{student.daur.sessionTime}</p>
                    </div>
                  </div>

                  {/* Star Rating Display */}
                  <div className="text-right">
                    <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-purple-100 text-purple-800">
                      {student.daur.rating}
                    </span>
                    <div className="flex gap-0.5 mt-1 justify-end">
                      {[1, 2, 3, 4, 5].map(star => (
                        <button
                          key={star}
                          disabled={isParent}
                          onClick={() => updateTerm("daur", "stars", star)}
                          className={`p-0.5 ${!isParent && "active:scale-125"} transition-transform`}
                        >
                          <Star
                            size={15}
                            className={star <= student.daur.stars ? "text-amber-400 fill-amber-400" : "text-gray-300"}
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Inputs: Portion & Lines */}
                <div className="grid grid-cols-3 gap-2">
                  <div className="col-span-2">
                    <label className="text-[10px] font-bold text-muted-foreground block mb-1">
                      {language === "gu" ? "દૌર પારો ભાગ" : "Daur Portion (e.g. Para 1 & 2 Full)"}
                    </label>
                    <input
                      type="text"
                      disabled={isParent}
                      value={student.daur.portion}
                      onChange={e => updateTerm("daur", "portion", e.target.value)}
                      className="w-full bg-card border border-border rounded-xl px-2.5 py-2 text-xs font-semibold text-foreground outline-none focus:border-primary disabled:opacity-80"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-muted-foreground block mb-1">
                      {language === "gu" ? "લીટીઓ" : "Lines"}
                    </label>
                    <input
                      type="number"
                      disabled={isParent}
                      value={student.daur.lines}
                      onChange={e => updateTerm("daur", "lines", Number(e.target.value))}
                      className="w-full bg-card border border-border rounded-xl px-2.5 py-2 text-xs font-bold text-foreground text-center outline-none focus:border-primary disabled:opacity-80"
                    />
                  </div>
                </div>

                {/* Kaifiyat Counters */}
                <div className="grid grid-cols-2 gap-2 bg-muted/40 p-2.5 rounded-xl text-xs">
                  <div className="flex items-center justify-between bg-card px-2.5 py-1.5 rounded-lg border border-border">
                    <span className="text-[11px] font-semibold text-foreground">{language === "gu" ? "ભૂલો (ગલતી):" : "Mistakes:"}</span>
                    <div className="flex items-center gap-2">
                      {!isParent && <button onClick={() => updateTerm("daur", "mistakes", Math.max(0, student.daur.mistakes - 1))} className="w-6 h-6 rounded-md bg-muted flex items-center justify-center font-bold text-foreground active:scale-90">-</button>}
                      <span className="font-mono font-bold text-foreground">{student.daur.mistakes}</span>
                      {!isParent && <button onClick={() => updateTerm("daur", "mistakes", student.daur.mistakes + 1)} className="w-6 h-6 rounded-md bg-muted flex items-center justify-center font-bold text-foreground active:scale-90">+</button>}
                    </div>
                  </div>

                  <div className="flex items-center justify-between bg-card px-2.5 py-1.5 rounded-lg border border-border">
                    <span className="text-[11px] font-semibold text-foreground">{language === "gu" ? "અટકન (અટકવું):" : "Atkan:"}</span>
                    <div className="flex items-center gap-2">
                      {!isParent && <button onClick={() => updateTerm("daur", "atkan", Math.max(0, student.daur.atkan - 1))} className="w-6 h-6 rounded-md bg-muted flex items-center justify-center font-bold text-foreground active:scale-90">-</button>}
                      <span className="font-mono font-bold text-foreground">{student.daur.atkan}</span>
                      {!isParent && <button onClick={() => updateTerm("daur", "atkan", student.daur.atkan + 1)} className="w-6 h-6 rounded-md bg-muted flex items-center justify-center font-bold text-foreground active:scale-90">+</button>}
                    </div>
                  </div>
                </div>

                {/* Remarks */}
                <div>
                  <label className="text-[10px] font-bold text-muted-foreground block mb-1">
                    {language === "gu" ? "દૌર કૈફિયત નોંધ" : "Daur Kaifiyat Notes"}
                  </label>
                  <textarea
                    rows={2}
                    disabled={isParent}
                    value={student.daur.kaifiyat}
                    onChange={e => updateTerm("daur", "kaifiyat", e.target.value)}
                    className="w-full bg-card border border-border rounded-xl px-2.5 py-1.5 text-xs text-foreground outline-none focus:border-primary resize-none disabled:opacity-80"
                  />
                </div>
              </div>
            )}

            {/* Action Buttons */}
            {!isParent && (
              <div className="space-y-2 pt-2">
                <PrimaryBtn
                  label={language === "gu" ? "દૈનિક કૈફિયત અને રેટિંગ સાચવો" : "Save Daily Kaifiyat & Ratings"}
                  onClick={handleSaveToday}
                  icon={CheckCircle}
                />
              </div>
            )}
          </div>
        )}

        {/* Bottom CTA for all roles */}
        <div className="pt-1">
          <OutlineBtn
            label={language === "gu" ? "સત્તાવાર હિફ્ઝ પ્રમાણપત્ર અને અહેવાલ જુઓ" : "View & Print Official Hifz Certificate"}
            onClick={() => setShowReportModal(true)}
            icon={Printer}
          />
        </div>
      </div>

      {/* ─── MODAL 1: ADD NEW DAY ENTRY (FOR TEACHER) ─────────────────────── */}
      {showAddDayModal && (
        <div className="absolute inset-0 z-50 bg-black/70 backdrop-blur-xs flex flex-col justify-end animate-in fade-in duration-200">
          <div className="bg-background rounded-t-[32px] p-5 border-t border-border shadow-2xl max-h-[92%] flex flex-col">
            <div className="w-10 h-1 bg-muted-foreground/30 rounded-full mx-auto mb-3" />

            <div className="flex items-center justify-between pb-3 border-b border-border">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-primary text-white flex items-center justify-center font-bold text-xs">
                  +
                </div>
                <div>
                  <h3 className="font-bold text-sm text-foreground">
                    {language === "gu" ? `દિવસ ${newDayNum} ડાયરીમાં ઉમેરો` : `Log Day ${newDayNum} in Diary`}
                  </h3>
                  <p className="text-[10px] text-muted-foreground">{student.studentName} • Para {student.currentPara}</p>
                </div>
              </div>
              <button onClick={() => setShowAddDayModal(false)} className="p-1.5 rounded-full bg-muted">
                <X size={17} />
              </button>
            </div>

            <form onSubmit={handleAddDaySubmit} className="flex-1 overflow-y-auto py-4 space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-[10px] font-bold text-muted-foreground block mb-1">Day Label</label>
                  <input
                    type="number"
                    value={newDayNum}
                    onChange={e => setNewDayNum(Number(e.target.value))}
                    className="w-full bg-card border border-border rounded-xl px-2.5 py-2 font-bold"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-bold text-muted-foreground block mb-1">Date</label>
                  <input
                    type="text"
                    value={newDate}
                    onChange={e => setNewDate(e.target.value)}
                    className="w-full bg-card border border-border rounded-xl px-2.5 py-2 font-bold"
                  />
                </div>
              </div>

              {/* Sabak Inputs */}
              <div className="bg-emerald-50/60 dark:bg-emerald-950/20 p-3 rounded-2xl border border-emerald-200/50 space-y-2">
                <div className="flex justify-between items-center">
                  <span className="font-bold text-emerald-900 dark:text-emerald-200 text-[11px]">1. Sabak (New Lesson)</span>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map(st => (
                      <button key={st} type="button" onClick={() => setNewSabakStars(st)}>
                        <Star size={14} className={st <= newSabakStars ? "text-amber-400 fill-amber-400" : "text-gray-300"} />
                      </button>
                    ))}
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <input
                    placeholder="Surah (e.g. Al-Ma'idah)"
                    value={newSabakSurah}
                    onChange={e => setNewSabakSurah(e.target.value)}
                    className="bg-card border border-border rounded-xl px-2.5 py-1.5 col-span-2"
                  />
                  <input
                    type="number"
                    placeholder="Lines"
                    value={newSabakLines}
                    onChange={e => setNewSabakLines(Number(e.target.value))}
                    className="bg-card border border-border rounded-xl px-2.5 py-1.5 text-center font-bold"
                  />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    placeholder="Ayah Range (e.g. 83-96)"
                    value={newSabakAyahs}
                    onChange={e => setNewSabakAyahs(e.target.value)}
                    className="bg-card border border-border rounded-xl px-2.5 py-1.5"
                  />
                  <div className="flex items-center justify-between bg-card px-2 py-1 rounded-xl border border-border">
                    <span className="text-[10px] text-muted-foreground">Mistakes:</span>
                    <div className="flex items-center gap-1.5">
                      <button type="button" onClick={() => setNewSabakMistakes(Math.max(0, newSabakMistakes - 1))} className="w-5 h-5 rounded bg-muted font-bold">-</button>
                      <span className="font-mono font-bold">{newSabakMistakes}</span>
                      <button type="button" onClick={() => setNewSabakMistakes(newSabakMistakes + 1)} className="w-5 h-5 rounded bg-muted font-bold">+</button>
                    </div>
                  </div>
                </div>
                {newSabakMistakes > 0 && (
                  <textarea
                    rows={2}
                    placeholder={language === "gu" ? "કઈ ભૂલ થઈ? (દા.ત. આયત 78 માં વકફ ખોટો)" : "What was the mistake? (e.g. wrong Waqf in ayah 78)"}
                    value={newSabakMistakeNote}
                    onChange={e => setNewSabakMistakeNote(e.target.value)}
                    className="w-full bg-card border border-red-200 rounded-xl px-2.5 py-1.5 resize-none outline-none focus:border-red-400"
                  />
                )}
              </div>

              {/* Sabki Inputs */}
              <div className="bg-amber-50/60 dark:bg-amber-950/20 p-3 rounded-2xl border border-amber-200/50 space-y-2">
                <div className="flex justify-between items-center">
                  <span className="font-bold text-amber-900 dark:text-amber-200 text-[11px]">2. Sabak Para (Recent Rev.)</span>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map(st => (
                      <button key={st} type="button" onClick={() => setNewSabkiStars(st)}>
                        <Star size={14} className={st <= newSabkiStars ? "text-amber-400 fill-amber-400" : "text-gray-300"} />
                      </button>
                    ))}
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <input
                    placeholder="Portion (e.g. Para 6 Half)"
                    value={newSabkiPortion}
                    onChange={e => setNewSabkiPortion(e.target.value)}
                    className="bg-card border border-border rounded-xl px-2.5 py-1.5 col-span-2"
                  />
                  <div className="flex items-center justify-between bg-card px-2 py-1 rounded-xl border border-border">
                    <span className="text-[10px] text-muted-foreground">Mistakes:</span>
                    <div className="flex items-center gap-1.5">
                      <button type="button" onClick={() => setNewSabkiMistakes(Math.max(0, newSabkiMistakes - 1))} className="w-5 h-5 rounded bg-muted font-bold">-</button>
                      <span className="font-mono font-bold">{newSabkiMistakes}</span>
                      <button type="button" onClick={() => setNewSabkiMistakes(newSabkiMistakes + 1)} className="w-5 h-5 rounded bg-muted font-bold">+</button>
                    </div>
                  </div>
                </div>
                {newSabkiMistakes > 0 && (
                  <textarea
                    rows={2}
                    placeholder={language === "gu" ? "કઈ ભૂલ થઈ?" : "What was the mistake? (e.g. missed ghunnah in ayah 70)"}
                    value={newSabkiMistakeNote}
                    onChange={e => setNewSabkiMistakeNote(e.target.value)}
                    className="w-full bg-card border border-red-200 rounded-xl px-2.5 py-1.5 resize-none outline-none focus:border-red-400"
                  />
                )}
              </div>

              {/* Daur Inputs */}
              <div className="bg-purple-50/60 dark:bg-purple-950/20 p-3 rounded-2xl border border-purple-200/50 space-y-2">
                <div className="flex justify-between items-center">
                  <span className="font-bold text-purple-900 dark:text-purple-200 text-[11px]">3. Daur (Old Revision)</span>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map(st => (
                      <button key={st} type="button" onClick={() => setNewDaurStars(st)}>
                        <Star size={14} className={st <= newDaurStars ? "text-amber-400 fill-amber-400" : "text-gray-300"} />
                      </button>
                    ))}
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <input
                    placeholder="Daur portion (e.g. Para 1 Full)"
                    value={newDaurPortion}
                    onChange={e => setNewDaurPortion(e.target.value)}
                    className="bg-card border border-border rounded-xl px-2.5 py-1.5 col-span-2"
                  />
                  <div className="flex items-center justify-between bg-card px-2 py-1 rounded-xl border border-border">
                    <span className="text-[10px] text-muted-foreground">Mistakes:</span>
                    <div className="flex items-center gap-1.5">
                      <button type="button" onClick={() => setNewDaurMistakes(Math.max(0, newDaurMistakes - 1))} className="w-5 h-5 rounded bg-muted font-bold">-</button>
                      <span className="font-mono font-bold">{newDaurMistakes}</span>
                      <button type="button" onClick={() => setNewDaurMistakes(newDaurMistakes + 1)} className="w-5 h-5 rounded bg-muted font-bold">+</button>
                    </div>
                  </div>
                </div>
                {newDaurMistakes > 0 && (
                  <textarea
                    rows={2}
                    placeholder={language === "gu" ? "કઈ ભૂલ થઈ?" : "What was the mistake? (e.g. skipped a line in Ruku 4)"}
                    value={newDaurMistakeNote}
                    onChange={e => setNewDaurMistakeNote(e.target.value)}
                    className="w-full bg-card border border-red-200 rounded-xl px-2.5 py-1.5 resize-none outline-none focus:border-red-400"
                  />
                )}
              </div>

              {/* Remarks */}
              <div>
                <label className="text-[10px] font-bold text-muted-foreground block mb-1">Kaifiyat Note</label>
                <textarea
                  rows={2}
                  value={newKaifiyatNote}
                  onChange={e => setNewKaifiyatNote(e.target.value)}
                  className="w-full bg-card border border-border rounded-xl px-2.5 py-1.5 resize-none"
                />
              </div>

              <PrimaryBtn label={language === "gu" ? "ડાયરીમાં સાચવો" : "Save to Diary"} type="submit" icon={CheckCircle} />
            </form>
          </div>
        </div>
      )}

      {/* ─── MODAL 2: OFFICIAL HIFZ REPORT MODAL ──────────────────────────── */}
      {showReportModal && (
        <div className="absolute inset-0 z-50 bg-black/70 backdrop-blur-xs flex flex-col justify-end animate-in fade-in duration-200">
          <div className="bg-background rounded-t-[32px] p-5 border-t border-border shadow-2xl max-h-[92%] flex flex-col">
            <div className="w-10 h-1 bg-muted-foreground/30 rounded-full mx-auto mb-3" />

            <div className="flex items-center justify-between pb-3 border-b border-border">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-primary text-white flex items-center justify-center font-serif text-sm font-bold">
                  م
                </div>
                <div>
                  <h3 className="font-bold text-sm text-foreground">
                    {language === "gu" ? "સત્તાવાર દૈનિક હિફ્ઝ કૈફિયત અહેવાલ" : "Official Hifz Kaifiyat Report"}
                  </h3>
                  <p className="text-[10px] text-muted-foreground">Markaz Maktab · Madrasa Board</p>
                </div>
              </div>
              <button onClick={() => setShowReportModal(false)} className="p-1.5 rounded-full bg-muted">
                <X size={17} />
              </button>
            </div>

            {/* Printable Certificate Card */}
            <div className="flex-1 overflow-y-auto py-4 space-y-4">
              <div className="bg-card rounded-2xl p-4 border border-border shadow-sm space-y-3">
                {/* Header with Bismillah */}
                <div className="text-center pb-2 border-b border-border/60">
                  <p className="font-serif text-base text-primary font-bold">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</p>
                  <h4 className="font-black text-sm text-foreground mt-0.5">MARKAZ MAKTAB MADRASA</h4>
                  <p className="text-[10px] font-semibold text-muted-foreground">DEPARTMENT OF HIFZ-UL-QURAN AL-KAREEM</p>
                  <span className="inline-block mt-1 bg-primary/10 text-primary text-[9px] font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                    {language === "gu" ? "દૈનિક ૩-સત્ર કૈફિયત પરિણામ પત્રક" : "3-SESSION DAILY EVALUATION REPORT"}
                  </span>
                </div>

                {/* Student Info Box */}
                <div className="grid grid-cols-2 gap-2 bg-muted/40 p-2.5 rounded-xl text-xs">
                  <div>
                    <span className="text-[9px] text-muted-foreground block">{language === "gu" ? "વિદ્યાર્થી" : "Student Name"}</span>
                    <span className="font-bold text-foreground">{student.studentName}</span>
                  </div>
                  <div>
                    <span className="text-[9px] text-muted-foreground block">{language === "gu" ? "રોલ નંબર અને વર્ગ" : "Roll & Class"}</span>
                    <span className="font-bold text-foreground">{student.roll} • {student.class}</span>
                  </div>
                  <div>
                    <span className="text-[9px] text-muted-foreground block">{language === "gu" ? "જોડાવાની તારીખ" : "Date of Joining"}</span>
                    <span className="font-medium text-foreground">{student.joiningDate}</span>
                  </div>
                  <div>
                    <span className="text-[9px] text-muted-foreground block">{language === "gu" ? "ચાલુ પારો અને શરૂઆત" : "Para Started"}</span>
                    <span className="font-medium text-foreground">Para {student.currentPara} ({student.paraStartDate})</span>
                  </div>
                </div>

                {/* 3-Term Kaifiyat Summary Table */}
                <div className="space-y-2">
                  <h5 className="text-[11px] font-bold text-foreground uppercase tracking-wider">
                    {language === "gu" ? "સત્રવાર કૈફિયત વિગતો (3 Sessions)" : "Session Breakdown & Kaifiyat"}
                  </h5>

                  {/* Sabak Row */}
                  <div className="bg-emerald-50/60 dark:bg-emerald-950/20 p-2.5 rounded-xl border border-emerald-200/60 space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-emerald-900 dark:text-emerald-200">
                        ૧. સબક (Sabak - New Lesson)
                      </span>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-200 text-emerald-900">
                        {student.sabak.rating} ({student.sabak.stars}★)
                      </span>
                    </div>
                    <p className="text-[11px] text-foreground font-medium">{student.sabak.portion}</p>
                    <div className="flex gap-3 text-[10px] text-muted-foreground pt-0.5">
                      <span>{student.sabak.lines} {language === "gu" ? "લીટીઓ" : "Lines"}</span>
                      <span>• {language === "gu" ? "ભૂલ" : "Mistakes"}: <strong>{student.sabak.mistakes}</strong></span>
                      <span>• {language === "gu" ? "અટકન" : "Atkan"}: <strong>{student.sabak.atkan}</strong></span>
                      <span>• {language === "gu" ? "તજવીદ" : "Tajweed"}: <strong>{student.sabak.tajweedScore}%</strong></span>
                    </div>
                    <p className="text-[10px] text-emerald-800 dark:text-emerald-300 italic pt-0.5">
                      "{student.sabak.kaifiyat}"
                    </p>
                  </div>

                  {/* Sabak Para Row */}
                  <div className="bg-amber-50/60 dark:bg-amber-950/20 p-2.5 rounded-xl border border-amber-200/60 space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-amber-900 dark:text-amber-200">
                        ૨. સબક પારો (Sabak Para - Recent Rev.)
                      </span>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-200 text-amber-900">
                        {student.sabakPara.rating} ({student.sabakPara.stars}★)
                      </span>
                    </div>
                    <p className="text-[11px] text-foreground font-medium">{student.sabakPara.portion}</p>
                    <div className="flex gap-3 text-[10px] text-muted-foreground pt-0.5">
                      <span>{student.sabakPara.lines} {language === "gu" ? "લીટીઓ" : "Lines"}</span>
                      <span>• {language === "gu" ? "ભૂલ" : "Mistakes"}: <strong>{student.sabakPara.mistakes}</strong></span>
                      <span>• {language === "gu" ? "અટકન" : "Atkan"}: <strong>{student.sabakPara.atkan}</strong></span>
                      <span>• {language === "gu" ? "તજવીદ" : "Tajweed"}: <strong>{student.sabakPara.tajweedScore}%</strong></span>
                    </div>
                    <p className="text-[10px] text-amber-800 dark:text-amber-300 italic pt-0.5">
                      "{student.sabakPara.kaifiyat}"
                    </p>
                  </div>

                  {/* Daur Row */}
                  <div className="bg-purple-50/60 dark:bg-purple-950/20 p-2.5 rounded-xl border border-purple-200/60 space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-purple-900 dark:text-purple-200">
                        ૩. દૌર / મંઝિલ (Daur - Old Rev.)
                      </span>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-purple-200 text-purple-900">
                        {student.daur.rating} ({student.daur.stars}★)
                      </span>
                    </div>
                    <p className="text-[11px] text-foreground font-medium">{student.daur.portion}</p>
                    <div className="flex gap-3 text-[10px] text-muted-foreground pt-0.5">
                      <span>{student.daur.lines} {language === "gu" ? "લીટીઓ" : "Lines"}</span>
                      <span>• {language === "gu" ? "ભૂલ" : "Mistakes"}: <strong>{student.daur.mistakes}</strong></span>
                      <span>• {language === "gu" ? "અટકન" : "Atkan"}: <strong>{student.daur.atkan}</strong></span>
                      <span>• {language === "gu" ? "તજવીદ" : "Tajweed"}: <strong>{student.daur.tajweedScore}%</strong></span>
                    </div>
                    <p className="text-[10px] text-purple-800 dark:text-purple-300 italic pt-0.5">
                      "{student.daur.kaifiyat}"
                    </p>
                  </div>
                </div>

                {/* Overall Day Rating & Signatures */}
                <div className="p-3 bg-muted/40 rounded-xl space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <div>
                      <span className="text-[9px] font-bold uppercase text-muted-foreground">{language === "gu" ? "આજનો એકંદર ગ્રેડ" : "Overall Day Grade"}</span>
                      <p className="text-sm font-black text-primary">{student.overallGrade} ({avgStars} / 5 Stars)</p>
                    </div>
                    <div className="text-right">
                      <span className="text-[9px] font-bold uppercase text-muted-foreground">{language === "gu" ? "દૈનિક પઠન" : "Total Recited"}</span>
                      <p className="text-sm font-black text-foreground">{totalLinesToday} {language === "gu" ? "લીટીઓ" : "Lines"}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 pt-3 border-t border-border/60 text-center">
                    <div>
                      <div className="h-6 border-b border-muted-foreground/30 flex items-end justify-center pb-1">
                        <span className="font-serif text-xs text-primary font-bold">قاری سعید احمد</span>
                      </div>
                      <p className="text-[9px] font-bold text-foreground mt-1">{student.teacherName}</p>
                      <p className="text-[8px] text-muted-foreground">{language === "gu" ? "હિફ્ઝ ઉસ્તાદ (Teacher)" : "Hifz Instructor"}</p>
                    </div>

                    <div>
                      <div className="h-6 border-b border-muted-foreground/30 flex items-end justify-center pb-1">
                        <span className="font-serif text-xs text-amber-700 font-bold">مفتی زبیر احمد</span>
                      </div>
                      <p className="text-[9px] font-bold text-foreground mt-1">Maulana Zubair (Principal)</p>
                      <p className="text-[8px] text-muted-foreground">{language === "gu" ? "આચાર્ય મંજૂરી (Seal)" : "Principal Verification"}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Print & Share CTA */}
            <div className="pt-2 flex gap-2">
              <button
                onClick={() => {
                  setToastMsg(language === "gu" ? "અહેવાલ સફળતાપૂર્વક પ્રિન્ટ / સેવ થયો!" : "Report printed & exported successfully!");
                  setShowReportModal(false);
                }}
                className="flex-1 bg-primary text-white py-2.5 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 shadow-sm active:scale-95"
              >
                <Download size={15} /> {language === "gu" ? "PDF સેવ કરો" : "Download PDF"}
              </button>
              <button
                onClick={() => {
                  setToastMsg(language === "gu" ? "વાલીના WhatsApp પર અહેવાલ મોકલાયો!" : "Report shared with parent on WhatsApp!");
                  setShowReportModal(false);
                }}
                className="flex-1 bg-emerald-600 text-white py-2.5 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 shadow-sm active:scale-95"
              >
                <Send size={15} /> {language === "gu" ? "વાલીને મોકલો" : "Share with Parent"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── QURAN SABAK & PROGRESS SCREENS ─────────────────────────────────────────

function QuranSabakEntryScreen({ onBack }: { onBack: () => void }) {
  const [selectedStudent, setSelectedStudent] = useState(1);
  const [para, setPara] = useState(7);
  const [surah, setSurah] = useState("Surah Al-Ma'idah");
  const [linesRead, setLinesRead] = useState(18);
  const [sabki, setSabki] = useState("Para 6 (Wa Law Annana) - Full");
  const [manzil, setManzil] = useState("Para 1 & Para 2 Revision");
  const [grade, setGrade] = useState("Mumtaz (Excellent)");
  const [notes, setNotes] = useState("MashaAllah excellent recitation with clear tajweed.");
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSuccess(true);
  };

  if (success) {
    return (
      <div className="absolute inset-0 flex flex-col items-center justify-center p-6 bg-background text-center space-y-4">
        <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center shadow-lg">
          <CheckCircle size={40} />
        </div>
        <h2 className="text-xl font-bold text-foreground">Sabak Progress Saved!</h2>
        <p className="text-xs text-muted-foreground max-w-xs leading-relaxed">
          Daily Quran lesson and <strong>{linesRead} lines</strong> progress recorded for <strong>{students.find(s => s.id === selectedStudent)?.name}</strong>.
        </p>
        <PrimaryBtn label="Done" onClick={onBack} />
      </div>
    );
  }

  return (
    <div className="absolute inset-0 flex flex-col bg-background">
      <AppBar title="Mark Daily Sabak & Lines" onBack={onBack} />
      <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-4 space-y-4 pb-20">
        <FormGroup label="Select Student">
          <select value={selectedStudent} onChange={e => setSelectedStudent(Number(e.target.value))} className="w-full bg-card border border-border rounded-xl px-3 py-2.5 text-sm font-medium text-foreground outline-none focus:border-primary">
            {students.map(s => (
              <option key={s.id} value={s.id}>{s.name} ({s.class})</option>
            ))}
          </select>
        </FormGroup>

        <div className="grid grid-cols-2 gap-3">
          <FormGroup label="Current Para (1-30)">
            <select value={para} onChange={e => setPara(Number(e.target.value))} className="w-full bg-card border border-border rounded-xl px-3 py-2.5 text-sm font-medium text-foreground outline-none focus:border-primary">
              {Array.from({ length: 30 }, (_, i) => i + 1).map(p => (
                <option key={p} value={p}>Para {p}</option>
              ))}
            </select>
          </FormGroup>
          <FormGroup label="Lines Read Today">
            <input type="number" value={linesRead} onChange={e => setLinesRead(Number(e.target.value))} min="1" max="240" className="w-full bg-card border border-border rounded-xl px-3 py-2.5 text-sm font-medium text-foreground outline-none focus:border-primary" />
          </FormGroup>
        </div>

        <FormGroup label="Surah & Ayah Range (Daily Sabak)">
          <input type="text" value={surah} onChange={e => setSurah(e.target.value)} placeholder="e.g. Surah Al-Ma'idah Ayah 83-96" className="w-full bg-card border border-border rounded-xl px-3 py-2.5 text-sm font-medium text-foreground outline-none focus:border-primary" />
        </FormGroup>

        <FormGroup label="Sabki (Recent Revision)">
          <input type="text" value={sabki} onChange={e => setSabki(e.target.value)} placeholder="e.g. Para 6 Full Revision" className="w-full bg-card border border-border rounded-xl px-3 py-2.5 text-sm font-medium text-foreground outline-none focus:border-primary" />
        </FormGroup>

        <FormGroup label="Manzil (Back Revision)">
          <input type="text" value={manzil} onChange={e => setManzil(e.target.value)} placeholder="e.g. Para 1 & 2 Revision" className="w-full bg-card border border-border rounded-xl px-3 py-2.5 text-sm font-medium text-foreground outline-none focus:border-primary" />
        </FormGroup>

        <FormGroup label="Sabak Performance Rating">
          <div className="grid grid-cols-3 gap-2">
            {["Mumtaz (Excellent)", "Jayyid (Good)", "Da'if (Needs Work)"].map(g => (
              <button type="button" key={g} onClick={() => setGrade(g)} className={`p-2 rounded-xl text-[11px] font-bold border transition-all ${grade === g ? "bg-primary text-white border-primary" : "bg-card text-foreground border-border"}`}>
                {g.split(" ")[0]}
              </button>
            ))}
          </div>
        </FormGroup>

        <FormGroup label="Teacher Remarks & Tajweed Feedback">
          <textarea rows={3} value={notes} onChange={e => setNotes(e.target.value)} className="w-full bg-card border border-border rounded-xl p-3 text-sm text-foreground outline-none focus:border-primary resize-none" />
        </FormGroup>

        <div className="pt-2">
          <PrimaryBtn label="Save Sabak Entry" type="submit" icon={BookOpen} />
        </div>
      </form>
    </div>
  );
}

function QuranProgressScreen({ onBack }: { onBack: () => void }) {
  const s = quranSabakData[0];
  const percent = Math.round((s.linesCompletedTotal / s.totalLinesInPara) * 100);

  return (
    <div className="absolute inset-0 flex flex-col bg-background">
      <AppBar title="My Quran Progress" onBack={onBack} />
      <div className="flex-1 overflow-y-auto p-4 space-y-4 pb-20">
        {/* Banner */}
        <div className="bg-emerald-800 rounded-2xl p-4 text-white shadow-md relative overflow-hidden">
          <div className="flex justify-between items-start mb-3">
            <div>
              <span className="bg-white/20 text-amber-200 text-[10px] font-bold px-2.5 py-0.5 rounded-full border border-white/20">
                Active Hifz Progress
              </span>
              <h3 className="text-xl font-bold mt-1">{s.paraName}</h3>
              <p className="text-white/70 text-xs">{s.currentSurah}</p>
            </div>
            <div className="text-right">
              <span className="text-2xl font-black text-amber-300">{percent}%</span>
              <p className="text-[10px] text-white/60">Para Completion</p>
            </div>
          </div>

          <div className="space-y-1">
            <div className="flex justify-between text-[11px] font-medium text-white/80">
              <span>{s.linesCompletedTotal} / {s.totalLinesInPara} Lines Completed</span>
              <span>Today: +{s.linesReadToday} Lines</span>
            </div>
            <div className="w-full bg-white/20 rounded-full h-2.5 overflow-hidden">
              <div className="bg-amber-400 h-full rounded-full transition-all duration-500" style={{ width: `${percent}%` }} />
            </div>
          </div>
        </div>

        {/* 30 Para Grid Visualizer */}
        <div className="bg-card rounded-2xl p-4 border border-border shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <SectionHeader title="30 Supara Grid" />
            <span className="text-[11px] text-muted-foreground font-semibold">Current: Para {s.currentPara}</span>
          </div>
          <div className="grid grid-cols-6 gap-2">
            {Array.from({ length: 30 }, (_, i) => i + 1).map(p => {
              const completed = p < s.currentPara;
              const current = p === s.currentPara;
              return (
                <div key={p} className={`h-11 rounded-xl flex flex-col items-center justify-center font-bold text-xs border transition-all ${completed ? "bg-emerald-600 text-white border-emerald-700" : current ? "bg-amber-400 text-amber-950 border-amber-500 ring-2 ring-amber-300 shadow-sm" : "bg-muted/60 text-muted-foreground border-border/40"}`}>
                  <span className="text-[9px] font-normal leading-none">P-</span>
                  <span>{p}</span>
                </div>
              );
            })}
          </div>
          <div className="flex items-center justify-around text-[10px] text-muted-foreground pt-1 border-t border-border/50">
            <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-emerald-600" /> Completed</span>
            <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-amber-400" /> In Progress</span>
            <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-muted" /> Upcoming</span>
          </div>
        </div>

        {/* Daily Sabak Record */}
        <div className="bg-card rounded-2xl p-4 border border-border shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <SectionHeader title="Today's Lesson Breakdown" />
            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${s.gradeColor}`}>
              {s.grade}
            </span>
          </div>

          <div className="space-y-2 text-xs">
            <div className="p-2.5 rounded-xl bg-muted/50 border border-border/40">
              <p className="text-[10px] font-bold text-muted-foreground uppercase">Sabak (Daily Lesson)</p>
              <p className="font-bold text-foreground mt-0.5">{s.sabak}</p>
            </div>

            <div className="p-2.5 rounded-xl bg-muted/50 border border-border/40">
              <p className="text-[10px] font-bold text-muted-foreground uppercase">Sabki (Recent Revision)</p>
              <p className="font-bold text-foreground mt-0.5">{s.sabki}</p>
            </div>

            <div className="p-2.5 rounded-xl bg-muted/50 border border-border/40">
              <p className="text-[10px] font-bold text-muted-foreground uppercase">Manzil (Back Revision)</p>
              <p className="font-bold text-foreground mt-0.5">{s.manzil}</p>
            </div>
          </div>

          <div className="pt-2 border-t border-border/50">
            <p className="text-[10px] font-bold text-muted-foreground uppercase mb-1">Teacher Remarks ({s.teacherName})</p>
            <p className="text-xs text-foreground italic leading-relaxed bg-amber-50 dark:bg-amber-950/20 p-2.5 rounded-xl border border-amber-200/50">
              "{s.teacherNotes}"
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── FEE MANAGEMENT SCREENS ──────────────────────────────────────────────────

function FeeDashboardScreen({ onNav, onBack, records: allRecords }: { onNav: (s: Screen) => void; onBack: () => void; records: FeeRecord[] }) {
  const [shift, setShift] = useState("All");
  const [feeMonth, setFeeMonth] = useState(CURRENT_FEE_MONTH);
  const shiftOfRecord = (f: FeeRecord) => students.find(st => st.id === f.studentId)?.shift ?? "Morning";
  const months = [...new Set(allRecords.map(f => f.month))].sort((a, b) => new Date(`1 ${a}`).getTime() - new Date(`1 ${b}`).getTime());
  const month = allRecords.filter(f => f.month === feeMonth);
  const records = shift === "All" ? month : month.filter(f => shiftOfRecord(f) === shift);
  const sumOf = (list: FeeRecord[], st?: string) => list.filter(f => !st || f.status === st).reduce((acc, f) => acc + f.amount, 0);
  const totalAmount = sumOf(records);
  const collected = sumOf(records, "Paid");
  const pending = sumOf(records, "Pending");
  const overdue = sumOf(records, "Overdue");

  return (
    <div className="absolute inset-0 flex flex-col bg-background">
      <AppBar title="Fee Management" onBack={onBack} right={
        <button onClick={() => onNav("collect_fee")} className="p-1.5 rounded-full bg-primary/10 text-primary active:scale-90"><Plus size={18} /></button>
      } />

      <div className="flex-1 overflow-y-auto px-4 pt-3 pb-24 space-y-4">
        {/* Banner */}
        <div className="bg-primary rounded-2xl p-4 text-white shadow-md relative overflow-hidden">
          <div className="flex justify-between items-center mb-1">
            <span className="text-xs text-white/70 font-medium">{feeMonth} Collection{shift !== "All" ? ` · ${shift}` : ""}</span>
            <span className="bg-white/20 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">Monthly Fees</span>
          </div>
          <h2 className="text-2xl font-black text-amber-300">₹{collected.toLocaleString()}</h2>
          <p className="text-xs text-white/70 mt-0.5">Collected out of ₹{totalAmount.toLocaleString()} Expected</p>

          <div className="mt-3">
            <div className="w-full bg-white/20 rounded-full h-2 overflow-hidden">
              <div className="bg-amber-400 h-full rounded-full" style={{ width: `${totalAmount ? Math.round(collected / totalAmount * 100) : 0}%` }} />
            </div>
          </div>
        </div>

        {/* Month + shift filters */}
        <div className="flex gap-2">
          {months.map(m => (
            <button key={m} onClick={() => setFeeMonth(m)} className={`flex-1 py-2 rounded-xl text-xs font-semibold transition-colors ${feeMonth === m ? "bg-foreground text-background" : "bg-card border border-border text-muted-foreground"}`}>
              {m}{allRecords.some(f => f.month === m && f.status === "Overdue") ? " ⚠" : ""}
            </button>
          ))}
        </div>
        <p className="text-[10px] text-muted-foreground -mt-2">{`Due on the ${FEE_DUE_DAY}th of each month · unpaid after that becomes Overdue`}</p>
        <div className="flex gap-2">
          {["All", "Morning", "Afternoon", "Evening"].map(s => (
            <button key={s} onClick={() => setShift(s)} className={`flex-1 py-2 rounded-xl text-xs font-semibold transition-colors ${shift === s ? "bg-primary text-white" : "bg-card border border-border text-muted-foreground"}`}>{s}</button>
          ))}
        </div>

        {/* Collection per shift */}
        {shift === "All" && (
          <div className="bg-card rounded-2xl p-4 border border-border shadow-sm space-y-3">
            <SectionHeader title="Shift-wise Collection" />
            {["Morning", "Afternoon", "Evening"].map(s => {
              const list = month.filter(f => shiftOfRecord(f) === s);
              const exp = sumOf(list), got = sumOf(list, "Paid"), due = exp - got;
              const pct = exp ? Math.round((got / exp) * 100) : 0;
              return (
                <button key={s} onClick={() => setShift(s)} className="w-full text-left">
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="font-semibold text-foreground">{s} <span className="text-muted-foreground font-normal">· {list.length} students</span></span>
                    <span className="font-bold text-emerald-600">₹{got.toLocaleString("en-IN")}<span className="text-muted-foreground font-normal"> / ₹{exp.toLocaleString("en-IN")}</span></span>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden"><div className="h-full bg-primary rounded-full" style={{ width: `${pct}%` }} /></div>
                  <p className={`text-[10px] mt-1 ${due ? "text-rose-600" : "text-emerald-600"}`}>{due ? `₹${due.toLocaleString("en-IN")} still due` : "Fully collected"}</p>
                </button>
              );
            })}
          </div>
        )}

        {/* Stats Grid */}
        <div className="grid grid-cols-3 gap-2.5">
          <div className="bg-card rounded-2xl p-3 text-center border border-border shadow-sm">
            <p className="text-lg font-black text-emerald-600">₹{collected}</p>
            <p className="text-[10px] font-bold text-foreground">Collected</p>
            <p className="text-[9px] text-muted-foreground">{records.filter(f => f.status === "Paid").length} Paid</p>
          </div>
          <div className="bg-card rounded-2xl p-3 text-center border border-border shadow-sm">
            <p className="text-lg font-black text-amber-600">₹{pending}</p>
            <p className="text-[10px] font-bold text-foreground">Pending</p>
            <p className="text-[9px] text-muted-foreground">{records.filter(f => f.status === "Pending").length} Due</p>
          </div>
          <div className="bg-card rounded-2xl p-3 text-center border border-border shadow-sm">
            <p className="text-lg font-black text-rose-600">₹{overdue}</p>
            <p className="text-[10px] font-bold text-foreground">Overdue</p>
            <p className="text-[9px] text-muted-foreground">{records.filter(f => f.status === "Overdue").length} Defaulters</p>
          </div>
        </div>

        {/* Quick Actions */}
        <div>
          <SectionHeader title="Fee Actions" />
          <div className="grid grid-cols-3 gap-3 mt-2">
            {[
              { label: "Collect Fee", icon: Plus, s: "collect_fee" as Screen, c: "bg-emerald-50 text-emerald-700" },
              { label: "Fee Records", icon: FileText, s: "student_fees" as Screen, c: "bg-blue-50 text-blue-700" },
              { label: "Reminders", icon: Send, s: "student_fees" as Screen, c: "bg-purple-50 text-purple-700" },
            ].map(a => (
              <button key={a.label} onClick={() => onNav(a.s)} className="flex flex-col items-center gap-1.5 active:scale-95 transition-transform">
                <div className={`w-13 h-13 ${a.c} rounded-2xl flex items-center justify-center shadow-sm`}>
                  <a.icon size={20} />
                </div>
                <span className="text-[11px] font-semibold text-foreground text-center leading-tight">{a.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Recent Transactions */}
        <div className="bg-card rounded-2xl p-4 border border-border shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <SectionHeader title="Recent Collections" />
            <button onClick={() => onNav("student_fees")} className="text-xs text-primary font-semibold flex items-center gap-0.5">
              View All <ChevronRight size={14} />
            </button>
          </div>
          <div className="space-y-2.5">
            {records.filter(f => f.status === "Paid").slice(0, 6).map(f => (
              <div key={f.id} className="flex items-center justify-between p-2.5 rounded-xl bg-muted/50 border border-border/40">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-xs flex-shrink-0">
                    <FileText size={16} />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-foreground">{f.name}</p>
                    <p className="text-[10px] text-muted-foreground">{f.class} • {f.receiptNo}</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-xs font-bold text-emerald-600">₹{f.amount}</span>
                  <p className="text-[9px] text-muted-foreground">{f.paidDate}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// Classes taught by the logged-in teacher (Qari Saeed Ahmed) – scopes the teacher fee and leave screens
const teacherClasses = classesData.filter(c => c.teacher === "Qari Saeed Ahmed").map(c => c.name);

function TeacherFeeScreen({ records, onCollect, onBack }: { records: FeeRecord[]; onCollect: (studentName?: string) => void; onBack: () => void }) {
  const { language } = useLanguage();
  const [statusFilter, setStatusFilter] = useState("All");
  const myAll = records.filter(f => teacherClasses.includes(f.class));
  const thisMonth = myAll.filter(f => f.month === CURRENT_FEE_MONTH);
  // This month's fees plus anything still unpaid from earlier months
  const mine = myAll.filter(f => f.month === CURRENT_FEE_MONTH || f.status === "Overdue");
  const sum = (st: string) => mine.filter(f => f.status === st).reduce((acc, f) => acc + f.amount, 0);
  const total = thisMonth.reduce((acc, f) => acc + f.amount, 0);
  const collected = thisMonth.filter(f => f.status === "Paid").reduce((acc, f) => acc + f.amount, 0);
  const rows = statusFilter === "All" ? mine : mine.filter(f => f.status === statusFilter);
  const badge = (st: string) => st === "Paid" ? "bg-emerald-50 text-emerald-700" : st === "Overdue" ? "bg-rose-50 text-rose-600" : "bg-amber-50 text-amber-700";
  return (
    <div className="absolute inset-0 flex flex-col bg-background">
      <AppBar title={language === "gu" ? "મારા વર્ગની ફી" : "My Class Fees"} onBack={onBack} right={
        <button onClick={() => onCollect()} className="p-1.5 rounded-full bg-primary/10 text-primary active:scale-90"><Plus size={18} /></button>
      } />
      <div className="flex-1 overflow-y-auto px-4 pt-3 pb-6 space-y-4">
        <div className="bg-primary rounded-2xl p-4 text-white shadow-md">
          <div className="flex justify-between items-center mb-1">
            <span className="text-xs text-white/70 font-medium">August 2026 · My Classes</span>
            <span className="bg-white/20 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">{mine.length} Students</span>
          </div>
          <h2 className="text-2xl font-black text-amber-300">₹{collected.toLocaleString("en-IN")}</h2>
          <p className="text-xs text-white/70 mt-0.5">Collected out of ₹{total.toLocaleString("en-IN")} expected</p>
          <div className="mt-3 w-full bg-white/20 rounded-full h-2 overflow-hidden">
            <div className="bg-amber-400 h-full rounded-full" style={{ width: `${total ? Math.round(collected / total * 100) : 0}%` }} />
          </div>
          <p className="text-[10px] text-white/60 mt-2">{teacherClasses.join(" • ")}</p>
        </div>
        <div className="grid grid-cols-3 gap-2.5">
          {[["Paid", "text-emerald-600"], ["Pending", "text-amber-600"], ["Overdue", "text-rose-600"]].map(([st, color]) => (
            <div key={st} className="bg-card rounded-2xl p-3 text-center border border-border shadow-sm">
              <p className={`text-lg font-black ${color}`}>₹{sum(st).toLocaleString("en-IN")}</p>
              <p className="text-[10px] font-bold text-foreground">{st === "Paid" ? "Collected" : st}</p>
              <p className="text-[9px] text-muted-foreground">{mine.filter(f => f.status === st).length} {mine.filter(f => f.status === st).length === 1 ? "student" : "students"}</p>
            </div>
          ))}
        </div>
        <PrimaryBtn label={language === "gu" ? "ફી વસૂલ કરો" : "Collect Fee"} onClick={() => onCollect()} icon={Plus} />
        <div className="flex gap-2 overflow-x-auto pb-1">
          {["All", "Pending", "Overdue", "Paid"].map(s => <Chip key={s} label={s} active={statusFilter === s} onClick={() => setStatusFilter(s)} />)}
        </div>
        <div className="space-y-2">
          {rows.length === 0 && <p className="text-center text-xs text-muted-foreground py-6">No {statusFilter.toLowerCase()} fees</p>}
          {rows.map(f => (
            <div key={f.id} className="bg-card rounded-2xl p-3.5 border border-border shadow-sm flex items-center gap-3">
              <Avatar initials={f.name.split(" ").map(w => w[0]).join("").slice(0, 2)} />
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-foreground text-sm truncate">{f.name}</p>
                <p className="text-[11px] text-muted-foreground">{f.roll} · {f.class}</p>
                <p className={`text-[10px] font-semibold ${f.status === "Paid" ? "text-muted-foreground" : f.status === "Overdue" ? "text-rose-600" : "text-amber-700"}`}>{f.status === "Paid" ? `${f.receiptNo} · ${f.paidDate}` : `${f.status} · ${f.month}`}</p>
              </div>
              <div className="text-right flex flex-col items-end gap-1">
                <span className="text-sm font-bold text-foreground">₹{f.amount.toLocaleString("en-IN")}</span>
                {f.status === "Paid" ? (
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${badge(f.status)}`}>Paid</span>
                ) : (
                  <button onClick={() => onCollect(f.name)} className="bg-primary text-white text-[10px] font-bold px-2.5 py-1 rounded-lg active:scale-95">Collect</button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function CollectFeeScreen({ onBack, allowedClasses, initialStudent, onRecord }: {
  onBack: () => void;
  // When set (teacher portal), only these classes and their students can be picked
  allowedClasses?: string[];
  initialStudent?: string;
  onRecord?: (studentName: string, month: string, amount: number, method: string) => string;
}) {
  const { t, language } = useLanguage();
  const startStudent = students.find(s => s.name === initialStudent) ?? (allowedClasses ? students.find(s => allowedClasses.includes(s.class)) : undefined) ?? students[0];
  const [selectedClass, setSelectedClass] = useState("All Classes");
  const [selectedBatch, setSelectedBatch] = useState(allowedClasses ? "All Batches" : "Morning");
  const [selectedStudent, setSelectedStudent] = useState(startStudent.name);
  const [amount, setAmount] = useState(startStudent.fee.replace(/[^0-9]/g, "") || "1200");
  const [receiptNo, setReceiptNo] = useState("REC-9945");
  const [month, setMonth] = useState("August 2026");
  const [monthType, setMonthType] = useState<"all" | "gregorian" | "islamic">("all");
  const [method, setMethod] = useState("Cash");
  const [success, setSuccess] = useState(false);

  // 12 Gregorian Months (1-12)
  const gregorianMonths = [
    { id: "January 2026", label: language === "gu" ? "૧. જાન્યુઆરી ૨૦૨૬ (1. January)" : "1. January 2026" },
    { id: "February 2026", label: language === "gu" ? "૨. ફેબ્રુઆરી ૨૦૨૬ (2. February)" : "2. February 2026" },
    { id: "March 2026", label: language === "gu" ? "૩. માર્ચ ૨૦૨૬ (3. March)" : "3. March 2026" },
    { id: "April 2026", label: language === "gu" ? "૪. એપ્રિલ ૨૦૨૬ (4. April)" : "4. April 2026" },
    { id: "May 2026", label: language === "gu" ? "૫. મે ૨૦૨૬ (5. May)" : "5. May 2026" },
    { id: "June 2026", label: language === "gu" ? "૬. જૂન ૨૦૨૬ (6. June)" : "6. June 2026" },
    { id: "July 2026", label: language === "gu" ? "૭. જુલાઈ ૨૦૨૬ (7. July)" : "7. July 2026" },
    { id: "August 2026", label: language === "gu" ? "૮. ઓગસ્ટ ૨૦૨૬ (8. August)" : "8. August 2026" },
    { id: "September 2026", label: language === "gu" ? "૯. સપ્ટેમ્બર ૨૦૨૬ (9. September)" : "9. September 2026" },
    { id: "October 2026", label: language === "gu" ? "૧૦. ઓક્ટોબર ૨૦૨૬ (10. October)" : "10. October 2026" },
    { id: "November 2026", label: language === "gu" ? "૧૧. નવેમ્બર ૨૦૨૬ (11. November)" : "11. November 2026" },
    { id: "December 2026", label: language === "gu" ? "૧૨. ડિસેમ્બર ૨૦૨૬ (12. December)" : "12. December 2026" },
  ];

  // 12 Islamic Hijri Months (1-12)
  const islamicMonths = [
    { id: "1. Muharram", label: language === "gu" ? "૧. મુહર્રમ (1. Muharram - محرم)" : "1. Muharram (محرم)" },
    { id: "2. Safar", label: language === "gu" ? "૨. સફર (2. Safar - صفر)" : "2. Safar (صفر)" },
    { id: "3. Rabi' al-Awwal", label: language === "gu" ? "૩. રબી ઉલ-અવ્વલ (3. Rabi' al-Awwal)" : "3. Rabi' al-Awwal (ربيع الأول)" },
    { id: "4. Rabi' al-Thani", label: language === "gu" ? "૪. રબી ઉસ-સાની (4. Rabi' al-Thani)" : "4. Rabi' al-Thani (ربيع الثاني)" },
    { id: "5. Jumada al-Awwal", label: language === "gu" ? "૫. જમાદિલ અવ્વલ (5. Jumada al-Awwal)" : "5. Jumada al-Awwal (جمادى الأولى)" },
    { id: "6. Jumada al-Thani", label: language === "gu" ? "૬. જમાદિસ સાની (6. Jumada al-Thani)" : "6. Jumada al-Thani (جمادى الثانية)" },
    { id: "7. Rajab", label: language === "gu" ? "૭. રજબ (7. Rajab - رجب)" : "7. Rajab (رجب)" },
    { id: "8. Sha'ban", label: language === "gu" ? "૮. શાબાન (8. Sha'ban - شعبان)" : "8. Sha'ban (شعبان)" },
    { id: "9. Ramadan", label: language === "gu" ? "૯. રમઝાન (9. Ramadan - رمضان)" : "9. Ramadan (رمضان)" },
    { id: "10. Shawwal", label: language === "gu" ? "૧૦. શવ્વાલ (10. Shawwal - شوال)" : "10. Shawwal (شوال)" },
    { id: "11. Dhu al-Qi'dah", label: language === "gu" ? "૧૧. ઝીલકઅદ (11. Dhu al-Qi'dah)" : "11. Dhu al-Qi'dah (ذو القعدة)" },
    { id: "12. Dhu al-Hijjah", label: language === "gu" ? "૧૨. ઝિલહિજ્જા (12. Dhu al-Hijjah)" : "12. Dhu al-Hijjah (ذو الحجة)" },
  ];

  // Available classes
  const classList = ["All Classes", ...(allowedClasses ?? classesData.filter(c => selectedBatch === "All Batches" || c.shift === selectedBatch).map(c => c.name))];
  useEffect(() => { if (!classList.includes(selectedClass)) setSelectedClass("All Classes"); }, [selectedBatch]);

  // Available batches (Morning, Afternoon, Evening)
  const batchList = [
    { id: "Morning", label: language === "gu" ? "સવાર (Morning)" : "Morning (7–9 AM)", icon: "☀️" },
    { id: "Afternoon", label: language === "gu" ? "બપોર (Afternoon)" : "Afternoon (2:30–4:30 PM)", icon: "🌤️" },
    { id: "Evening", label: language === "gu" ? "સાંજ (Evening)" : "Evening (7:30–9:30 PM)", icon: "🌙" },
    { id: "All Batches", label: language === "gu" ? "બધી બેચ (All)" : "All Batches", icon: "🕒" },
  ];

  // Filter students by selected Class & Batch
  const filteredStudents = students.filter(s => {
    if (allowedClasses && !allowedClasses.includes(s.class)) return false;
    const matchClass = selectedClass === "All Classes" || s.class === selectedClass;
    const matchBatch = selectedBatch === "All Batches" || s.shift === selectedBatch;
    return matchClass && matchBatch;
  });

  // Auto-sync selected student & fee amount when class or batch changes
  useEffect(() => {
    if (filteredStudents.length > 0) {
      if (!filteredStudents.some(s => s.name === selectedStudent)) {
        const first = filteredStudents[0];
        setSelectedStudent(first.name);
        const parsedFee = first.fee.replace(/[^0-9]/g, "");
        if (parsedFee) setAmount(parsedFee);
      }
    }
  }, [selectedClass, selectedBatch]);

  const handleStudentChange = (name: string) => {
    setSelectedStudent(name);
    const found = students.find(s => s.name === name);
    if (found) {
      const parsedFee = found.fee.replace(/[^0-9]/g, "");
      if (parsedFee) setAmount(parsedFee);
    }
  };

  const currentStudentObj = students.find(s => s.name === selectedStudent) || students[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (onRecord) setReceiptNo(onRecord(selectedStudent, month, Number(amount), method));
    setSuccess(true);
  };

  if (success) {
    return (
      <div className="absolute inset-0 flex flex-col items-center justify-center p-6 bg-background text-center space-y-4">
        <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center shadow-lg">
          <CheckCircle size={40} />
        </div>
        <h2 className="text-xl font-bold text-foreground">Fee Payment Recorded!</h2>
        <div className="bg-card rounded-2xl p-4 border border-border w-full text-left space-y-2 text-xs shadow-sm">
          <div className="flex justify-between border-b border-border/50 pb-2">
            <span className="text-muted-foreground">Receipt No:</span>
            <span className="font-mono font-bold text-foreground">{receiptNo}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Student Name:</span>
            <span className="font-bold text-foreground">{selectedStudent}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Class & Batch:</span>
            <span className="font-bold text-foreground">{currentStudentObj.class} • {currentStudentObj.shift} Batch</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Fee Month:</span>
            <span className="font-bold text-foreground">{month}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Amount Paid:</span>
            <span className="font-bold text-emerald-600">₹{amount}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Payment Method:</span>
            <span className="font-bold text-foreground">{method}</span>
          </div>
        </div>
        <PrimaryBtn label="Print Receipt" onClick={onBack} icon={Printer} />
      </div>
    );
  }

  return (
    <div className="absolute inset-0 flex flex-col bg-background">
      <AppBar title={language === "gu" ? "ફી ચુકવણી નોંધણી" : "Record Fee Payment"} onBack={onBack} />
      <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-4 space-y-3.5 pb-24">
        {/* 1. SELECT CLASS */}
        <FormGroup label={language === "gu" ? "વર્ગ પસંદ કરો (Select Class)" : "Select Class"}>
          <select
            value={selectedClass}
            onChange={e => setSelectedClass(e.target.value)}
            className="w-full bg-card border border-border rounded-xl px-3 py-2.5 text-sm font-medium text-foreground outline-none focus:border-primary shadow-xs"
          >
            {classList.map(c => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </FormGroup>

        {/* 2. SELECT BATCH (MORNING, AFTERNOON, EVENING) */}
        <FormGroup label={language === "gu" ? "બેચ પસંદ કરો (Select Batch: Morning, Afternoon, Evening)" : "Select Batch (Morning, Afternoon, Evening)"}>
          <div className="grid grid-cols-2 gap-2">
            {batchList.map(b => (
              <button
                type="button"
                key={b.id}
                onClick={() => setSelectedBatch(b.id)}
                className={`py-2 px-3 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${
                  selectedBatch === b.id
                    ? "bg-primary text-white border-primary shadow-xs scale-[1.01]"
                    : "bg-card border-border text-foreground hover:bg-muted"
                }`}
              >
                <span>{b.icon}</span>
                <span className="truncate">{b.label}</span>
              </button>
            ))}
          </div>
        </FormGroup>

        {/* 3. SELECT NAME (STUDENT) */}
        <FormGroup label={language === "gu" ? "વિદ્યાર્થીનું નામ પસંદ કરો (Select Name)" : "Select Name (Student)"}>
          {filteredStudents.length > 0 ? (
            <div className="space-y-2">
              <select
                value={selectedStudent}
                onChange={e => handleStudentChange(e.target.value)}
                className="w-full bg-card border border-border rounded-xl px-3 py-2.5 text-sm font-medium text-foreground outline-none focus:border-primary shadow-xs"
              >
                {filteredStudents.map(s => (
                  <option key={s.id} value={s.name}>
                    {s.name} ({s.roll} • {s.class} • {s.shift})
                  </option>
                ))}
              </select>

              {/* Student Details Summary Chip */}
              {currentStudentObj && (
                <div className="bg-secondary/60 rounded-xl p-2.5 border border-border/80 flex items-center justify-between text-xs">
                  <div>
                    <span className="font-bold text-foreground">{currentStudentObj.name}</span>
                    <p className="text-[10px] text-muted-foreground">
                      Roll: {currentStudentObj.roll} • Guardian: {currentStudentObj.guardian}
                    </p>
                  </div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20">
                    {currentStudentObj.shift} Batch
                  </span>
                </div>
              )}
            </div>
          ) : (
            <div className="bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 rounded-xl p-3 text-xs text-amber-800 dark:text-amber-300">
              <p className="font-semibold mb-1">
                {language === "gu" ? "આ વર્ગ અને બેચમાં કોઈ વિદ્યાર્થી મળ્યા નથી" : "No students found in this class and batch."}
              </p>
              <p className="text-[11px] opacity-80">
                {language === "gu" ? "કૃપા કરીને અન્ય બેચ પસંદ કરો અથવા બધા વર્ગ પસંદ કરો." : "Please select another batch or switch to All Classes / All Batches."}
              </p>
            </div>
          )}
        </FormGroup>

        {/* 4. FEE MONTH (GREGORIAN 1-12 & ISLAMIC 1-12) */}
        <FormGroup label={language === "gu" ? "ફી મહિનો (Fee Month: ૧-૧૨ અને ઇસ્લામિક ૧-૧૨)" : "Fee Month (Gregorian 1–12 & Islamic 1–12)"}>
          {/* Quick Toggle Filter */}
          <div className="flex gap-1.5 mb-2">
            <button
              type="button"
              onClick={() => setMonthType("all")}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-all border ${
                monthType === "all"
                  ? "bg-primary text-white border-primary shadow-xs"
                  : "bg-muted/60 text-muted-foreground border-transparent hover:text-foreground"
              }`}
            >
              {language === "gu" ? "બધા મહિના" : "All Months"}
            </button>
            <button
              type="button"
              onClick={() => {
                setMonthType("gregorian");
                if (!gregorianMonths.some(m => m.id === month)) setMonth(gregorianMonths[7].id);
              }}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-all border ${
                monthType === "gregorian"
                  ? "bg-primary text-white border-primary shadow-xs"
                  : "bg-muted/60 text-muted-foreground border-transparent hover:text-foreground"
              }`}
            >
              📅 {language === "gu" ? "કેલેન્ડર (૧-૧૨)" : "Gregorian (1–12)"}
            </button>
            <button
              type="button"
              onClick={() => {
                setMonthType("islamic");
                if (!islamicMonths.some(m => m.id === month)) setMonth(islamicMonths[0].id);
              }}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-all border ${
                monthType === "islamic"
                  ? "bg-emerald-600 text-white border-emerald-600 shadow-xs"
                  : "bg-muted/60 text-muted-foreground border-transparent hover:text-foreground"
              }`}
            >
              🌙 {language === "gu" ? "ઇસ્લામિક (૧-૧૨)" : "Islamic Hijri (1–12)"}
            </button>
          </div>

          <select
            value={month}
            onChange={e => setMonth(e.target.value)}
            className="w-full bg-card border border-border rounded-xl px-3 py-2.5 text-sm font-medium text-foreground outline-none focus:border-primary shadow-xs"
          >
            {(monthType === "all" || monthType === "gregorian") && (
              <optgroup label={language === "gu" ? "📅 કેલેન્ડર મહિના (૧ થી ૧૨)" : "📅 Gregorian Calendar Months (1–12)"}>
                {gregorianMonths.map(m => (
                  <option key={m.id} value={m.id}>
                    {m.label}
                  </option>
                ))}
              </optgroup>
            )}
            {(monthType === "all" || monthType === "islamic") && (
              <optgroup label={language === "gu" ? "🌙 ઇસ્લામિક હિજરી મહિના (૧ થી ૧૨)" : "🌙 Islamic Hijri Months (1–12)"}>
                {islamicMonths.map(m => (
                  <option key={m.id} value={m.id}>
                    {m.label}
                  </option>
                ))}
              </optgroup>
            )}
          </select>
        </FormGroup>

        {/* 5. FEE AMOUNT (₹) */}
        <FormGroup label={language === "gu" ? "ફી રકમ (Fee Amount ₹)" : "Fee Amount (₹)"}>
          <input
            type="number"
            value={amount}
            onChange={e => setAmount(e.target.value)}
            required
            className="w-full bg-card border border-border rounded-xl px-3 py-2.5 text-sm font-medium text-foreground outline-none focus:border-primary shadow-xs"
          />
        </FormGroup>

        {/* 6. PAYMENT METHOD */}
        <FormGroup label={language === "gu" ? "ચુકવણી પદ્ધતિ (Payment Method)" : "Payment Method"}>
          <div className="grid grid-cols-3 gap-2">
            {["Cash", "UPI / PhonePe", "Bank Transfer"].map(m => (
              <button
                type="button"
                key={m}
                onClick={() => setMethod(m)}
                className={`p-2.5 rounded-xl text-xs font-bold border transition-all ${
                  method === m ? "bg-primary text-white border-primary shadow-xs" : "bg-card text-foreground border-border hover:bg-muted"
                }`}
              >
                {m}
              </button>
            ))}
          </div>
        </FormGroup>

        <div className="pt-2">
          <PrimaryBtn
            label={language === "gu" ? "ફી ચુકવણી નોંધો અને રસીદ આપો" : "Record Payment & Issue Receipt"}
            type="submit"
            icon={CheckCircle}
          />
        </div>
      </form>
    </div>
  );
}

function StudentFeesScreen({ onBack, records }: { onBack: () => void; records: FeeRecord[] }) {
  const { t, language } = useLanguage();
  const [statusFilter, setStatusFilter] = useState("All");
  const [classFilter, setClassFilter] = useState("All Classes");
  const [batchFilter, setBatchFilter] = useState("All Batches");
  const [searchQuery, setSearchQuery] = useState("");
  const [sentReminderId, setSentReminderId] = useState<number | null>(null);
  const [receipt, setReceipt] = useState<FeeRecord | null>(null);

  // Available classes list
  const classList = ["All Classes", ...classesData.filter(c => batchFilter === "All Batches" || c.shift === batchFilter).map(c => c.name)];
  useEffect(() => { if (!classList.includes(classFilter)) setClassFilter("All Classes"); }, [batchFilter]);

  // Available batches list (Morning, Afternoon, Evening)
  const batchList = [
    { id: "All Batches", label: language === "gu" ? "બધી બેચ" : "All Batches", icon: "🕒" },
    { id: "Morning", label: language === "gu" ? "સવાર (Morning)" : "Morning", icon: "☀️" },
    { id: "Afternoon", label: language === "gu" ? "બપોર (Afternoon)" : "Afternoon", icon: "🌤️" },
    { id: "Evening", label: language === "gu" ? "સાંજ (Evening)" : "Evening", icon: "🌙" },
  ];

  const getStudentBatch = (studentId: number, name: string) => {
    const s = students.find(st => st.id === studentId || st.name === name);
    return s ? s.shift : "Morning";
  };

  const filtered = records.filter(f => {
    const matchStatus = statusFilter === "All" || f.status === statusFilter;
    const matchClass = classFilter === "All Classes" || f.class === classFilter;
    const studentBatch = getStudentBatch(f.studentId, f.name);
    const matchBatch = batchFilter === "All Batches" || studentBatch === batchFilter;
    const matchSearch =
      !searchQuery.trim() ||
      f.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      f.roll.toLowerCase().includes(searchQuery.toLowerCase());
    return matchStatus && matchClass && matchBatch && matchSearch;
  });

  const handleReminder = (id: number) => {
    setSentReminderId(id);
    setTimeout(() => setSentReminderId(null), 1500);
  };

  const hasActiveFilters = statusFilter !== "All" || classFilter !== "All Classes" || batchFilter !== "All Batches" || searchQuery.trim() !== "";

  const resetFilters = () => {
    setStatusFilter("All");
    setClassFilter("All Classes");
    setBatchFilter("All Batches");
    setSearchQuery("");
  };

  return (
    <div className="absolute inset-0 flex flex-col bg-background">
      <AppBar title={language === "gu" ? "વિદ્યાર્થી ફી રેકોર્ડ્સ" : "Student Fee Records"} onBack={onBack} />

      {/* Filter Controls Header */}
      <div className="p-3 bg-background border-b border-border/80 space-y-2.5 flex-shrink-0 shadow-xs">
        {/* Search Bar */}
        <div className="bg-input-background rounded-xl px-3 py-2 flex items-center gap-2 border border-border/70 focus-within:border-primary transition-colors">
          <Search size={15} className="text-muted-foreground flex-shrink-0" />
          <input
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder={language === "gu" ? "વિદ્યાર્થી અથવા રોલ નંબર શોધો..." : "Search by student name or roll..."}
            className="flex-1 bg-transparent outline-none text-xs text-foreground placeholder:text-muted-foreground"
          />
          {searchQuery && (
            <button onClick={() => setSearchQuery("")} className="text-muted-foreground hover:text-foreground">
              <X size={14} />
            </button>
          )}
        </div>

        {/* Status Filter Chips */}
        <div className="flex gap-1.5 overflow-x-auto pb-0.5 scrollbar-none items-center">
          <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider pr-1 flex-shrink-0">
            {language === "gu" ? "સ્થિતિ:" : "Status:"}
          </span>
          {["All", "Paid", "Pending", "Overdue"].map(f => (
            <Chip key={f} label={f} active={statusFilter === f} onClick={() => setStatusFilter(f)} />
          ))}
        </div>

        {/* Filter by Batch (Morning, Afternoon, Evening) */}
        <div className="flex gap-1.5 overflow-x-auto pb-0.5 scrollbar-none items-center">
          <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider pr-1 flex-shrink-0">
            {language === "gu" ? "બેચ:" : "Batch:"}
          </span>
          {batchList.map(b => (
            <button
              key={b.id}
              onClick={() => setBatchFilter(b.id)}
              className={`flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold whitespace-nowrap transition-all border ${
                batchFilter === b.id
                  ? "bg-primary text-white border-primary shadow-xs"
                  : "bg-card text-foreground border-border hover:bg-muted"
              }`}
            >
              <span>{b.icon}</span>
              <span>{b.label}</span>
            </button>
          ))}
        </div>

        {/* Filter by Class */}
        <div className="flex gap-1.5 overflow-x-auto pb-0.5 scrollbar-none items-center">
          <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider pr-1 flex-shrink-0">
            {language === "gu" ? "વર્ગ:" : "Class:"}
          </span>
          {classList.map(c => (
            <button
              key={c}
              onClick={() => setClassFilter(c)}
              className={`px-2.5 py-1 rounded-full text-xs font-semibold whitespace-nowrap transition-all border ${
                classFilter === c
                  ? "bg-secondary text-primary border-primary/30 font-bold"
                  : "bg-card text-muted-foreground border-border hover:text-foreground hover:bg-muted"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        {/* Active Filter Counter & Reset */}
        <div className="flex items-center justify-between text-[11px] pt-1 border-t border-border/50 text-muted-foreground">
          <span>
            {language === "gu"
              ? `${filtered.length} રેકોર્ડ્સ મળ્યા (કુલ ${records.length})`
              : `Showing ${filtered.length} of ${records.length} fee records`}
          </span>
          {hasActiveFilters && (
            <button
              onClick={resetFilters}
              className="text-primary font-bold hover:underline flex items-center gap-1"
            >
              <RotateCcw size={11} /> {language === "gu" ? "રીસેટ કરો" : "Reset Filters"}
            </button>
          )}
        </div>
      </div>

      {/* Fee Records List */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3 pb-24">
        {filtered.length === 0 ? (
          <EmptyState
            icon={Users}
            title={language === "gu" ? "કોઈ ફી રેકોર્ડ મળ્યા નથી" : "No fee records found"}
            desc={
              language === "gu"
                ? "પસંદ કરેલ વર્ગ, બેચ અથવા સ્થિતિ માટે કોઈ રેકોર્ડ મેળ ખાતો નથી."
                : "No student records match the selected class, batch, or payment status filter."
            }
            action={language === "gu" ? "બધા ફિલ્ટર્સ રીસેટ કરો" : "Reset All Filters"}
            onAction={resetFilters}
          />
        ) : (
          filtered.map(f => {
            const batch = getStudentBatch(f.studentId, f.name);
            const batchIcon = batch === "Morning" ? "☀️" : batch === "Afternoon" ? "🌤️" : "🌙";
            return (
              <div key={f.id} className="bg-card rounded-2xl p-4 border border-border shadow-sm space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h4 className="font-bold text-foreground text-sm">{f.name}</h4>
                    <div className="flex items-center gap-2 mt-0.5 flex-wrap">
                      <p className="text-xs text-muted-foreground">{f.roll} • {f.class}</p>
                      <span className="text-[10px] font-bold px-2 py-0.2 rounded-full bg-secondary text-primary border border-border flex items-center gap-1">
                        <span>{batchIcon}</span> {batch}
                      </span>
                    </div>
                  </div>
                  <span
                    className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${
                      f.status === "Paid"
                        ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300"
                        : f.status === "Pending"
                        ? "bg-amber-100 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300"
                        : "bg-rose-100 text-rose-700 dark:bg-rose-950/40 dark:text-rose-300"
                    }`}
                  >
                    {f.status}
                  </span>
                </div>

                <div className="flex items-center justify-between text-xs py-2 border-t border-b border-border/40">
                  <span className="text-muted-foreground">{f.month} Fee:</span>
                  <strong className="text-foreground text-sm font-black">₹{f.amount}</strong>
                </div>

                <div className="flex items-center justify-between pt-0.5">
                  {f.status === "Paid" ? (
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-mono text-muted-foreground">Receipt: {f.receiptNo}</span>
                      <span className="text-[10px] text-emerald-600 font-semibold">• {f.paidDate}</span>
                    </div>
                  ) : (
                    <button
                      onClick={() => handleReminder(f.id)}
                      className="bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200 text-xs font-semibold px-3 py-1.5 rounded-xl active:scale-95 transition-transform flex items-center gap-1.5"
                    >
                      <Send size={13} /> {sentReminderId === f.id ? "WhatsApp Sent!" : "Send Reminder"}
                    </button>
                  )}

                  {f.status === "Paid" && (
                    <button onClick={() => setReceipt(f)} className="text-xs text-primary font-semibold flex items-center gap-1 hover:underline">
                      <Printer size={13} /> View Receipt
                    </button>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>
      {receipt && (
        <Sheet title="Fee Receipt" onClose={() => setReceipt(null)}>
          {[["Receipt No.", receipt.receiptNo], ["Student", receipt.name], ["Roll No.", receipt.roll], ["Class", receipt.class], ["Month", receipt.month], ["Paid On", receipt.paidDate], ["Amount", `₹${receipt.amount.toLocaleString("en-IN")}`]].map(([k, v]) => (
            <div key={k} className="flex justify-between border-b border-border/50 pb-2 text-xs"><span className="text-muted-foreground">{k}</span><span className="font-semibold text-foreground">{v}</span></div>
          ))}
          <div className="flex gap-2">
            <OutlineBtn label="Print" icon={Printer} onClick={() => window.print()} />
            <PrimaryBtn label="Download" icon={Download} fullWidth onClick={() => downloadFile(`${receipt.receiptNo}.txt`, `Markaz Maktab – Fee Receipt\nReceipt: ${receipt.receiptNo}\nStudent: ${receipt.name} (${receipt.roll})\nClass: ${receipt.class}\nMonth: ${receipt.month}\nPaid on: ${receipt.paidDate}\nAmount: Rs. ${receipt.amount}\n`, "text/plain")} />
          </div>
        </Sheet>
      )}
    </div>
  );
}

// ─── Main App ─────────────────────────────────────────────────────────────────
export default function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
}

function AppContent() {
  const { language, setLanguage, t } = useLanguage();
  const [screen, setScreen] = useState<Screen>("splash");
  const [role, setRole] = useState<Role>(null);
  // Shared records are saved on this device so the demo survives a page reload
  const [hifzData, setHifzData] = usePersistentState<StudentHifzKaifiyat[]>("hifz", initialHifzKaifiyatData);
  // Shared by admin, teacher and parent fee screens so a payment made anywhere shows up everywhere
  const [feeRecords, setFeeRecords] = usePersistentState<FeeRecord[]>("fees", feeRecordsData);
  const liveFees = feeRecords.map(withDueStatus);
  const [studentLeaves, setStudentLeaves] = usePersistentState<StudentLeave[]>("leaves", initialStudentLeaves);
  const [homework, setHomework] = usePersistentState<HomeworkItem[]>("homework", homeworkList);
  const [feePrefill, setFeePrefill] = useState<string | undefined>(undefined);
  // Day-by-day attendance, written by teachers and read everywhere else
  const [attendance, setAttendance] = usePersistentState<AttendanceRecords>("attendance", buildAttendanceSeed);
  const saveDay = (date: string, marks: Record<number, AttendanceMark>) => setAttendance(prev => ({ ...prev, [date]: { ...(prev[date] ?? {}), ...marks } }));
  // Keep each student's attendance % (shown on lists and reports) in step with the record
  students.forEach(st => { st.attendance = attendanceRate(attendance, st.id); });
  const [selectedStudentId, setSelectedStudentId] = useState(1);
  const [selectedTeacherId, setSelectedTeacherId] = useState(1);
  const [studentListClass, setStudentListClass] = useState("All");
  const [attendanceFilter, setAttendanceFilter] = useState<{ tab: AttendanceStatus; shift?: string; cls?: string; date?: string }>({ tab: "Absent" });  const recordFeePayment = (studentName: string, month: string, amount: number, _method: string) => {
    const receiptNo = `REC-${9945 + feeRecords.filter(f => f.status === "Paid").length}`;
    const today = "05 Aug 2026";
    setFeeRecords(prev => {
      if (prev.some(f => f.name === studentName && f.month === month)) {
        return prev.map(f => f.name === studentName && f.month === month ? { ...f, amount, status: "Paid", paidDate: today, receiptNo } : f);
      }
      // A month with no record yet (e.g. advance or Hijri month) gets its own paid record
      const st = students.find(x => x.name === studentName);
      if (!st) return prev;
      return [...prev, { id: Math.max(...prev.map(f => f.id)) + 1, studentId: st.id, name: st.name, roll: st.roll, class: st.class, amount, month, status: "Paid", paidDate: today, receiptNo, phone: st.phone }];
    });
    return receiptNo;
  };
  const openStudent = (id: number) => { setSelectedStudentId(id); go("student_profile"); };
  const openTeacher = (id: number) => { setSelectedTeacherId(id); go("teacher_profile"); };
  const viewClassStudents = (className: string) => { setStudentListClass(className); go("student_list"); };
  const [darkMode, setDarkMode] = useState(false);
  const [drawer, setDrawer] = useState(false);
  const [history, setHistory] = useState<Screen[]>([]);
  const [studentProfiles, setStudentProfiles] = useState<StudentQuranProfile[]>(initialStudentQuranProfiles);
  const [dailyLogs, setDailyLogs] = useState<QuranDailyLog[]>(initialQuranDailyLogs);

  const handleSaveProgress = (updatedProfile: StudentQuranProfile, newLog: Omit<QuranDailyLog, "id">) => {
    setStudentProfiles(prev => prev.map(p => p.studentId === updatedProfile.studentId ? updatedProfile : p));
    setDailyLogs(prev => [{ id: Date.now(), ...newLog }, ...prev]);
  };

  useEffect(() => { document.documentElement.classList.toggle("dark", darkMode); }, [darkMode]);

  // Dev helper: expose screen setter and language setter for Puppeteer screenshot script
  useEffect(() => {
    (window as any).__markazSetScreen = (s: Screen, r?: Role) => {
      if (r !== undefined) setRole(r);
      setHistory([]);
      setDrawer(false);
      setScreen(s);
    };
    (window as any).__markazSetLanguage = (l: Language) => {
      setLanguage(l);
    };
    return () => {
      delete (window as any).__markazSetScreen;
      delete (window as any).__markazSetLanguage;
    };
  }, [setLanguage]);

  const go = (s: Screen) => { setHistory(h => [...h, screen]); setScreen(s); };
  const back = () => {
    if (history.length > 0) { const p = history[history.length - 1]; setHistory(h => h.slice(0, -1)); setScreen(p); }
    else setScreen(role === "teacher" ? "teacher_dashboard" : role === "parent" ? "parent_dashboard" : "admin_dashboard");
  };
  const dash = (): Screen => role === "teacher" ? "teacher_dashboard" : role === "parent" ? "parent_dashboard" : "admin_dashboard";
  const screenFrom = history[history.length - 1];
  // Tab-bar screens per role (dashboards draw their own bar)
  const tabScreens: Record<string, Screen[]> = {
    admin: ["student_list", "announcements"],
    teacher: ["teacher_attendance", "teacher_homework", "exam_dashboard", "announcements"],
    parent: ["parent_attendance", "homework", "marksheet", "announcements"],
  };
  const roleKey = role === "principal" ? "admin" : role;
  const tabBar = roleKey && tabScreens[roleKey]?.includes(screen) && !(roleKey === "admin" && studentListClass !== "All") ? roleKey : null;
  const tabGo = (s: Screen) => { setHistory(s === dash() ? [] : [dash()]); setStudentListClass("All"); setScreen(s); };
  const logout = () => { setRole(null); setHistory([]); setScreen("welcome"); };
  useEffect(() => { if (screen !== "student_list" && screen !== "student_profile" && screen !== "edit_student") setStudentListClass("All"); }, [screen]);

  const previewScreens: [string, Screen | null][] = [
    ["— ANNUAL RESULT & MARKS —", null],
    ["Marksheet (વાર્ષિક રીઝલ્ટ)", "marksheet"],
    ["Marks Entry (ગુણ એન્ટ્રી)", "marks_entry"],
    ["— AUTH —", null],
    ["Splash", "splash"], ["Onboarding", "onboarding"], ["Welcome / Roles", "welcome"],
    ["Login", "login"], ["Forgot Password", "forgot_password"], ["OTP Verify", "otp_verify"], ["Reset Success", "reset_success"],
    ["— ADMIN —", null],
    ["Dashboard", "admin_dashboard"], ["Student List", "student_list"], ["Add Student", "add_student"],
    ["Student Profile", "student_profile"], ["Teacher List", "teacher_list"],
    ["Class Management", "class_management"], ["Attendance Dash.", "attendance_dashboard"],
    ["QR Generator", "qr_generator"], ["QR Scan", "qr_scan"], ["QR Success", "qr_success"], ["QR Error", "qr_error"],
    ["Exam Dashboard", "exam_dashboard"], ["Academic Calendar", "academic_calendar"], ["Marks Entry", "marks_entry"], ["Marksheet", "marksheet"],
    ["Announcements", "announcements"], ["Compose Notice", "compose_announcement"],
    ["Reports", "reports"], ["Analytics", "analytics"], ["School Settings", "school_settings"],
    ["— HIFZ & QURAN —", null],
    ["Hifz 3-Term Kaifiyat", "hifz_kaifiyat"],
    ["Today's Quran (Teacher)", "today_quran_teacher"],
    ["Admin Quran Progress", "admin_quran_progress"],
    ["My Quran Progress", "quran_progress"],
    ["Mark Sabak Entry", "quran_sabak_entry"],
    ["— FEE MANAGEMENT —", null],
    ["Fee Dashboard", "fee_dashboard"], ["Collect Fee", "collect_fee"], ["Student Fees", "student_fees"],
    ["— LIBRARY —", null],
    ["Library Dash.", "library_dashboard"], ["Book Catalog", "library_books"], ["Issue Book", "issue_book"],
    ["Return Book", "return_book"], ["Borrowers List", "borrowers_list"], ["Add Book", "add_book"],
    ["— TEACHER —", null],
    ["Teacher Dashboard", "teacher_dashboard"], ["Hifz 3-Term Kaifiyat", "hifz_kaifiyat"], ["Academic Calendar", "academic_calendar"], ["Mark Attendance", "teacher_attendance"],
    ["Homework", "teacher_homework"], ["Leave Request", "leave_request"],
    ["— PARENT —", null],
    ["Parent Dashboard", "parent_dashboard"], ["Hifz 3-Term Kaifiyat", "hifz_kaifiyat"], ["Academic Calendar", "academic_calendar"], ["My Attendance", "parent_attendance"],
    ["Progress Analytics", "progress_analytics"], ["Timetable", "timetable"],
    ["— UTILITY —", null],
    ["Notifications", "notifications"], ["Settings", "settings"],
    ["Skeleton Loading", "loading_skeleton"], ["Error State", "error_state"],
  ];

  return (
    <AttendanceContext.Provider value={{ records: attendance, saveDay }}>
    <div className="size-full flex items-start justify-center gap-6 bg-[#F0EDE8] dark:bg-gray-900 p-6 overflow-auto" style={{ fontFamily: language === "gu" ? "'Noto Sans Gujarati', 'Poppins', sans-serif" : "'Poppins', sans-serif" }}>
      <GujaratiDomObserver />
      {/* Phone */}
      <div id="phone-screen-container" key={language} className="relative w-[390px] h-[844px] bg-background rounded-[48px] shadow-2xl overflow-hidden border-[6px] border-gray-800 dark:border-gray-700 flex-shrink-0 my-auto">
        <StatusBar light={["splash", "welcome"].includes(screen) || screen.includes("qr_scan")} />
        <div className="absolute inset-0 pt-10">
          <AnimatePresence mode="wait">
            <motion.div key={screen} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.12 }} className={`absolute inset-x-0 top-0 ${tabBar ? "bottom-[72px]" : "bottom-0"}`}>
              {screen === "splash" && <SplashScreen onDone={() => setScreen("onboarding")} />}
              {screen === "onboarding" && <OnboardingScreen onDone={() => setScreen("welcome")} />}
              {screen === "welcome" && <WelcomeScreen onLogin={() => setScreen("login")} onRole={setRole} />}
              {screen === "login" && <LoginScreen role={role} onSuccess={() => { setHistory([]); setScreen(dash()); }} onBack={() => setScreen("welcome")} onForgot={() => go("forgot_password")} />}
              {screen === "forgot_password" && <ForgotPasswordScreen onBack={back} onNext={() => go("otp_verify")} />}
              {screen === "otp_verify" && <OTPScreen onBack={back} onSuccess={() => go("reset_success")} />}
              {screen === "reset_success" && <ResetSuccessScreen onDone={() => setScreen("welcome")} />}
              {screen === "admin_dashboard" && <AdminDashboard onNav={go} onDrawer={() => setDrawer(true)} onOpenStudent={openStudent} />}
              {screen === "student_list" && <StudentListScreen onNav={go} onBack={back} onOpenStudent={openStudent} initialClass={studentListClass} />}
              {screen === "add_student" && <AddStudentScreen onBack={back} />}
              {screen === "edit_student" && <AddStudentScreen onBack={back} student={students.find(s => s.id === selectedStudentId)} />}
              {screen === "student_profile" && <StudentProfileScreen onBack={back} onNav={go} studentId={selectedStudentId} feeRecords={liveFees} />}
              {screen === "teacher_list" && <TeacherListScreen onNav={go} onBack={back} onOpenTeacher={openTeacher} />}
              {screen === "add_teacher" && <AddTeacherScreen onBack={back} />}
              {screen === "teacher_profile" && <TeacherProfileScreen teacherId={selectedTeacherId} onBack={back} onAttendance={() => go("teacher_attendance_record")} />}
              {screen === "class_management" && <ClassManagementScreen onBack={back} onViewStudents={viewClassStudents} studentProfiles={studentProfiles} />}
              {screen === "batch_management" && <BatchManagementScreen onBack={back} />}
              {screen === "attendance_dashboard" && <AttendanceDashboard onNav={go} onBack={back} onDrawer={() => setDrawer(true)} onOpenList={f => { setAttendanceFilter(f); go("attendance_list_filtered"); }} />}
              {screen === "class_attendance_report" && <ClassAttendanceReportScreen onBack={back} onOpenStudent={openStudent} />}
              {screen === "student_attendance" && <TeacherAttendanceScreen onBack={back} classes={classesData.map(c => c.name)} />}
              {screen === "teacher_attendance_admin" && <TeacherAttendanceOverviewScreen onBack={back} onOpen={id => { setSelectedTeacherId(id); go("teacher_attendance_record"); }} />}
              {screen === "teacher_attendance_record" && <TeacherAttendanceRecordScreen onBack={back} teacherId={selectedTeacherId} />}
              {screen === "attendance_list_present" && <TodayAttendanceListScreen initialTab="Present" onBack={back} />}
              {screen === "attendance_list_absent" && <TodayAttendanceListScreen initialTab="Absent" onBack={back} />}
              {screen === "attendance_list_filtered" && <TodayAttendanceListScreen initialTab={attendanceFilter.tab} initialShift={attendanceFilter.shift} initialClass={attendanceFilter.cls} initialDate={attendanceFilter.date} onBack={back} />}
              {screen === "qr_generator" && <QRGeneratorScreen onBack={back} onScanSuccess={() => go("qr_success")} />}
              {screen === "qr_scan" && <QRScanScreen onBack={back} onSuccess={() => go("qr_success")} onError={() => go("qr_error")} />}
              {screen === "qr_success" && <QRSuccessScreen onBack={() => setScreen(dash())} />}
              {screen === "qr_error" && <QRErrorScreen onBack={back} onRetry={() => go("qr_scan")} />}
              {screen === "exam_dashboard" && <ExamDashboard onNav={go} onBack={back} />}
              {screen === "create_exam" && <CreateExamScreen onBack={back} />}
              {screen === "subject_management" && <SubjectManagementScreen onBack={back} />}
              {screen === "marks_entry" && <MarksEntryScreen onBack={back} onNav={go} />}
              {screen === "marksheet" && <MarksheetScreen onBack={back} onNav={go} canEdit={role !== "parent"} />}
              {screen === "announcements" && <AnnouncementsScreen onNav={go} onBack={back} role={role} />}
              {screen === "compose_announcement" && <ComposeAnnouncementScreen onBack={back} />}
              {screen === "reports" && <ReportsScreen onNav={go} onBack={back} />}
              {screen === "analytics" && <AnalyticsDashboard onBack={back} />}
              {screen === "school_settings" && <SchoolSettingsScreen onBack={back} />}
              {screen === "library_dashboard" && <LibraryDashboardScreen onNav={go} onBack={back} />}
              {screen === "library_books" && <LibraryBooksScreen onNav={go} onBack={back} />}
              {screen === "issue_book" && <IssueBookScreen onBack={back} />}
              {screen === "return_book" && <ReturnBookScreen onBack={back} />}
              {screen === "borrowers_list" && <BorrowersListScreen onBack={back} />}
              {screen === "add_book" && <AddBookScreen onBack={back} />}
              {screen === "today_quran_teacher" && <TodayQuranTeacherScreen onBack={back} studentProfiles={studentProfiles} onSaveProgress={handleSaveProgress} />}
              {screen === "admin_quran_progress" && <AdminQuranProgressScreen onBack={back} studentProfiles={studentProfiles} dailyLogs={dailyLogs} />}
              {screen === "quran_sabak_entry" && <QuranSabakEntryScreen onBack={back} />}
              {screen === "quran_progress" && <QuranProgressScreen onBack={back} />}
              {screen === "hifz_kaifiyat" && <HifzKaifiyatScreen onBack={back} onNav={go} role={role} data={hifzData} setData={setHifzData} />}
              {screen === "fee_dashboard" && <FeeDashboardScreen onNav={go} onBack={back} records={liveFees} />}
              {screen === "collect_fee" && <CollectFeeScreen onBack={back} onRecord={recordFeePayment} initialStudent={screenFrom === "student_profile" ? students.find(s => s.id === selectedStudentId)?.name : undefined} />}
              {screen === "student_fees" && <StudentFeesScreen onBack={back} records={liveFees} />}
              {screen === "parent_fees" && <ParentFeeScreen records={liveFees} onPay={recordFeePayment} onBack={back} />}
              {screen === "teacher_absent_list" && <TeacherAbsentListScreen onBack={back} />}
              {screen === "teacher_leave_requests" && <TeacherLeaveRequestsScreen leaves={studentLeaves} onBack={back} onDecide={(id, status) => setStudentLeaves(prev => prev.map(l => l.id === id ? { ...l, status, reviewedBy: "Qari Saeed Ahmed" } : l))} />}
              {screen === "student_leave" && <StudentLeaveScreen leaves={studentLeaves} onApply={l => setStudentLeaves(prev => [l, ...prev])} onBack={back} />}
              {screen === "teacher_fees" && <TeacherFeeScreen records={liveFees} onBack={back} onCollect={name => { setFeePrefill(name); go("teacher_collect_fee"); }} />}
              {screen === "teacher_collect_fee" && <CollectFeeScreen onBack={back} allowedClasses={teacherClasses} initialStudent={feePrefill} onRecord={recordFeePayment} />}
              {screen === "academic_calendar" && <AcademicCalendarScreen onBack={back} onNav={go} />}
              {screen === "teacher_dashboard" && <TeacherDashboard onNav={go} onViewStudents={viewClassStudents} pendingLeaves={studentLeaves.filter(l => l.status === "Pending" && teacherClasses.includes(students.find(s => s.id === l.studentId)?.class ?? "")).length} />}
              {screen === "teacher_attendance" && <TeacherAttendanceScreen onBack={back} />}
              {screen === "teacher_homework" && <TeacherHomeworkScreen homework={homework} setHomework={setHomework} onBack={back} />}
              {screen === "homework_detail" && <TeacherHomeworkScreen homework={homework} setHomework={setHomework} onBack={back} />}
              {screen === "leave_request" && <LeaveRequestScreen onBack={back} />}
              {screen === "teacher_profile_screen" && <SettingsScreen role={role} onBack={back} onLogout={logout} darkMode={darkMode} setDarkMode={setDarkMode} />}
              {screen === "parent_dashboard" && <ParentDashboard onNav={go} records={liveFees} />}
              {screen === "parent_attendance" && <ParentAttendanceScreen onBack={back} />}
              {screen === "homework" && <ParentHomeworkScreen homework={homework} onBack={back} />}
              {screen === "homework_detail_parent" && <ParentHomeworkScreen homework={homework} onBack={back} />}
              {screen === "timetable" && <TimetableScreen onBack={back} />}
              {screen === "progress_analytics" && <ProgressAnalyticsScreen onBack={back} />}
              {screen === "student_profile_parent" && <StudentProfileScreen onBack={back} onNav={go} studentId={1} readOnly feeRecords={liveFees} />}
              {screen === "settings" && <SettingsScreen role={role} onBack={back} onLogout={logout} darkMode={darkMode} setDarkMode={setDarkMode} />}
              {screen === "profile" && <SettingsScreen role={role} onBack={back} onLogout={logout} darkMode={darkMode} setDarkMode={setDarkMode} />}
              {screen === "notifications" && <NotificationsScreen onBack={back} />}
              {screen === "loading_skeleton" && <SkeletonListScreen onBack={back} title="Loading..." />}
              {screen === "error_state" && <ErrorStateScreen onBack={back} onRetry={() => setScreen(dash())} />}
            </motion.div>
          </AnimatePresence>
          {/* Bottom tabs stay visible on every tab screen, not just the dashboards */}
          {tabBar === "admin" && <AdminBottomNav active={screen} onNav={tabGo} onMore={() => setDrawer(true)} />}
          {tabBar === "teacher" && <TeacherBottomNav active={screen} onNav={tabGo} />}
          {tabBar === "parent" && <ParentBottomNav active={screen} onNav={tabGo} />}
        </div>
        {(role === "admin" || role === "principal") && <NavDrawer open={drawer} onClose={() => setDrawer(false)} onNav={s => { setDrawer(false); go(s); }} role={role} />}
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-32 h-1 bg-foreground/20 rounded-full z-50 pointer-events-none" />
      </div>

      {/* Screen Navigator Panel */}
      <div id="screen-navigator-panel" className="hidden xl:flex flex-col gap-1 max-h-[calc(100vh-48px)] overflow-y-auto my-auto bg-white/60 dark:bg-gray-800/60 backdrop-blur-sm rounded-3xl p-4 shadow-xl border border-white/50 dark:border-gray-700/50 w-52 flex-shrink-0">
        <div className="flex items-center justify-between mb-2 px-1">
          <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest">{t("allScreens")}</p>
          <LanguageToggle compact variant="pill" />
        </div>
        {previewScreens.map(([label, s]) =>
          s ? (
            <button key={s} onClick={() => {
              setHistory([]);
              if (["login", "forgot_password", "otp_verify", "library_dashboard", "library_books", "issue_book", "return_book", "borrowers_list", "add_book", "fee_dashboard", "collect_fee", "student_fees", "admin_quran_progress", "academic_calendar"].includes(s) && !role) setRole("admin");
              if (["teacher_dashboard", "teacher_attendance", "teacher_homework", "leave_request", "quran_sabak_entry", "today_quran_teacher", "teacher_fees", "teacher_collect_fee", "teacher_absent_list", "teacher_leave_requests"].includes(s)) setRole("teacher");
              if (["parent_dashboard", "parent_attendance", "progress_analytics", "student_profile_parent", "homework_detail_parent", "quran_progress", "student_leave"].includes(s)) setRole("parent");
              if (s === "hifz_kaifiyat" && !role) setRole("teacher");
              setScreen(s);
            }} className={`text-left px-3 py-2 rounded-xl text-xs font-medium transition-all w-full ${screen === s ? "bg-[#0D6B4E] text-white shadow-sm" : "text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"}`}>
              {t(label)}
            </button>
          ) : (
            <p key={label} className="text-[9px] text-gray-400 font-black uppercase tracking-widest mt-3 mb-1 px-1">{t(label)?.replace(/—/g, "").trim()}</p>
          )
        )}
      </div>
    </div>
    </AttendanceContext.Provider>
  );
}

