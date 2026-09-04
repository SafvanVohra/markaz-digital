import { useState, useEffect, useRef } from "react";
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
  Play, RotateCcw, Sliders, Globe, Table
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
  | "question_progress" | "academic_calendar"
  | "hifz_kaifiyat";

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
  }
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
  { id: 1, studentId: 1, name: "Ahmed Bilal", roll: "MD-001", class: "Quran Para 4–10", amount: 1200, month: "August 2026", status: "Paid", paidDate: "02 Aug 2026", receiptNo: "REC-9921", phone: "+91 98765 43210" },
  { id: 2, studentId: 2, name: "Fatimah Siddiqui", roll: "MD-002", class: "Amma", amount: 1000, month: "August 2026", status: "Paid", paidDate: "01 Aug 2026", receiptNo: "REC-9915", phone: "+91 98765 43211" },
  { id: 3, studentId: 3, name: "Umar Farooq", roll: "MD-003", class: "High Class 1", amount: 1500, month: "August 2026", status: "Pending", paidDate: "-", receiptNo: "-", phone: "+91 98765 43212" },
  { id: 4, studentId: 4, name: "Zainab Khalid", roll: "MD-004", class: "Quran Para 1–3", amount: 900, month: "August 2026", status: "Overdue", paidDate: "-", receiptNo: "-", phone: "+91 98765 43213" },
  { id: 5, studentId: 5, name: "Hassan Raza", roll: "MD-005", class: "Qaida 1", amount: 800, month: "August 2026", status: "Paid", paidDate: "03 Aug 2026", receiptNo: "REC-9940", phone: "+91 98765 43214" },
  { id: 6, studentId: 6, name: "Maryam Anwar", roll: "MD-006", class: "Quran Para 11–20", amount: 1100, month: "August 2026", status: "Pending", paidDate: "-", receiptNo: "-", phone: "+91 98765 43215" },
  { id: 7, studentId: 7, name: "Ibrahim Yusuf", roll: "MD-007", class: "Takhti", amount: 700, month: "August 2026", status: "Overdue", paidDate: "-", receiptNo: "-", phone: "+91 98765 43216" },
];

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
  { id: 6, name: "Maryam Anwar", class: "Quran Para 11–20", roll: "MD-006", attendance: 85, photo: "MA", guardian: "Anwar Hussain", phone: "+91 98765 43215", shift: "Afternoon", fee: "₹1,100", status: "active" },
  { id: 7, name: "Ibrahim Yusuf", class: "Takhti", roll: "MD-007", attendance: 72, photo: "IY", guardian: "Yusuf Ali", phone: "+91 98765 43216", shift: "Morning", fee: "₹700", status: "warning" },
  { id: 8, name: "Khadijah Omar", class: "Qaida 2", roll: "MD-008", attendance: 95, photo: "KO", guardian: "Omar Farhan", phone: "+91 98765 43217", shift: "Morning", fee: "₹850", status: "active" },
];

const teachers = [
  { id: 1, name: "Qari Saeed Ahmed", subject: "Quran Recitation", class: "Para 1-10", attendance: 96, phone: "+91 98100 12345", experience: "8 years", shift: "Morning & Afternoon", salary: "₹25,000", initials: "QS" },
  { id: 2, name: "Hafiz Tariq Mehmood", subject: "Hifz & Memorization", class: "High Class 1 & 2", attendance: 98, phone: "+91 98100 12346", experience: "12 years", shift: "Evening", salary: "₹35,000", initials: "HT" },
  { id: 3, name: "Maulana Zubair Hussain", subject: "Islamic Studies", class: "Amma", attendance: 92, phone: "+91 98100 12347", experience: "6 years", shift: "Morning", salary: "₹20,000", initials: "MZ" },
  { id: 4, name: "Ustad Bilal Khan", subject: "Qaida & Basics", class: "Qaida 1 & 2, Takhti", attendance: 88, phone: "+91 98100 12348", experience: "4 years", shift: "Afternoon", salary: "₹18,000", initials: "UB" },
  { id: 5, name: "Qari Noman Farooqi", subject: "Tajweed", class: "Para 11–30", attendance: 94, phone: "+91 98100 12349", experience: "9 years", shift: "Morning & Evening", salary: "₹28,000", initials: "QN" },
];

const attendanceData = [
  { day: "Mon", present: 312, absent: 38 },
  { day: "Tue", present: 325, absent: 25 },
  { day: "Wed", present: 298, absent: 52 },
  { day: "Thu", present: 340, absent: 10 },
  { day: "Fri", present: 315, absent: 35 },
  { day: "Sat", present: 330, absent: 20 },
];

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
  { id: 1, name: "Takhti", teacher: "Ustad Bilal Khan", students: 28, shift: "Morning", room: "Room 1" },
  { id: 2, name: "Qaida 1", teacher: "Ustad Bilal Khan", students: 38, shift: "Morning", room: "Room 2" },
  { id: 3, name: "Qaida 2", teacher: "Ustad Bilal Khan", students: 35, shift: "Afternoon", room: "Room 2" },
  { id: 4, name: "Amma", teacher: "Maulana Zubair", students: 52, shift: "Morning", room: "Hall A" },
  { id: 5, name: "Quran Para 1–3", teacher: "Qari Saeed Ahmed", students: 42, shift: "Morning", room: "Hall B" },
  { id: 6, name: "Quran Para 4–10", teacher: "Qari Saeed Ahmed", students: 45, shift: "Afternoon", room: "Hall B" },
  { id: 7, name: "Quran Para 11–20", teacher: "Qari Noman", students: 38, shift: "Evening", room: "Hall A" },
  { id: 8, name: "Quran Para 21–30", teacher: "Qari Noman", students: 30, shift: "Evening", room: "Room 3" },
  { id: 9, name: "High Class 1", teacher: "Hafiz Tariq", students: 24, shift: "Evening", room: "Library" },
  { id: 10, name: "High Class 2", teacher: "Hafiz Tariq", students: 16, shift: "Evening", room: "Library" },
];

const homeworkList = [
  { id: 1, title: "Surah Al-Baqarah – Verses 1–10", class: "Para 4–10", teacher: "Qari Saeed Ahmed", due: "Tomorrow", status: "pending", desc: "Read and memorize verses 1 to 10 with proper tajweed. Practice at least 3 times before submission.", submitted: 34, total: 42 },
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

// ─── Question-Wise Progress Dataset (Generated by Admin & Principal) ─────────
export interface QuestionProgressItem {
  id: number;
  code: string;
  title: string;
  category: string;
  classLevel: string;
  weightage: number;
  passRate: number;
  difficulty: "Easy" | "Medium" | "Hard";
  status: "done" | "in_progress" | "pending";
  completedDate?: string;
  verifiedBy: string;
}

const initialQuestionProgressData: QuestionProgressItem[] = [
  {
    id: 1,
    code: "Q-101",
    title: "Arabic Single & Compound Letters Recognition (Huroof-e-Mufradat & Murakkabat)",
    category: "Tajweed & Makharij",
    classLevel: "Takhti",
    weightage: 10,
    passRate: 96,
    difficulty: "Easy",
    status: "done",
    completedDate: "02 Aug 2026",
    verifiedBy: "Principal Maulana Zubair",
  },
  {
    id: 2,
    code: "Q-102",
    title: "Makharij of Throat Letters (Halqi: ء ه ع ح غ خ) with Vocal Practice",
    category: "Tajweed & Makharij",
    classLevel: "Takhti",
    weightage: 10,
    passRate: 91,
    difficulty: "Medium",
    status: "done",
    completedDate: "05 Aug 2026",
    verifiedBy: "Principal Maulana Zubair",
  },
  {
    id: 3,
    code: "Q-103",
    title: "Rules of Noon Sakin & Tanween – Izhar & Idgham with Practical Verses",
    category: "Tajweed & Makharij",
    classLevel: "Qaida 1",
    weightage: 15,
    passRate: 88,
    difficulty: "Medium",
    status: "done",
    completedDate: "08 Aug 2026",
    verifiedBy: "Mufti Salman (Administrator)",
  },
  {
    id: 4,
    code: "Q-104",
    title: "Rules of Iqlab & Ikhfa with Sound Nasalization (Ghunnah)",
    category: "Tajweed & Makharij",
    classLevel: "Qaida 2",
    weightage: 15,
    passRate: 85,
    difficulty: "Medium",
    status: "done",
    completedDate: "12 Aug 2026",
    verifiedBy: "Principal Maulana Zubair",
  },
  {
    id: 5,
    code: "Q-105",
    title: "Surah Al-Fatiha Memorization & Word-by-Word Tajweed Verification",
    category: "Hifz Recitation",
    classLevel: "Amma",
    weightage: 20,
    passRate: 98,
    difficulty: "Easy",
    status: "done",
    completedDate: "15 Aug 2026",
    verifiedBy: "Mufti Salman (Administrator)",
  },
  {
    id: 6,
    code: "Q-106",
    title: "Surah An-Nas to Al-Fil (Last 10 Surahs) Fluent Memorization",
    category: "Hifz Recitation",
    classLevel: "Amma",
    weightage: 20,
    passRate: 89,
    difficulty: "Medium",
    status: "done",
    completedDate: "18 Aug 2026",
    verifiedBy: "Principal Maulana Zubair",
  },
  {
    id: 7,
    code: "Q-107",
    title: "Essential Daily Sunnah Duas (Meals, Sleep, Awakening, Masjid Entry)",
    category: "Islamic Duas & Sunnah",
    classLevel: "Takhti",
    weightage: 10,
    passRate: 94,
    difficulty: "Easy",
    status: "done",
    completedDate: "20 Aug 2026",
    verifiedBy: "Mufti Salman (Administrator)",
  },
  {
    id: 8,
    code: "Q-108",
    title: "Step-by-Step Practical Demonstration of Wudu (Faraidh & Sunan)",
    category: "Fiqh & Deeniyat",
    classLevel: "Qaida 1",
    weightage: 15,
    passRate: 92,
    difficulty: "Medium",
    status: "done",
    completedDate: "22 Aug 2026",
    verifiedBy: "Principal Maulana Zubair",
  },
  {
    id: 9,
    code: "Q-109",
    title: "Demonstration of 5 Daily Prayers (Salah Movements & Rakat Count)",
    category: "Fiqh & Deeniyat",
    classLevel: "Qaida 2",
    weightage: 15,
    passRate: 86,
    difficulty: "Medium",
    status: "in_progress",
    completedDate: "In Progress",
    verifiedBy: "Supervised by Maulana Zubair",
  },
  {
    id: 10,
    code: "Q-110",
    title: "Rules of Waqf (Stopping Signs) & Madd in Para 4–10 Recitation",
    category: "Tajweed & Makharij",
    classLevel: "Quran Para 4–10",
    weightage: 15,
    passRate: 79,
    difficulty: "Hard",
    status: "in_progress",
    completedDate: "In Progress",
    verifiedBy: "Supervised by Qari Saeed",
  },
  {
    id: 11,
    code: "Q-111",
    title: "Basic Arabic Pronouns & Gender Vocabulary (Haza, Hazihi, Huwa, Hiya)",
    category: "Arabic Grammar",
    classLevel: "Qaida 2",
    weightage: 10,
    passRate: 82,
    difficulty: "Medium",
    status: "in_progress",
    completedDate: "In Progress",
    verifiedBy: "Assigned by Mufti Salman",
  },
  {
    id: 12,
    code: "Q-112",
    title: "Ayat-ul-Kursi Memorization with Meaning & Virtues Overview",
    category: "Hifz Recitation",
    classLevel: "Quran Para 4–10",
    weightage: 20,
    passRate: 72,
    difficulty: "Hard",
    status: "pending",
    completedDate: "Scheduled for Term 2",
    verifiedBy: "Approved by Principal",
  },
];

// ─── Academic Calendar Dataset ───────────────────────────────────────────────
export interface CalendarEvent {
  id: number;
  title: string;
  date: string;
  day: string;
  month: string;
  category: "Exams" | "Islamic Events" | "Holidays" | "Madrasa Events";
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
    description: "Discussion on student question-wise progress, attendance, and quarterly marks.",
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
  sabakAtkan: number;
  // Sabak Para (Recent Revision)
  sabkiPortion: string;
  sabkiRating: HifzRating;
  sabkiStars: number;
  sabkiMistakes: number;
  // Daur (Old Revision)
  daurPortion: string;
  daurRating: HifzRating;
  daurStars: number;
  daurMistakes: number;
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
        sabakAtkan: 2,
        sabkiPortion: "Para 5 (Wal Muhsanat) - 1st Half",
        sabkiRating: "Jayyid Jiddan",
        sabkiStars: 4,
        sabkiMistakes: 1,
        daurPortion: "Para 29 (Tabarak) - Full",
        daurRating: "Jayyid Jiddan",
        daurStars: 4,
        daurMistakes: 1,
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

function StatCard({ label, value, sub, icon: Icon, iconBg, trend }: { label: string; value: string; sub?: string; icon: React.ElementType; iconBg: string; trend?: string }) {
  const { t } = useLanguage();
  return (
    <div className="bg-card rounded-2xl p-4 shadow-sm border border-border">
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

function PrimaryBtn({ label, onClick, icon: Icon, loading, fullWidth = true }: { label: string; onClick?: () => void; icon?: React.ElementType; loading?: boolean; fullWidth?: boolean }) {
  const { t } = useLanguage();
  return (
    <button onClick={onClick} className={`${fullWidth ? "w-full" : ""} bg-primary text-white rounded-2xl py-4 font-semibold text-sm flex items-center justify-center gap-2 active:scale-[0.98] transition-transform shadow-lg shadow-primary/20`}>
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
function AdminBottomNav({ active, onNav }: { active: string; onNav: (s: NavTarget) => void }) {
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
    { label: language === "gu" ? "હાજરી" : "Attendance", items: [{ icon: CheckSquare, label: t("navAttendance"), s: "attendance_dashboard" as Screen }, { icon: QrCode, label: t("generateQR"), s: "qr_generator" as Screen }, { icon: Users, label: language === "gu" ? "વિદ્યાર્થી હાજરી" : "Student Attend.", s: "student_attendance" as Screen }] },
    { label: language === "gu" ? "અભ્યાસ" : "Academics", items: [{ icon: Star, label: language === "gu" ? "હિફ્ઝ ૩-સત્ર કૈફિયત" : "Hifz 3-Term Kaifiyat", s: "hifz_kaifiyat" as Screen }, { icon: BookOpen, label: t("navQuran"), s: "quran_sabak_entry" as Screen }, { icon: Award, label: t("navExams"), s: "exam_dashboard" as Screen }, { icon: CheckSquare, label: language === "gu" ? "પ્રશ્નવાર પ્રગતિ" : "Question Progress", s: "question_progress" as Screen }, { icon: Calendar, label: language === "gu" ? "શૈક્ષણિક કેલેન્ડર" : "Academic Calendar", s: "academic_calendar" as Screen }, { icon: FileText, label: language === "gu" ? "માર્કશીટ" : "Marksheets", s: "marksheet" as Screen }, { icon: BookOpen, label: language === "gu" ? "વિષયો" : "Subjects", s: "subject_management" as Screen }, { icon: BookMarked, label: t("navLibrary"), s: "library_dashboard" as Screen }] },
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
              <div className="flex-1"><p className="text-white font-bold text-sm">{t("appName")}</p><p className="text-white/40 text-[10px]">v2.0 · Supabase</p></div>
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
      title: language === "gu" ? "ઇસ્લામિક શિક્ષણ\nસંચાલન" : "Islamic Education\nManagement",
      desc: language === "gu"
        ? "આધુનિક મદરેસાઓ માટે પરંપરાગત ઇસ્લામિક મૂલ્યો સાથે રચાયેલ સંપૂર્ણ ડિજિટલ પ્રણાલી."
        : "A complete digital system designed for modern madrasas with traditional Islamic values at its core.",
      color: "from-primary/5 to-primary/0"
    },
    {
      icon: "📱",
      title: language === "gu" ? "શિક્ષકો માટે\nQR હાજરી" : "QR Attendance\nfor Teachers",
      desc: language === "gu"
        ? "તરત જ હાજરી નોંધવા માટે દીવાલ પર લાગેલ QR કોડ સ્કેન કરો. સ્થાન ચકાસાયેલ અને સમય નોંધાયેલ."
        : "Scan the wall-mounted QR code to mark attendance instantly. Location-verified and time-stamped.",
      color: "from-amber-50 to-amber-50/0"
    },
    {
      icon: "📊",
      title: language === "gu" ? "સંપૂર્ણ એનાલિટિક્સ\nઅને અહેવાલો" : "Complete Analytics\n& Reports",
      desc: language === "gu"
        ? "વિદ્યાર્થીઓની પ્રગતિ, હાજરીના પ્રવાહો, પરીક્ષા પરિણામો ટ્રેક કરો અને સુંદર ડિજિટલ માર્કશીટ બનાવો."
        : "Track student progress, attendance trends, exam results and generate beautiful digital marksheets.",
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
      {/* Top right language toggle on First Page */}
      <div className="absolute top-10 right-4 z-30">
        <LanguageToggle compact variant="glass" />
      </div>
      <div className="bg-primary flex-[1.1] flex flex-col items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse at 30% 40%, rgba(201,162,39,0.15) 0%, transparent 60%)" }} />
        <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.7 }} className="text-center px-8 z-10">
          <div className="w-20 h-20 bg-white/10 rounded-3xl flex items-center justify-center mx-auto mb-5 border border-white/20">
            <span className="text-4xl font-black text-accent" style={{ fontFamily: "Amiri, serif" }}>م</span>
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">{t("appName")}</h1>
          <p className="text-white/60 text-sm leading-relaxed max-w-[260px] mx-auto">
            {language === "gu" ? "આધુનિક શિક્ષણ માટે પ્રીમિયમ ઇસ્લામિક મદરેસા મેનેજમેન્ટ" : "Premium Islamic Madrasa Management for modern education"}
          </p>
        </motion.div>
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-background rounded-t-[2.5rem]" />
      </div>
      <div className="bg-background px-5 pt-3 pb-8 space-y-3">
        {/* Prominent Language Switcher Bar on First Page */}
        <div className="flex items-center justify-between px-1 mb-2">
          <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-widest">{t("chooseRole")}</p>
          <LanguageToggle compact variant="pill" />
        </div>
        <div className="grid grid-cols-2 gap-2.5">
          {[
            { role: "admin" as Role, label: t("adminRole"), icon: Shield, bg: "bg-primary", fg: "text-white" },
            { role: "principal" as Role, label: t("principalRole"), icon: Star, bg: "bg-accent", fg: "text-foreground" },
            { role: "teacher" as Role, label: t("teacherRole"), icon: GraduationCap, bg: "bg-secondary", fg: "text-primary" },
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
            <input value={phone} onChange={e => setPhone(e.target.value)} placeholder="+91 98765 00000" className="flex-1 bg-transparent outline-none text-sm text-foreground placeholder:text-muted-foreground" />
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
        <PrimaryBtn label={loading ? t("signingIn") : t("signIn")} onClick={() => { setLoading(true); setTimeout(() => { setLoading(false); onSuccess(); }, 1200); }} loading={loading} icon={ArrowRight} />
        <div className="flex items-center gap-3 py-1"><div className="flex-1 h-px bg-border" /><span className="text-xs text-muted-foreground">{language === "gu" ? "અથવા" : "or"}</span><div className="flex-1 h-px bg-border" /></div>
        <button className="w-full border border-border bg-card rounded-2xl py-3.5 text-sm font-semibold text-foreground flex items-center justify-center gap-2">
          <Scan size={17} className="text-primary" />{language === "gu" ? "લૉગિન કરવા માટે QR સ્કેન કરો" : "Scan QR to Login"}
        </button>
        <div className="bg-secondary rounded-2xl p-3 flex items-center gap-3 mt-2">
          <Shield size={15} className="text-primary flex-shrink-0" />
          <p className="text-xs text-primary font-medium">{language === "gu" ? "તમારો ડેટા Supabase Auth સાથે એન્ક્રિપ્ટેડ અને સુરક્ષિત છે" : "Your data is encrypted & secured with Supabase Auth"}</p>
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
            <input value={phone} onChange={e => setPhone(e.target.value)} placeholder="+91 98765 00000" className="flex-1 bg-transparent outline-none text-sm text-foreground placeholder:text-muted-foreground" />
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
          {timer > 0 ? <p className="text-sm text-muted-foreground">Resend in <span className="font-bold text-foreground">{timer}s</span></p> : <button className="text-sm text-primary font-semibold">Resend OTP</button>}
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

function AdminDashboard({ onNav, onDrawer }: { onNav: (s: Screen) => void; onDrawer: () => void }) {
  const { t, language } = useLanguage();
  const quickActions = [
    { label: language === "gu" ? "પ્રશ્નવાર પ્રગતિ" : "Question Prog.", icon: CheckCircle, s: "question_progress" as Screen, c: "bg-teal-50 text-teal-700" },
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
          <p className="text-white/40 text-xs mt-0.5">{language === "gu" ? "સોમવાર, 4 ઓગસ્ટ 2026 · સવારની શિફ્ટ સક્રિય" : "Monday, 4 August 2026 · Morning Shift Active"}</p>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {[["348", t("navStudents"), Users], ["10", language === "gu" ? "શિક્ષકો" : "Teachers", GraduationCap], ["89.7%", t("navAttendance"), CheckSquare]].map(([v, l, Icon]) => (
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
          <StatCard label="Present Today" value="312" sub="89.7% rate" icon={CheckCircle} iconBg="bg-emerald-600" trend="↑ 2% vs yesterday" />
          <StatCard label="Absent Today" value="36" sub="Needs follow-up" icon={XCircle} iconBg="bg-red-500" />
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
            <div key={s.id} onClick={() => onNav("student_profile")} className="bg-card rounded-2xl px-4 py-3 shadow-sm border border-border flex items-center gap-3 mb-2 active:scale-[0.98] transition-transform">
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
      <AdminBottomNav active="admin_dashboard" onNav={onNav} />
    </div>
  );
}

function StudentListScreen({ onNav, onBack }: { onNav: (s: Screen) => void; onBack: () => void }) {
  const [search, setSearch] = useState("");
  const [cls, setCls] = useState("All");
  const [view, setView] = useState<"list" | "grid">("list");
  const [loading, setLoading] = useState(false);
  const filtered = students.filter(s => (cls === "All" || s.class === cls) && (s.name.toLowerCase().includes(search.toLowerCase()) || s.roll.includes(search)));
  const clsOptions = ["All", "Takhti", "Qaida 1", "Qaida 2", "Amma", "Para 1–3"];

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
        <div className="flex gap-2 overflow-x-auto pb-1">
          {clsOptions.map(c => <Chip key={c} label={c} active={cls === c} onClick={() => setCls(c)} />)}
        </div>
      </div>
      <div className="flex-1 overflow-y-auto px-4 pb-4">
        <p className="text-xs text-muted-foreground font-medium mb-3">{filtered.length} students found</p>
        {filtered.length === 0 ? <EmptyState icon={Users} title="No students found" desc="Try adjusting your search or filters" action="Clear Filters" onAction={() => { setSearch(""); setCls("All"); }} /> : (
          view === "list" ? (
            <div className="space-y-2">
              {filtered.map((s, i) => (
                <motion.div key={s.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }} onClick={() => onNav("student_profile")} className="bg-card rounded-2xl p-4 shadow-sm border border-border flex items-center gap-3 active:scale-[0.98] transition-transform">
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
                <motion.div key={s.id} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.04 }} onClick={() => onNav("student_profile")} className="bg-card rounded-2xl p-4 shadow-sm border border-border text-center active:scale-95 transition-transform">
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
    </div>
  );
}

function AddStudentScreen({ onBack }: { onBack: () => void }) {
  const [step, setStep] = useState(1);
  const [shift, setShift] = useState("Morning");
  const [cls, setCls] = useState("");
  const [success, setSuccess] = useState(false);

  if (success) return (
    <div className="absolute inset-0 flex flex-col items-center justify-center bg-background px-6 text-center">
      <motion.div initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring" }} className="flex flex-col items-center gap-5">
        <div className="w-24 h-24 bg-primary rounded-full flex items-center justify-center shadow-2xl shadow-primary/30"><CheckCircle size={52} className="text-white" /></div>
        <div><h2 className="text-2xl font-bold text-foreground mb-2">Student Registered!</h2><p className="text-muted-foreground text-sm">Ahmed Bilal has been successfully enrolled. Login credentials sent to guardian's phone.</p></div>
        <div className="flex gap-3 w-full">
          <OutlineBtn label="Add Another" onClick={onBack} />
          <button onClick={onBack} className="flex-1 bg-primary text-white rounded-2xl py-3.5 text-sm font-semibold">Done</button>
        </div>
      </motion.div>
    </div>
  );

  return (
    <div className="absolute inset-0 flex flex-col bg-background">
      <AppBar title="Enroll New Student" onBack={onBack} />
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
              <button className="w-full border-2 border-dashed border-border rounded-2xl py-10 flex flex-col items-center gap-2 text-muted-foreground active:bg-muted/50 transition-colors">
                <Camera size={30} /><span className="text-sm font-medium">Upload Student Photo</span><span className="text-xs">Tap to choose from gallery</span>
              </button>
              {[["Full Name", "e.g. Ahmed Bilal", User], ["Date of Birth", "DD/MM/YYYY", Calendar], ["Guardian Name", "Father's / Guardian's Name", Users], ["Phone Number", "+91 98765 00000", Phone], ["Address", "Home address", Map]].map(([l, p, Icon]) => (
                <div key={l as string}>
                  <label className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest mb-2 block">{l as string}</label>
                  <div className="bg-input-background rounded-2xl px-4 py-3.5 flex items-center gap-3">
                    {/* @ts-ignore */}
                    <Icon size={16} className="text-muted-foreground" />
                    <input placeholder={p as string} className="flex-1 bg-transparent outline-none text-sm text-foreground placeholder:text-muted-foreground" />
                  </div>
                </div>
              ))}
            </motion.div>
          )}
          {step === 2 && (
            <motion.div key="s2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-4">
              <h3 className="font-bold text-foreground text-base">Academic Information</h3>
              <div>
                <label className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest mb-2 block">Class / Level</label>
                <div className="bg-input-background rounded-2xl px-4 py-3.5 flex items-center gap-3">
                  <BookOpen size={16} className="text-muted-foreground" />
                  <span className="text-sm text-muted-foreground flex-1">{cls || "Select Class"}</span>
                  <ChevronDown size={16} className="text-muted-foreground" />
                </div>
                <div className="grid grid-cols-2 gap-2 mt-2">
                  {["Takhti", "Qaida 1", "Qaida 2", "Amma"].map(c => <button key={c} onClick={() => setCls(c)} className={`py-2.5 rounded-xl text-xs font-semibold border transition-colors ${cls === c ? "bg-primary text-white border-primary" : "border-border text-muted-foreground bg-card"}`}>{c}</button>)}
                </div>
              </div>
              <div>
                <label className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest mb-2 block">Shift</label>
                <div className="flex gap-2">
                  {["Morning", "Afternoon", "Evening"].map(s => <button key={s} onClick={() => setShift(s)} className={`flex-1 py-3 rounded-2xl text-xs font-semibold border transition-colors ${shift === s ? "bg-primary text-white border-primary" : "border-border text-muted-foreground bg-card"}`}>{s}</button>)}
                </div>
              </div>
              <div>
                <label className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest mb-2 block">Monthly Fee (₹)</label>
                <div className="bg-input-background rounded-2xl px-4 py-3.5 flex items-center gap-3">
                  <span className="text-muted-foreground text-sm font-semibold">₹</span>
                  <input placeholder="0" className="flex-1 bg-transparent outline-none text-sm text-foreground" />
                </div>
              </div>
              <div>
                <label className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest mb-2 block">Admission Date</label>
                <div className="bg-input-background rounded-2xl px-4 py-3.5 flex items-center gap-3">
                  <Calendar size={16} className="text-muted-foreground" />
                  <input placeholder="DD/MM/YYYY" className="flex-1 bg-transparent outline-none text-sm text-foreground placeholder:text-muted-foreground" />
                </div>
              </div>
            </motion.div>
          )}
          {step === 3 && (
            <motion.div key="s3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-4">
              <h3 className="font-bold text-foreground text-base">Review & Confirm</h3>
              <div className="bg-card rounded-2xl border border-border overflow-hidden">
                {[["Full Name", "Ahmed Bilal"], ["Roll No.", "MD-007 (Auto)"], ["Class", cls || "Quran Para 4–10"], ["Shift", shift], ["Guardian", "Muhammad Bilal"], ["Phone", "+91 98765 43210"], ["Monthly Fee", "₹1,200"], ["Admission", "04 Aug 2026"]].map(([k, v], i, arr) => (
                  <div key={k} className={`flex justify-between items-center px-4 py-3 ${i < arr.length - 1 ? "border-b border-border/50" : ""}`}>
                    <span className="text-xs text-muted-foreground font-medium">{k}</span>
                    <span className="text-sm font-semibold text-foreground">{v}</span>
                  </div>
                ))}
              </div>
              <div className="bg-secondary rounded-2xl p-3.5 flex items-start gap-3">
                <Info size={15} className="text-primary mt-0.5 flex-shrink-0" />
                <p className="text-xs text-primary font-medium leading-relaxed">Login credentials & roll number will be sent via SMS to the guardian's registered phone number.</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <div className="px-4 py-4 bg-card border-t border-border flex-shrink-0">
        <div className="flex gap-3">
          {step > 1 && <OutlineBtn label="Back" onClick={() => setStep(s => s - 1)} />}
          <button onClick={() => step < 3 ? setStep(s => s + 1) : setSuccess(true)} className="flex-1 bg-primary text-white rounded-2xl py-3.5 text-sm font-semibold">
            {step === 3 ? "Register Student ✓" : "Continue →"}
          </button>
        </div>
      </div>
    </div>
  );
}

function StudentProfileScreen({ onBack, onNav }: { onBack: () => void; onNav: (s: Screen) => void }) {
  const s = students[0];
  const [tab, setTab] = useState<"overview" | "attendance" | "results" | "homework">("overview");
  return (
    <div className="absolute inset-0 flex flex-col bg-background">
      <div className="bg-primary px-4 pt-2 pb-8 flex-shrink-0">
        <div className="flex items-center justify-between mb-4">
          <button onClick={onBack} className="p-2 rounded-full bg-white/10 active:scale-90"><ChevronLeft size={20} className="text-white" /></button>
          <span className="text-white font-semibold">Student Profile</span>
          <div className="flex gap-2">
            <button onClick={() => onNav("edit_student")} className="p-2 rounded-full bg-white/10"><Edit2 size={17} className="text-white" /></button>
            <button className="p-2 rounded-full bg-white/10"><MoreVertical size={17} className="text-white" /></button>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center border-2 border-white/30"><span className="text-2xl font-bold text-white">{s.photo}</span></div>
          <div>
            <h2 className="text-white text-xl font-bold">{s.name}</h2>
            <p className="text-white/60 text-xs">{s.roll} · {s.class}</p>
            <div className="flex items-center gap-2 mt-1.5">
              <span className="bg-white/15 text-white/80 text-[10px] font-semibold px-2 py-0.5 rounded-full">{s.shift} Shift</span>
              <span className="bg-emerald-500/25 text-emerald-200 text-[10px] font-semibold px-2 py-0.5 rounded-full">Active</span>
            </div>
          </div>
        </div>
      </div>
      <div className="flex gap-1 px-4 pt-4 flex-shrink-0">
        {(["overview", "attendance", "results", "homework"] as const).map(t => (
          <button key={t} onClick={() => setTab(t)} className={`flex-1 py-2 rounded-xl text-[11px] font-semibold capitalize transition-colors ${tab === t ? "bg-primary text-white" : "text-muted-foreground hover:bg-muted"}`}>{t}</button>
        ))}
      </div>
      <div className="flex-1 overflow-y-auto px-4 pt-4 pb-4 space-y-3">
        {tab === "overview" && <>
          <div className="grid grid-cols-3 gap-2">
            {[["Attend.", `${s.attendance}%`, s.attendance >= 90 ? "Excellent" : "Good"], ["Rank", "#4", "In class"], ["Status", "Active", "✓ Enrolled"]].map(([k, v, sub]) => (
              <div key={k} className="bg-card rounded-2xl p-3 text-center border border-border shadow-sm">
                <p className="text-lg font-bold text-primary">{v}</p>
                <p className="text-[10px] text-foreground font-semibold">{k}</p>
                <p className="text-[10px] text-emerald-600 font-medium">{sub}</p>
              </div>
            ))}
          </div>
          <div className="bg-card rounded-2xl p-4 border border-border shadow-sm">
            <p className="font-semibold text-foreground text-sm mb-3">Guardian Information</p>
            {[["Guardian", s.guardian], ["Phone", s.phone], ["Relation", "Father"], ["Monthly Fee", s.fee], ["Address", "House 42, Pocket A, Jamia Nagar, New Delhi"]].map(([k, v]) => (
              <div key={k} className="flex justify-between py-2 border-b border-border/50 last:border-0">
                <span className="text-xs text-muted-foreground">{k}</span>
                <span className="text-xs font-semibold text-foreground text-right max-w-[55%]">{v}</span>
              </div>
            ))}
          </div>
          <div className="flex gap-2">
            <button className="flex-1 bg-secondary text-primary rounded-2xl py-3 text-sm font-semibold flex items-center justify-center gap-2"><Phone size={15} />Call Guardian</button>
            <button className="flex-1 border border-border bg-card rounded-2xl py-3 text-sm font-semibold flex items-center justify-center gap-2"><MessageCircle size={15} />Message</button>
          </div>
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
            {["04 Aug – Present – Morning", "03 Aug – Present – Morning", "02 Aug – Absent – (Sick Leave)", "01 Aug – Present – Morning", "31 Jul – Present – Morning", "30 Jul – Late – Morning"].map((d, i) => (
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

function TeacherListScreen({ onNav, onBack }: { onNav: (s: Screen) => void; onBack: () => void }) {
  const [search, setSearch] = useState("");
  const filtered = teachers.filter(t => t.name.toLowerCase().includes(search.toLowerCase()));
  return (
    <div className="absolute inset-0 flex flex-col bg-background">
      <AppBar title="Teachers" onBack={onBack} right={
        <button onClick={() => onNav("add_teacher")} className="w-8 h-8 bg-primary rounded-full flex items-center justify-center"><Plus size={17} className="text-white" /></button>
      } />
      <div className="px-4 py-3 flex-shrink-0"><SearchBar placeholder="Search teachers..." value={search} onChange={setSearch} /></div>
      <div className="flex-1 overflow-y-auto px-4 pb-4 space-y-2">
        {filtered.map((t, i) => (
          <motion.div key={t.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} onClick={() => onNav("teacher_profile")} className="bg-card rounded-2xl p-4 shadow-sm border border-border flex items-center gap-3 active:scale-[0.98] transition-transform">
            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 ${["bg-blue-100 text-blue-700", "bg-emerald-100 text-emerald-700", "bg-purple-100 text-purple-700", "bg-amber-100 text-amber-700", "bg-rose-100 text-rose-700"][i % 5]}`}>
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

function ClassManagementScreen({ onBack }: { onBack: () => void }) {
  const [expanded, setExpanded] = useState<number | null>(null);
  return (
    <div className="absolute inset-0 flex flex-col bg-background">
      <AppBar title="Class Management" onBack={onBack} right={<button className="w-8 h-8 bg-primary rounded-full flex items-center justify-center"><Plus size={17} className="text-white" /></button>} />
      <div className="px-4 py-3 flex-shrink-0">
        <div className="grid grid-cols-3 gap-2">
          {[["10", "Classes"], ["348", "Students"], ["10", "Teachers"]].map(([v, l]) => (
            <div key={l} className="bg-card rounded-2xl p-3 text-center border border-border shadow-sm">
              <p className="text-xl font-bold text-primary">{v}</p>
              <p className="text-[10px] text-muted-foreground">{l}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="flex-1 overflow-y-auto px-4 pb-4 space-y-2">
        {classesData.map((c, i) => (
          <div key={c.id} className="bg-card rounded-2xl border border-border shadow-sm overflow-hidden">
            <button onClick={() => setExpanded(expanded === i ? null : i)} className="w-full px-4 py-3.5 flex items-center gap-3">
              <div className="w-10 h-10 bg-secondary rounded-xl flex items-center justify-center flex-shrink-0">
                <BookOpen size={16} className="text-primary" />
              </div>
              <div className="flex-1 min-w-0 text-left">
                <p className="font-semibold text-foreground text-sm">{c.name}</p>
                <p className="text-xs text-muted-foreground">{c.teacher} · {c.students} students</p>
              </div>
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full mr-2 ${c.shift === "Morning" ? "bg-amber-50 text-amber-700" : c.shift === "Afternoon" ? "bg-blue-50 text-blue-700" : "bg-purple-50 text-purple-700"}`}>{c.shift}</span>
              <ChevronDown size={16} className={`text-muted-foreground transition-transform ${expanded === i ? "rotate-180" : ""}`} />
            </button>
            <AnimatePresence>
              {expanded === i && (
                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25 }} className="overflow-hidden">
                  <div className="px-4 pb-4 pt-1 border-t border-border/50 space-y-2">
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      {[["Room", c.room], ["Shift", c.shift], ["Students", String(c.students)], ["Teacher", c.teacher.split(" ")[0]]].map(([k, v]) => (
                        <div key={k} className="bg-muted rounded-xl p-2.5"><p className="text-muted-foreground">{k}</p><p className="font-semibold text-foreground mt-0.5">{v}</p></div>
                      ))}
                    </div>
                    <div className="flex gap-2 mt-2">
                      <button className="flex-1 bg-secondary text-primary rounded-xl py-2 text-xs font-semibold">View Students</button>
                      <button className="flex-1 border border-border rounded-xl py-2 text-xs font-semibold text-foreground">Edit Class</button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </div>
  );
}

function AttendanceDashboard({ onNav, onBack }: { onNav: (s: Screen) => void; onBack: () => void }) {
  const [shift, setShift] = useState("Morning");
  const total = 350, present = 312, absent = 38;
  const rate = Math.round((present / total) * 100);
  return (
    <div className="absolute inset-0 flex flex-col bg-background">
      <AppBar title="Attendance" onBack={onBack} right={
        <button onClick={() => onNav("qr_generator")} className="flex items-center gap-1.5 bg-primary px-3 py-1.5 rounded-full active:scale-95">
          <QrCode size={13} className="text-white" /><span className="text-white text-xs font-semibold">QR</span>
        </button>
      } />
      <div className="flex-1 overflow-y-auto px-4 pt-4 pb-24 space-y-4">
        <div className="flex gap-2">
          <div className="flex-1 bg-card border border-border rounded-2xl px-3 py-2.5 flex items-center gap-2">
            <Calendar size={15} className="text-muted-foreground" /><span className="text-sm font-medium text-foreground">4 August 2026</span>
          </div>
          <div className="flex gap-1">
            {["Morning", "Aftn.", "Eve."].map((s, i) => (
              <button key={s} onClick={() => setShift(["Morning", "Afternoon", "Evening"][i])} className={`px-3 py-2.5 rounded-xl text-xs font-semibold transition-colors ${shift === ["Morning", "Afternoon", "Evening"][i] ? "bg-primary text-white" : "bg-card border border-border text-muted-foreground"}`}>{s}</button>
            ))}
          </div>
        </div>
        {/* Summary */}
        <div className="bg-card rounded-2xl p-4 shadow-sm border border-border flex items-center gap-4">
          <div className="relative w-28 h-28 flex-shrink-0">
            <PieChart width={112} height={112}>
              <Pie data={pieData} cx={52} cy={52} innerRadius={34} outerRadius={50} dataKey="value" strokeWidth={0}>
                {pieData.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
              </Pie>
            </PieChart>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-xl font-black text-primary">{rate}%</span>
              <span className="text-[9px] text-muted-foreground font-medium">Present</span>
            </div>
          </div>
          <div className="flex-1 space-y-2.5">
            {[["Present", present, "text-emerald-600", "bg-emerald-500"], ["Absent", absent, "text-red-600", "bg-red-500"], ["Total", total, "text-foreground", "bg-primary"]].map(([l, v, tc, dc]) => (
              <div key={l as string} className="flex items-center gap-2.5">
                <div className={`w-2.5 h-2.5 rounded-full ${dc} flex-shrink-0`} />
                <span className="text-xs text-muted-foreground flex-1">{l as string}</span>
                <span className={`text-sm font-bold ${tc}`}>{v as number}</span>
              </div>
            ))}
          </div>
        </div>
        {/* Class-wise */}
        <div>
          <SectionHeader title="Class-wise Breakdown" action="Export" />
          <div className="space-y-2">
            {[{ name: "Quran Para 4–10", present: 38, total: 42 }, { name: "High Class 1", present: 22, total: 24 }, { name: "Amma", present: 45, total: 52 }, { name: "Qaida 1", present: 33, total: 38 }, { name: "Para 21–30", present: 24, total: 30 }].map(c => {
              const p = Math.round((c.present / c.total) * 100);
              return (
                <div key={c.name} onClick={() => onNav("student_attendance")} className="bg-card rounded-2xl px-4 py-3 shadow-sm border border-border active:bg-muted/40">
                  <div className="flex justify-between items-center mb-1.5">
                    <span className="text-sm font-medium text-foreground">{c.name}</span>
                    <span className="text-xs font-bold text-primary">{c.present}/{c.total}</span>
                  </div>
                  <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                    <motion.div initial={{ width: 0 }} animate={{ width: `${p}%` }} transition={{ duration: 0.8 }} className={`h-full rounded-full ${p >= 90 ? "bg-emerald-500" : p >= 80 ? "bg-primary" : p >= 70 ? "bg-amber-500" : "bg-red-500"}`} />
                  </div>
                  <p className="text-[10px] text-muted-foreground mt-1">{p}% present</p>
                </div>
              );
            })}
          </div>
        </div>
        {/* Teacher Attend. */}
        <div>
          <SectionHeader title="Teacher Attendance" action="View all" onAction={() => onNav("teacher_attendance_admin")} />
          {teachers.slice(0, 3).map(t => (
            <div key={t.id} className="bg-card rounded-2xl px-4 py-3 border border-border shadow-sm mb-2 flex items-center gap-3">
              <Avatar initials={t.initials} size="sm" bg="blue" />
              <div className="flex-1 min-w-0"><p className="text-sm font-semibold text-foreground truncate">{t.name}</p><p className="text-xs text-muted-foreground">{t.subject}</p></div>
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
            </div>
          ))}
        </div>
      </div>
      <AdminBottomNav active="attendance_dashboard" onNav={onNav} />
    </div>
  );
}

function QRGeneratorScreen({ onBack, onScanSuccess }: { onBack: () => void; onScanSuccess: () => void }) {
  const [shift, setShift] = useState("Morning");
  const [generated, setGenerated] = useState(false);
  const [generating, setGenerating] = useState(false);
  const shiftTime: Record<string, string> = { Morning: "7:00 AM – 9:00 AM", Afternoon: "2:30 PM – 4:30 PM", Evening: "7:30 PM – 9:30 PM" };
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
                  {Array.from({ length: 81 }).map((_, i) => <div key={i} style={{ backgroundColor: Math.random() > 0.45 ? "white" : "transparent", borderRadius: 1 }} />)}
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
            <PrimaryBtn label="Download as PDF" icon={Download} onClick={() => {}} />
            <div className="flex gap-3">
              <OutlineBtn label="Print" icon={Printer} onClick={() => {}} />
              <OutlineBtn label="Share" icon={Share2} onClick={() => {}} />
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
  return (
    <div className="absolute inset-0 bg-foreground flex flex-col">
      <div className="flex items-center gap-3 px-4 py-3">
        <button onClick={onBack} className="p-2 rounded-full bg-white/10 active:scale-90"><ChevronLeft size={22} className="text-white" /></button>
        <span className="text-white font-semibold flex-1">Scan QR Code</span>
        <button className="p-2 rounded-full bg-white/10"><Zap size={18} className="text-white" /></button>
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
        <p className="text-center text-white/40 text-xs">Markaz Digital verifies: QR validity · Date · Time · GPS · Identity</p>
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
          {[["Teacher", "Qari Saeed Ahmed"], ["Shift", "Morning · 7:00–9:00 AM"], ["Date", "Monday, 4 Aug 2026"], ["Time Marked", "7:03 AM"], ["Location", "Verified ✓"], ["Status", "Present ✓"]].map(([k, v], i, arr) => (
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
          <StatCard label="Students Tested" value="348" sub="100% coverage" icon={Users} iconBg="bg-blue-500" />
          <StatCard label="Top Class" value="HCl 1" sub="94% avg score" icon={Award} iconBg="bg-purple-500" />
        </div>

        {/* Question-Wise Progress Assessment Banner (Admin & Principal) */}
        <div
          onClick={() => onNav("question_progress")}
          className="bg-gradient-to-r from-emerald-800 to-teal-900 rounded-2xl p-4 text-white shadow-sm flex items-center justify-between cursor-pointer active:scale-[0.98] transition-transform"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-400/20 border border-amber-300/40 flex items-center justify-center text-amber-300 flex-shrink-0">
              <Shield size={20} />
            </div>
            <div>
              <span className="text-[9px] font-black uppercase tracking-wider text-amber-300 block">
                ADMIN & PRINCIPAL CERTIFIED
              </span>
              <p className="font-bold text-sm text-white">
                Question-Wise Progress & Evaluation
              </p>
              <p className="text-[10px] text-white/70">
                Item-by-item progress, completion status & mastery
              </p>
            </div>
          </div>
          <ChevronRight size={18} className="text-white/60 flex-shrink-0" />
        </div>

        <div>
          <SectionHeader title="Examinations" action="View all" />
          {[{ name: "Monthly Assessment – July", date: "28 Jul 2026", classes: "All classes", status: "completed", avg: "78%" }, { name: "Hifz Progress Test", date: "15 Jul 2026", classes: "High Class 1 & 2", status: "completed", avg: "91%" }, { name: "Tajweed Exam – August", date: "10 Aug 2026", classes: "Para 1–20", status: "upcoming", avg: "–" }, { name: "Monthly Assessment – Aug", date: "25 Aug 2026", classes: "All classes", status: "draft", avg: "–" }].map((e, i) => (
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

function MarksheetScreen({ onBack, onNav }: { onBack: () => void; onNav?: (s: Screen) => void }) {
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
        <div className="flex items-center justify-between bg-card p-2.5 rounded-2xl border border-border shadow-xs">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold text-muted-foreground uppercase">{language === "gu" ? "તાલિબે ઇલ્મ:" : "Student:"}</span>
            <select
              value={studentId}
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
              className="bg-muted px-2.5 py-1 rounded-xl text-xs font-bold text-foreground border-none outline-none"
            >
              <option value={1}>અહમદ બિલાલ (Ahmed Bilal) - H-101</option>
              <option value={2}>મોહમ્મદ ઝૈદ (Mohammed Zaid) - H-102</option>
              <option value={3}>ઝુબૈર ખાન (Zubair Khan) - H-103</option>
              <option value={4}>હમઝા ફારૂક (Hamza Farooq) - H-104</option>
            </select>
          </div>

          <button
            onClick={() => setShowEditModal(true)}
            className="text-[10px] font-bold text-primary bg-primary/10 hover:bg-primary/20 px-2.5 py-1 rounded-lg transition-colors flex items-center gap-1"
          >
            <Edit2 size={11} /> {language === "gu" ? "ગુણ બદલો" : "Enter Marks"}
          </button>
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
              <div className="flex justify-between items-center gap-2">
                <div className="flex items-center gap-1 flex-1">
                  <span className="font-bold whitespace-nowrap">તાલીબે ઇલ્મનું નામ:</span>
                  <span className="border-b border-dotted border-gray-600 flex-1 font-bold text-emerald-900 px-1 truncate">
                    {studentName}
                  </span>
                </div>
                <div className="flex items-center gap-1 w-32">
                  <span className="font-bold whitespace-nowrap">ક્લાસ:</span>
                  <span className="border-b border-dotted border-gray-600 flex-1 font-bold text-gray-800 px-1 truncate">
                    {className}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 pt-0.5">
                <div className="flex items-center gap-1 col-span-1">
                  <span className="font-bold whitespace-nowrap">ઉસ્તાદનું નામ:</span>
                  <span className="border-b border-dotted border-gray-600 flex-1 font-semibold text-gray-800 px-1 truncate">
                    {teacherName}
                  </span>
                </div>
                <div className="flex items-center gap-1 col-span-1">
                  <span className="font-bold whitespace-nowrap">ઇસ્લામી તા.:</span>
                  <span className="border-b border-dotted border-gray-600 flex-1 font-semibold text-gray-800 px-1 text-center truncate">
                    {islamicDate}
                  </span>
                </div>
                <div className="flex items-center gap-1 col-span-1">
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
              <table className="w-full text-left border-collapse border border-gray-800 text-[11px]">
                <thead>
                  <tr className="bg-gray-100 text-gray-900 border-b border-gray-800 text-center font-bold">
                    <th className="border border-gray-800 p-1 w-7">ક્રમાંક</th>
                    <th className="border border-gray-800 p-1 text-left min-w-[140px]">વિષય</th>
                    <th className="border border-gray-800 p-1 w-12">કુલ ગુણ</th>
                    <th className="border border-gray-800 p-1 w-12">મેળવેલ ગુણ</th>
                    {/* Header spanning the right grading table */}
                    <th colSpan={3} className="border border-gray-800 p-1 bg-gray-200 text-center font-black">
                      ગ્રેડિંગ સિસ્ટમ
                    </th>
                  </tr>
                  <tr className="bg-gray-50 text-gray-800 border-b border-gray-800 text-[10px] text-center font-bold">
                    <th colSpan={4} className="border-r border-gray-800"></th>
                    <th className="border border-gray-800 p-1 w-16">ટકા રેન્જ</th>
                    <th className="border border-gray-800 p-1 w-20">દરજ્જો</th>
                    <th className="border border-gray-800 p-1 w-10">ગ્રેડ</th>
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
                {language === "gu" ? "મરકઝ મદ્રસા · વાર્ષિક મૂલ્યાંકન" : "MARKAZ MADRASA · ANNUAL EVALUATION"}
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

// ─── QUESTION-WISE PROGRESS & EVALUATION (ADMIN & PRINCIPAL) ──────────────────

function QuestionProgressScreen({ onBack, onNav }: { onBack: () => void; onNav: (s: Screen) => void }) {
  const { t, language } = useLanguage();
  const [items, setItems] = useState<QuestionProgressItem[]>(initialQuestionProgressData);
  const [classFilter, setClassFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [isExporting, setIsExporting] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // New question form state
  const [newTitle, setNewTitle] = useState("");
  const [newClass, setNewClass] = useState("Takhti");
  const [newCategory, setNewCategory] = useState("Tajweed & Makharij");
  const [newMarks, setNewMarks] = useState("10");
  const [newDifficulty, setNewDifficulty] = useState<"Easy" | "Medium" | "Hard">("Medium");

  const classes = ["All", "Takhti", "Qaida 1", "Qaida 2", "Amma", "Quran Para 4–10"];
  const statuses = ["All", "Done", "In Progress", "Pending"];

  const filtered = items.filter(q => {
    const matchClass = classFilter === "All" || q.classLevel === classFilter;
    const matchStatus =
      statusFilter === "All" ||
      (statusFilter === "Done" && q.status === "done") ||
      (statusFilter === "In Progress" && q.status === "in_progress") ||
      (statusFilter === "Pending" && q.status === "pending");
    const matchSearch =
      q.title.toLowerCase().includes(search.toLowerCase()) ||
      q.code.toLowerCase().includes(search.toLowerCase()) ||
      q.category.toLowerCase().includes(search.toLowerCase());
    return matchClass && matchStatus && matchSearch;
  });

  const totalQuestions = items.length;
  const doneCount = items.filter(i => i.status === "done").length;
  const inProgressCount = items.filter(i => i.status === "in_progress").length;
  const pendingCount = items.filter(i => i.status === "pending").length;
  const avgPassRate = Math.round(items.reduce((acc, i) => acc + i.passRate, 0) / (totalQuestions || 1));
  const completionPercentage = Math.round((doneCount / (totalQuestions || 1)) * 100);

  const toggleItemStatus = (id: number) => {
    setItems(prev => prev.map(item => {
      if (item.id === id) {
        const nextStatus = item.status === "done" ? "in_progress" : "done";
        return {
          ...item,
          status: nextStatus,
          completedDate: nextStatus === "done" ? "Today (Verified)" : "In Progress",
          verifiedBy: nextStatus === "done" ? "Principal Maulana Zubair" : "Under Review",
        };
      }
      return item;
    }));
  };

  const handleExportPDF = () => {
    setIsExporting(true);
    setTimeout(() => {
      setIsExporting(false);
      setToastMessage(language === "gu" ? "સત્તાવાર PDF અહેવાલ સફળતાપૂર્વક જનરેટ થયો!" : "Official Question Progress PDF Generated!");
      setTimeout(() => setToastMessage(null), 2500);
    }, 1200);
  };

  const handleAddQuestion = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    const newItem: QuestionProgressItem = {
      id: Date.now(),
      code: `Q-${100 + items.length + 1}`,
      title: newTitle.trim(),
      category: newCategory,
      classLevel: newClass,
      weightage: Number(newMarks) || 10,
      passRate: 85,
      difficulty: newDifficulty,
      status: "in_progress",
      completedDate: "In Progress",
      verifiedBy: "Approved by Principal & Admin",
    };
    setItems(prev => [newItem, ...prev]);
    setNewTitle("");
    setShowAddModal(false);
    setToastMessage(language === "gu" ? "નવો પ્રશ્ન સફળતાપૂર્વક ઉમેરાયો!" : "New question added successfully!");
    setTimeout(() => setToastMessage(null), 2000);
  };

  return (
    <div className="absolute inset-0 flex flex-col bg-background">
      <AppBar
        title={language === "gu" ? "પ્રશ્નવાર પ્રગતિ અહેવાલ" : "Question-Wise Progress"}
        onBack={onBack}
        right={
          <div className="flex items-center gap-1.5">
            <button
              onClick={handleExportPDF}
              className="p-2 rounded-full bg-muted text-foreground hover:bg-muted/80 active:scale-95"
              title="Export Official PDF"
            >
              {isExporting ? (
                <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 0.8, ease: "linear" }} className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full" />
              ) : (
                <Download size={17} />
              )}
            </button>
            <button
              onClick={() => setShowAddModal(true)}
              className="w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center active:scale-95 shadow-sm"
              title="Add Question"
            >
              <Plus size={18} />
            </button>
          </div>
        }
      />

      <div className="flex-1 overflow-y-auto px-4 pt-3 pb-24 space-y-4">
        {/* Toast Alert */}
        <AnimatePresence>
          {toastMessage && (
            <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="bg-emerald-600 text-white font-bold text-xs p-3 rounded-xl flex items-center justify-center gap-2 shadow-lg">
              <CheckCircle size={16} /> {toastMessage}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Official Certification Card */}
        <div className="bg-gradient-to-br from-emerald-800 to-teal-900 rounded-3xl p-4 text-white shadow-xl relative overflow-hidden">
          <div className="absolute -right-6 -bottom-6 w-28 h-28 bg-white/10 rounded-full blur-xl pointer-events-none" />
          <div className="flex items-start justify-between mb-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-amber-400/20 border border-amber-300/40 flex items-center justify-center text-amber-300">
                <Shield size={18} />
              </div>
              <div>
                <span className="text-[10px] font-black tracking-widest text-amber-300 uppercase">
                  {language === "gu" ? "સત્તાવાર પ્રમાણિત અહેવાલ" : "OFFICIAL EVALUATION RECORD"}
                </span>
                <h3 className="text-sm font-bold text-white">
                  {language === "gu" ? "પ્રશ્નવાર પ્રગતિ અને અભ્યાસક્રમ પરિણામ" : "Question-Wise Progress Assessment"}
                </h3>
              </div>
            </div>
            <span className="bg-white/15 text-white/90 text-[10px] font-semibold px-2.5 py-0.5 rounded-full border border-white/20">
              2026–2027
            </span>
          </div>

          <div className="bg-white/10 rounded-2xl p-3 border border-white/15 mb-3 flex items-center justify-between text-xs">
            <div>
              <p className="text-white/70 text-[10px] uppercase font-bold">{language === "gu" ? "જનરેટ અને ચકાસનાર" : "Generated & Certified By"}</p>
              <p className="text-white font-bold mt-0.5">Mufti Salman (Admin) & Maulana Zubair (Principal)</p>
            </div>
            <div className="w-7 h-7 rounded-full bg-emerald-500/30 border border-emerald-300/50 flex items-center justify-center text-emerald-200">
              <CheckCheck size={16} />
            </div>
          </div>

          {/* Progress Bar */}
          <div>
            <div className="flex justify-between text-xs font-semibold mb-1 text-white/90">
              <span>{language === "gu" ? "સમગ્ર પ્રશ્ન નિપુણતા પ્રગતિ" : "Total Questions Mastered"}</span>
              <span className="text-amber-300 font-bold">{doneCount} / {totalQuestions} ({completionPercentage}%)</span>
            </div>
            <div className="w-full bg-white/20 rounded-full h-2.5 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${completionPercentage}%` }}
                transition={{ duration: 0.8 }}
                className="bg-amber-400 h-full rounded-full"
              />
            </div>
          </div>
        </div>

        {/* 4 Summary Stats */}
        <div className="grid grid-cols-4 gap-2">
          <div className="bg-card rounded-2xl p-2.5 text-center border border-border shadow-sm">
            <p className="text-base font-black text-foreground">{totalQuestions}</p>
            <p className="text-[9px] text-muted-foreground font-semibold">{language === "gu" ? "કુલ પ્રશ્નો" : "Total"}</p>
          </div>
          <div className="bg-card rounded-2xl p-2.5 text-center border border-border shadow-sm">
            <p className="text-base font-black text-emerald-600">{doneCount}</p>
            <p className="text-[9px] text-muted-foreground font-semibold">{language === "gu" ? "પૂર્ણ" : "Done"}</p>
          </div>
          <div className="bg-card rounded-2xl p-2.5 text-center border border-border shadow-sm">
            <p className="text-base font-black text-amber-600">{inProgressCount}</p>
            <p className="text-[9px] text-muted-foreground font-semibold">{language === "gu" ? "ચાલુ" : "Active"}</p>
          </div>
          <div className="bg-card rounded-2xl p-2.5 text-center border border-border shadow-sm">
            <p className="text-base font-black text-primary">{avgPassRate}%</p>
            <p className="text-[9px] text-muted-foreground font-semibold">{language === "gu" ? "સરેરાશ" : "Avg Pass"}</p>
          </div>
        </div>

        {/* Search & Filters */}
        <div className="space-y-2.5">
          <SearchBar
            placeholder={language === "gu" ? "પ્રશ્ન કોડ, શીર્ષક અથવા વિષય શોધો..." : "Search question code, title, topic..."}
            value={search}
            onChange={setSearch}
          />

          {/* Class Chips */}
          <div className="flex gap-1.5 overflow-x-auto pb-0.5">
            {classes.map(c => (
              <Chip key={c} label={c} active={classFilter === c} onClick={() => setClassFilter(c)} />
            ))}
          </div>

          {/* Status Chips */}
          <div className="flex gap-1.5 overflow-x-auto pb-0.5">
            {statuses.map(s => (
              <Chip key={s} label={s} active={statusFilter === s} onClick={() => setStatusFilter(s)} />
            ))}
          </div>
        </div>

        {/* Question Item List */}
        <div className="space-y-3">
          <div className="flex items-center justify-between px-1">
            <h4 className="text-xs font-bold text-muted-foreground uppercase tracking-wider">
              {language === "gu" ? `પ્રશ્નોની યાદી (${filtered.length})` : `Question Items (${filtered.length})`}
            </h4>
            <span className="text-[10px] text-primary font-semibold">
              {language === "gu" ? "સ્થિતિ બદલવા ક્લિક કરો" : "Tap status to toggle"}
            </span>
          </div>

          {filtered.length === 0 ? (
            <EmptyState
              icon={FileText}
              title={language === "gu" ? "કોઈ પ્રશ્ન મળ્યા નથી" : "No question items found"}
              desc={language === "gu" ? "તમારી શોધ અથવા ફિલ્ટર્સ બદલીને પ્રયાસ કરો" : "Try changing your search or filters"}
              action={language === "gu" ? "બધું બતાવો" : "Reset Filters"}
              onAction={() => { setClassFilter("All"); setStatusFilter("All"); setSearch(""); }}
            />
          ) : (
            filtered.map((q, idx) => (
              <motion.div
                key={q.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.03 }}
                className="bg-card rounded-2xl p-4 border border-border shadow-sm space-y-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[11px] font-black px-2 py-0.5 rounded-lg bg-primary/10 text-primary border border-primary/20">
                      {q.code}
                    </span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-muted text-muted-foreground">
                      {t(q.classLevel)}
                    </span>
                    <span className="text-[10px] font-medium text-muted-foreground">
                      • {t(q.category)}
                    </span>
                  </div>

                  <button
                    onClick={() => toggleItemStatus(q.id)}
                    className={`text-[10px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1 active:scale-95 transition-all ${
                      q.status === "done"
                        ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300 border border-emerald-300"
                        : q.status === "in_progress"
                        ? "bg-amber-100 text-amber-800 dark:bg-amber-950/50 dark:text-amber-300 border border-amber-300"
                        : "bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300 border border-gray-300"
                    }`}
                  >
                    {q.status === "done" && <CheckCircle size={12} />}
                    {q.status === "in_progress" && <Clock size={12} />}
                    <span>{q.status === "done" ? (language === "gu" ? "પૂર્ણ ✓" : "Done ✓") : q.status === "in_progress" ? (language === "gu" ? "ચાલુ ⏳" : "In Progress ⏳") : (language === "gu" ? "બાકી ⚪" : "Pending ⚪")}</span>
                  </button>
                </div>

                <h3 className="font-bold text-sm text-foreground leading-snug">
                  {q.title}
                </h3>

                {/* Metrics row */}
                <div className="grid grid-cols-3 gap-2 bg-muted/40 rounded-xl p-2 text-xs">
                  <div>
                    <span className="text-[9px] text-muted-foreground block">{language === "gu" ? "ગુણ ભાર" : "Weightage"}</span>
                    <span className="font-bold text-foreground">{q.weightage} {language === "gu" ? "ગુણ" : "Marks"}</span>
                  </div>
                  <div>
                    <span className="text-[9px] text-muted-foreground block">{language === "gu" ? "વિદ્યાર્થી પાસ દર" : "Pass Rate"}</span>
                    <span className={`font-bold ${q.passRate >= 90 ? "text-emerald-600" : q.passRate >= 80 ? "text-primary" : "text-amber-600"}`}>
                      {q.passRate}%
                    </span>
                  </div>
                  <div>
                    <span className="text-[9px] text-muted-foreground block">{language === "gu" ? "કાઠિન્ય" : "Difficulty"}</span>
                    <span className="font-bold text-foreground">{t(q.difficulty)}</span>
                  </div>
                </div>

                {/* Verification Footer */}
                <div className="flex items-center justify-between text-[11px] pt-1 border-t border-border/50 text-muted-foreground">
                  <div className="flex items-center gap-1.5 text-primary font-medium">
                    <Shield size={13} />
                    <span className="truncate max-w-[200px]">{q.verifiedBy}</span>
                  </div>
                  {q.completedDate && (
                    <span className="text-[10px] text-muted-foreground/70">
                      {q.completedDate}
                    </span>
                  )}
                </div>
              </motion.div>
            ))
          )}
        </div>

        {/* Generate Official PDF Button */}
        <div className="pt-2">
          <PrimaryBtn
            label={language === "gu" ? "સત્તાવાર PDF અહેવાલ જનરેટ અને ડાઉનલોડ કરો" : "Generate Official PDF Report"}
            icon={FileText}
            onClick={handleExportPDF}
            loading={isExporting}
          />
        </div>
      </div>

      {/* Add Question Modal */}
      {showAddModal && (
        <div className="absolute inset-0 z-50 bg-black/60 backdrop-blur-xs flex flex-col justify-end animate-in fade-in duration-200">
          <div className="bg-background rounded-t-[32px] p-6 border-t border-border shadow-2xl space-y-4 max-h-[85%] overflow-y-auto">
            <div className="w-10 h-1 bg-muted-foreground/30 rounded-full mx-auto" />
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold text-foreground">
                  {language === "gu" ? "નવો પ્રશ્ન / વિષય ઉમેરો" : "Add Evaluation Question"}
                </h3>
                <p className="text-xs text-muted-foreground">
                  {language === "gu" ? "સંચાલક અને આચાર્ય દ્વારા મૂલ્યાંકન માળખું" : "Admin & Principal Syllabus Framework"}
                </p>
              </div>
              <button onClick={() => setShowAddModal(false)} className="p-1.5 rounded-full bg-muted">
                <X size={17} />
              </button>
            </div>

            <form onSubmit={handleAddQuestion} className="space-y-3 pt-2">
              <FormGroup label={language === "gu" ? "પ્રશ્ન / વિષય શીર્ષક" : "Question / Topic Title"}>
                <input
                  required
                  placeholder={language === "gu" ? "દા.ત. સુરહ અલ-બકરહ 1–10 તજવીદ સાથે..." : "e.g. Surah Al-Baqarah 1-10 with Tajweed..."}
                  value={newTitle}
                  onChange={e => setNewTitle(e.target.value)}
                  className="w-full bg-card border border-border rounded-xl px-3 py-2.5 text-sm font-medium text-foreground outline-none focus:border-primary"
                />
              </FormGroup>

              <div className="grid grid-cols-2 gap-3">
                <FormGroup label={language === "gu" ? "વર્ગ" : "Class Level"}>
                  <select
                    value={newClass}
                    onChange={e => setNewClass(e.target.value)}
                    className="w-full bg-card border border-border rounded-xl px-3 py-2.5 text-sm font-medium text-foreground outline-none focus:border-primary"
                  >
                    {classes.filter(c => c !== "All").map(c => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </FormGroup>

                <FormGroup label={language === "gu" ? "ગુણ ભાર" : "Marks Weightage"}>
                  <input
                    type="number"
                    value={newMarks}
                    onChange={e => setNewMarks(e.target.value)}
                    className="w-full bg-card border border-border rounded-xl px-3 py-2.5 text-sm font-medium text-foreground outline-none focus:border-primary"
                  />
                </FormGroup>
              </div>

              <FormGroup label={language === "gu" ? "વિષય / કેટેગરી" : "Subject Category"}>
                <select
                  value={newCategory}
                  onChange={e => setNewCategory(e.target.value)}
                  className="w-full bg-card border border-border rounded-xl px-3 py-2.5 text-sm font-medium text-foreground outline-none focus:border-primary"
                >
                  <option>Tajweed & Makharij</option>
                  <option>Hifz Recitation</option>
                  <option>Islamic Duas & Sunnah</option>
                  <option>Fiqh & Deeniyat</option>
                  <option>Arabic Grammar</option>
                </select>
              </FormGroup>

              <FormGroup label={language === "gu" ? "કાઠિન્ય સ્તર" : "Difficulty"}>
                <div className="grid grid-cols-3 gap-2">
                  {(["Easy", "Medium", "Hard"] as const).map(d => (
                    <button
                      type="button"
                      key={d}
                      onClick={() => setNewDifficulty(d)}
                      className={`py-2 rounded-xl text-xs font-bold border transition-all ${
                        newDifficulty === d
                          ? "bg-primary text-white border-primary"
                          : "bg-card text-foreground border-border"
                      }`}
                    >
                      {t(d)}
                    </button>
                  ))}
                </div>
              </FormGroup>

              <div className="pt-2">
                <PrimaryBtn
                  label={language === "gu" ? "પ્રશ્ન સાચવો અને મંજૂર કરો" : "Save & Certify Question"}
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

// ─── MADRASA ACADEMIC CALENDAR ───────────────────────────────────────────────

function AcademicCalendarScreen({ onBack, onNav }: { onBack: () => void; onNav: (s: Screen) => void }) {
  const { t, language } = useLanguage();
  const [events, setEvents] = useState<CalendarEvent[]>(initialAcademicCalendarData);
  const [viewMode, setViewMode] = useState<"calendar" | "timeline">("timeline");
  const [selectedMonth, setSelectedMonth] = useState("August 2026");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedDate, setSelectedDate] = useState<number | null>(15);
  const [showAddEventModal, setShowAddEventModal] = useState(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  // New Event State
  const [newTitle, setNewTitle] = useState("");
  const [newDate, setNewDate] = useState("10 Sep 2026");
  const [newCategory, setNewCategory] = useState<"Exams" | "Islamic Events" | "Holidays" | "Madrasa Events">("Islamic Events");
  const [newDesc, setNewDesc] = useState("");
  const [newLoc, setNewLoc] = useState("Main Campus");

  const months = ["August 2026", "September 2026", "October 2026", "November 2026", "All Year"];
  const categories = ["All", "Exams", "Islamic Events", "Holidays", "Madrasa Events"];

  const filteredEvents = events.filter(e => {
    const matchMonth = selectedMonth === "All Year" || e.month === selectedMonth;
    const matchCat = selectedCategory === "All" || e.category === selectedCategory;
    return matchMonth && matchCat;
  });

  const handleAddEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    const newEv: CalendarEvent = {
      id: Date.now(),
      title: newTitle.trim(),
      date: newDate,
      day: "Mon",
      month: selectedMonth === "All Year" ? "August 2026" : selectedMonth,
      category: newCategory,
      description: newDesc.trim() || "Academic Madrasa scheduled program.",
      location: newLoc.trim() || "Main Campus",
      badgeColor:
        newCategory === "Holidays"
          ? "bg-rose-50 text-rose-700 border-rose-200"
          : newCategory === "Exams"
          ? "bg-purple-50 text-purple-700 border-purple-200"
          : newCategory === "Islamic Events"
          ? "bg-emerald-50 text-emerald-700 border-emerald-200"
          : "bg-blue-50 text-blue-700 border-blue-200",
    };

    setEvents(prev => [newEv, ...prev]);
    setNewTitle("");
    setNewDesc("");
    setShowAddEventModal(false);
    setToastMsg(language === "gu" ? "નવો કાર્યક્રમ કેલેન્ડરમાં ઉમેરાયો!" : "New event added to calendar!");
    setTimeout(() => setToastMsg(null), 2200);
  };

  // 31 days for current month grid
  const daysInMonth = Array.from({ length: 31 }, (_, i) => i + 1);

  return (
    <div className="absolute inset-0 flex flex-col bg-background">
      <AppBar
        title={language === "gu" ? "શૈક્ષણિક કેલેન્ડર" : "Academic Calendar"}
        onBack={onBack}
        right={
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setViewMode(v => v === "timeline" ? "calendar" : "timeline")}
              className="p-2 rounded-full bg-muted text-foreground active:scale-95"
              title="Toggle View"
            >
              {viewMode === "timeline" ? <Calendar size={17} /> : <List size={17} />}
            </button>
            <button
              onClick={() => setShowAddEventModal(true)}
              className="w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center active:scale-95 shadow-sm"
              title="Add Event"
            >
              <Plus size={18} />
            </button>
          </div>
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
              <span className="text-[11px] font-medium text-white/80">{filteredEvents.length} {language === "gu" ? "કાર્યક્રમો નોંધાયેલ" : "Events Scheduled"}</span>
            </div>
            <span className="text-[10px] font-bold bg-white/15 px-2.5 py-0.5 rounded-full">
              {getIslamicDate()}
            </span>
          </div>
        </div>

        {/* Month Selector Pills */}
        <div className="flex gap-1.5 overflow-x-auto pb-0.5">
          {months.map(m => (
            <Chip key={m} label={m} active={selectedMonth === m} onClick={() => setSelectedMonth(m)} />
          ))}
        </div>

        {/* Category Filters */}
        <div className="flex gap-1.5 overflow-x-auto pb-0.5">
          {categories.map(c => (
            <Chip key={c} label={c} active={selectedCategory === c} onClick={() => setSelectedCategory(c)} />
          ))}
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
                // Check if any event has this date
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
              desc={language === "gu" ? "આ મહિના માટે કોઈ કાર્યક્રમ નથી" : "No scheduled events match your current filter."}
              action={language === "gu" ? "બધા કાર્યક્રમો જુઓ" : "View All Events"}
              onAction={() => { setSelectedMonth("All Year"); setSelectedCategory("All"); }}
            />
          ) : (
            filteredEvents.map((ev, i) => (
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
                  <div className="flex items-center justify-between gap-1">
                    <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full border ${ev.badgeColor}`}>
                      {t(ev.category)}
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
            ))
          )}
        </div>

        {/* Add Event Action Button */}
        <div className="pt-2">
          <PrimaryBtn
            label={language === "gu" ? "નવો શૈક્ષણિક કાર્યક્રમ ઉમેરો" : "Schedule New Academic Event"}
            icon={Calendar}
            onClick={() => setShowAddEventModal(true)}
          />
        </div>
      </div>

      {/* Add Event Modal */}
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
                  placeholder={language === "gu" ? "દા.ત. વાર્ષિક જલસા અને દીક્ષાંત સમારોહ..." : "e.g. Annual Jalsa & Convocation..."}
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
                    placeholder="e.g. Auditorium Hall"
                    value={newLoc}
                    onChange={e => setNewLoc(e.target.value)}
                    className="w-full bg-card border border-border rounded-xl px-3 py-2.5 text-sm font-medium text-foreground outline-none focus:border-primary"
                  />
                </FormGroup>
              </div>

              <FormGroup label={language === "gu" ? "કાર્યક્રમ વર્ગ" : "Event Category"}>
                <select
                  value={newCategory}
                  onChange={e => setNewCategory(e.target.value as any)}
                  className="w-full bg-card border border-border rounded-xl px-3 py-2.5 text-sm font-medium text-foreground outline-none focus:border-primary"
                >
                  <option value="Exams">Exams</option>
                  <option value="Islamic Events">Islamic Events</option>
                  <option value="Holidays">Holidays</option>
                  <option value="Madrasa Events">Madrasa Events</option>
                </select>
              </FormGroup>

              <FormGroup label={language === "gu" ? "વિગત / સૂચના" : "Description"}>
                <textarea
                  rows={3}
                  placeholder={language === "gu" ? "કાર્યક્રમની વિગતવાર માહિતી..." : "Detailed instructions or description..."}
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
  const [sent, setSent] = useState(false);
  const toggleAudience = (a: string) => setAudience(prev => prev.includes(a) ? prev.filter(x => x !== a) : [...prev, a]);
  if (sent) return (
    <div className="absolute inset-0 flex flex-col items-center justify-center bg-background px-6 text-center">
      <motion.div initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring" }} className="flex flex-col items-center gap-5">
        <div className="w-24 h-24 bg-primary rounded-full flex items-center justify-center shadow-2xl shadow-primary/30"><Send size={44} className="text-white" /></div>
        <div><h2 className="text-2xl font-bold text-foreground mb-2">Sent!</h2><p className="text-muted-foreground text-sm">Announcement delivered to all selected users via SMS, push notification & in-app.</p></div>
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
          <input placeholder="Announcement title..." className="w-full bg-input-background rounded-2xl px-4 py-3.5 text-sm text-foreground placeholder:text-muted-foreground outline-none" />
        </div>
        <div>
          <label className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest mb-2 block">Category</label>
          <div className="flex gap-2 flex-wrap">
            {["Holiday", "Event", "Meeting", "Info", "Urgent"].map(c => (
              <button key={c} className="px-3 py-2 rounded-xl text-xs font-semibold border border-border text-muted-foreground bg-card">{c}</button>
            ))}
          </div>
        </div>
        <div>
          <label className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest mb-2 block">Message</label>
          <textarea placeholder="Write your announcement here..." rows={5} className="w-full bg-input-background rounded-2xl px-4 py-3.5 text-sm text-foreground placeholder:text-muted-foreground outline-none resize-none" />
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
                <div className="w-11 h-6 bg-primary rounded-full flex items-end p-0.5"><div className="w-5 h-5 bg-white rounded-full shadow-sm" /></div>
              </div>
            ))}
          </div>
        </div>
        <div className="flex gap-3 pt-2">
          <OutlineBtn label="Save Draft" onClick={onBack} />
          <button onClick={() => setSent(true)} className="flex-1 bg-primary text-white rounded-2xl py-3.5 text-sm font-semibold flex items-center justify-center gap-2">
            <Send size={16} />Send Now
          </button>
        </div>
      </div>
    </div>
  );
}

function ReportsScreen({ onNav, onBack }: { onNav: (s: Screen) => void; onBack: () => void }) {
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
            <BarChart data={classSizes.slice(0, 6)} barSize={16}>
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
                  <button className="p-1.5 rounded-lg bg-muted"><Eye size={14} className="text-muted-foreground" /></button>
                  <button className="p-1.5 rounded-lg bg-primary"><Download size={14} className="text-white" /></button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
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

function TeacherDashboard({ onNav }: { onNav: (s: Screen) => void }) {
  const { t, language } = useLanguage();
  const todayClasses = [
    { time: "7:00–9:00 AM", class: "Quran Para 4–10", students: 42, shift: "Morning", room: "Hall B" },
    { time: "2:30–4:30 PM", class: "Amma", students: 38, shift: "Afternoon", room: "Hall A" },
  ];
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
        {/* Academic Calendar & Question Progress Quick Access for Teachers */}
        <div className="grid grid-cols-2 gap-3">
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

          <motion.button
            whileTap={{ scale: 0.97 }}
            onClick={() => onNav("question_progress")}
            className="bg-card rounded-2xl p-3.5 border border-border shadow-sm flex items-center gap-3 text-left active:scale-[0.98] transition-transform"
          >
            <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center flex-shrink-0">
              <CheckCircle size={20} />
            </div>
            <div className="min-w-0 flex-1">
              <p className="font-bold text-xs text-foreground truncate">
                {language === "gu" ? "પ્રશ્નવાર પ્રગતિ" : "Question Progress"}
              </p>
              <p className="text-[10px] text-muted-foreground truncate">
                {language === "gu" ? "અભ્યાસક્રમ મૂલ્યાંકન" : "Syllabus Mastery"}
              </p>
            </div>
          </motion.button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3">
          {[["Today", "2 Classes", "Scheduled"], ["Students", "80", "Assigned"], ["Attend.", "96%", "This month"]].map(([k, v, s]) => (
            <div key={k} className="bg-card rounded-2xl p-3 text-center shadow-sm border border-border">
              <p className="text-lg font-bold text-primary">{t(v)}</p>
              <p className="text-[10px] text-foreground font-semibold">{t(k)}</p>
              <p className="text-[10px] text-muted-foreground">{t(s)}</p>
            </div>
          ))}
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
                <button className="flex-1 border border-border rounded-xl py-2.5 text-xs font-semibold text-foreground">{t("View Students")}</button>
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

function TeacherAttendanceScreen({ onBack }: { onBack: () => void }) {
  const [marked, setMarked] = useState<Record<number, "present" | "absent" | "late">>({});
  const presentCount = Object.values(marked).filter(v => v === "present").length;
  const absentCount = Object.values(marked).filter(v => v === "absent").length;
  const [submitted, setSubmitted] = useState(false);

  if (submitted) return (
    <div className="absolute inset-0 flex items-center justify-center bg-background px-6 text-center">
      <motion.div initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring" }} className="flex flex-col items-center gap-5">
        <div className="w-24 h-24 bg-primary rounded-full flex items-center justify-center shadow-2xl shadow-primary/30"><CheckCheck size={48} className="text-white" /></div>
        <div><h2 className="text-2xl font-bold text-foreground mb-2">Attendance Submitted!</h2><p className="text-muted-foreground text-sm">{presentCount} present, {absentCount} absent. Parents of absent students have been notified.</p></div>
        <PrimaryBtn label="Back to Dashboard" onClick={onBack} icon={Home} />
      </motion.div>
    </div>
  );

  return (
    <div className="absolute inset-0 flex flex-col bg-background">
      <AppBar title="Mark Attendance" onBack={onBack} />
      <div className="px-4 py-3 flex-shrink-0">
        <div className="bg-secondary rounded-2xl px-4 py-3 flex items-center gap-3">
          <div className="flex-1"><p className="text-xs text-muted-foreground">Quran Para 4–10 · Morning Shift</p><p className="text-sm font-semibold text-foreground">Monday, 4 August 2026</p></div>
          <div className="flex gap-4 text-center">
            <div><p className="text-xl font-bold text-emerald-600">{presentCount}</p><p className="text-[10px] text-muted-foreground">Present</p></div>
            <div><p className="text-xl font-bold text-red-500">{absentCount}</p><p className="text-[10px] text-muted-foreground">Absent</p></div>
          </div>
        </div>
      </div>
      <div className="flex gap-4 px-4 mb-2 flex-shrink-0">
        <button onClick={() => { const nm: Record<number, "present" | "absent" | "late"> = {}; students.forEach(s => { nm[s.id] = "present"; }); setMarked(nm); }} className="flex-1 bg-emerald-50 text-emerald-700 rounded-xl py-2.5 text-xs font-bold">Mark All Present</button>
        <button onClick={() => setMarked({})} className="flex-1 bg-muted text-muted-foreground rounded-xl py-2.5 text-xs font-bold">Clear All</button>
      </div>
      <div className="flex-1 overflow-y-auto px-4 pb-4 space-y-2">
        {students.map(s => {
          const st = marked[s.id];
          return (
            <div key={s.id} className="bg-card rounded-2xl px-4 py-3 shadow-sm border border-border flex items-center gap-3">
              <Avatar initials={s.photo} />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-foreground">{s.name}</p>
                <p className="text-xs text-muted-foreground">{s.roll}</p>
              </div>
              <div className="flex gap-1.5">
                {(["present", "late", "absent"] as const).map(status => (
                  <button key={status} onClick={() => setMarked(m => ({ ...m, [s.id]: status }))} className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all active:scale-90 ${st === status ? (status === "present" ? "bg-emerald-500 text-white" : status === "late" ? "bg-amber-500 text-white" : "bg-red-500 text-white") : "bg-muted text-muted-foreground"}`}>
                    {status === "present" ? <CheckCircle size={17} /> : status === "late" ? <Clock size={17} /> : <XCircle size={17} />}
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </div>
      <div className="px-4 py-4 bg-card border-t border-border flex-shrink-0">
        <PrimaryBtn label={`Submit Attendance (${presentCount}/${students.length})`} onClick={() => setSubmitted(true)} icon={Send} />
      </div>
    </div>
  );
}

function TeacherHomeworkScreen({ onBack }: { onBack: () => void }) {
  const [tab, setTab] = useState<"active" | "create">("active");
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
            {homeworkList.map(h => (
              <div key={h.id} className="bg-card rounded-2xl p-4 shadow-sm border border-border">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h4 className="font-semibold text-foreground text-sm flex-1">{h.title}</h4>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full whitespace-nowrap ${h.status === "graded" ? "bg-blue-50 text-blue-700" : h.status === "submitted" ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"}`}>{h.status}</span>
                </div>
                <p className="text-xs text-muted-foreground mb-2">{h.class} · Due: {h.due}</p>
                <div className="mb-2">
                  <div className="flex justify-between text-[10px] mb-1"><span className="text-muted-foreground">Submissions</span><span className="font-bold text-primary">{h.submitted}/{h.total}</span></div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden"><div className="h-full bg-primary rounded-full" style={{ width: `${Math.round((h.submitted / h.total) * 100)}%` }} /></div>
                </div>
                <div className="flex gap-2">
                  <button className="flex-1 bg-secondary text-primary rounded-xl py-2 text-xs font-semibold">View Submissions</button>
                  {h.status !== "graded" && <button className="flex-1 border border-border rounded-xl py-2 text-xs font-semibold text-foreground">Grade</button>}
                </div>
              </div>
            ))}
          </div>
        )}
        {tab === "create" && (
          <div className="space-y-4">
            <div>
              <label className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest mb-2 block">Homework Title</label>
              <input placeholder="e.g. Surah Al-Baqarah – Verses 1–10" className="w-full bg-input-background rounded-2xl px-4 py-3.5 text-sm outline-none text-foreground placeholder:text-muted-foreground" />
            </div>
            <div>
              <label className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest mb-2 block">Select Class</label>
              <div className="bg-input-background rounded-2xl px-4 py-3.5 flex items-center gap-3"><BookOpen size={16} className="text-muted-foreground" /><span className="text-sm text-muted-foreground flex-1">Choose class</span><ChevronDown size={16} className="text-muted-foreground" /></div>
            </div>
            <div>
              <label className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest mb-2 block">Description</label>
              <textarea rows={4} placeholder="Detailed instructions..." className="w-full bg-input-background rounded-2xl px-4 py-3.5 text-sm outline-none text-foreground placeholder:text-muted-foreground resize-none" />
            </div>
            <div>
              <label className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest mb-2 block">Due Date</label>
              <div className="bg-input-background rounded-2xl px-4 py-3.5 flex items-center gap-3"><Calendar size={16} className="text-muted-foreground" /><input placeholder="DD/MM/YYYY" className="flex-1 bg-transparent outline-none text-sm placeholder:text-muted-foreground" /></div>
            </div>
            <div>
              <label className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest mb-2 block">Attach Files</label>
              <button className="w-full border-2 border-dashed border-border rounded-2xl py-6 flex items-center justify-center gap-2 text-muted-foreground"><UploadCloud size={20} /><span className="text-sm font-medium">Upload PDF or Image</span></button>
            </div>
            <PrimaryBtn label="Assign Homework" icon={Send} />
          </div>
        )}
      </div>
    </div>
  );
}

function LeaveRequestScreen({ onBack }: { onBack: () => void }) {
  const [type, setType] = useState("Sick Leave");
  const [submitted, setSubmitted] = useState(false);
  if (submitted) return (
    <div className="absolute inset-0 flex items-center justify-center bg-background px-6 text-center">
      <motion.div initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring" }} className="flex flex-col items-center gap-5">
        <div className="w-24 h-24 bg-amber-50 rounded-full flex items-center justify-center"><Clock size={52} className="text-amber-500" /></div>
        <div><h2 className="text-2xl font-bold text-foreground mb-2">Request Submitted</h2><p className="text-muted-foreground text-sm">Your leave request has been sent to the principal for approval. You'll be notified within 24 hours.</p></div>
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
          <div>
            <label className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest mb-2 block">From</label>
            <div className="bg-input-background rounded-2xl px-3 py-3 flex items-center gap-2"><Calendar size={15} className="text-muted-foreground" /><input placeholder="DD/MM/YYYY" className="flex-1 bg-transparent outline-none text-sm placeholder:text-muted-foreground" /></div>
          </div>
          <div>
            <label className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest mb-2 block">To</label>
            <div className="bg-input-background rounded-2xl px-3 py-3 flex items-center gap-2"><Calendar size={15} className="text-muted-foreground" /><input placeholder="DD/MM/YYYY" className="flex-1 bg-transparent outline-none text-sm placeholder:text-muted-foreground" /></div>
          </div>
        </div>
        <div>
          <label className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest mb-2 block">Reason</label>
          <textarea rows={4} placeholder="Explain your reason for leave..." className="w-full bg-input-background rounded-2xl px-4 py-3.5 text-sm outline-none text-foreground placeholder:text-muted-foreground resize-none" />
        </div>
        <div>
          <label className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest mb-2 block">Supporting Document (Optional)</label>
          <button className="w-full border-2 border-dashed border-border rounded-2xl py-5 flex items-center justify-center gap-2 text-muted-foreground"><Paperclip size={18} /><span className="text-sm font-medium">Attach Medical Certificate</span></button>
        </div>
        <div className="bg-amber-50 rounded-2xl p-3.5 flex gap-3">
          <AlertTriangle size={15} className="text-amber-600 flex-shrink-0 mt-0.5" />
          <p className="text-xs text-amber-700 font-medium leading-relaxed">Leave requests must be submitted at least 24 hours in advance unless it's an emergency. Principal Mufti Salman will review your request.</p>
        </div>
        <PrimaryBtn label="Submit Request" onClick={() => setSubmitted(true)} icon={Send} />
      </div>
    </div>
  );
}

// ─── PARENT/STUDENT SCREENS ──────────────────────────────────────────────────

function ParentDashboard({ onNav }: { onNav: (s: Screen) => void }) {
  const { t, language } = useLanguage();
  const s = students[0];
  return (
    <div className="absolute inset-0 flex flex-col bg-background">
      <div className="bg-primary px-4 pt-2 pb-8 flex-shrink-0">
        <div className="flex items-center justify-between mb-4">
          <span className="text-white font-bold text-sm">{language === "gu" ? "વાલી / વિદ્યાર્થી પોર્ટલ" : "My Child's Portal"}</span>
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
          {[[`${s.attendance}%`, "Attendance", "This month"], ["4/5", "Homework", "Submitted"], ["87%", "Last Exam", "July 2026"]].map(([v, k, sub]) => (
            <div key={k} className="bg-card rounded-2xl p-3 text-center border border-border shadow-sm">
              <p className="text-xl font-bold text-primary">{v}</p>
              <p className="text-[10px] text-foreground font-semibold mt-0.5">{t(k)}</p>
              <p className="text-[10px] text-muted-foreground">{t(sub)}</p>
            </div>
          ))}
        </div>
        {/* Today Alert */}
        <div className="bg-secondary border border-primary/20 rounded-2xl p-4 flex items-start gap-3">
          <div className="w-9 h-9 bg-primary rounded-xl flex items-center justify-center flex-shrink-0"><CheckCircle size={17} className="text-white" /></div>
          <div>
            <p className="font-semibold text-primary text-sm">{t("Present Today ✓")}</p>
            <p className="text-xs text-primary/70 mt-0.5">{t("Marked present for Morning Shift at 7:05 AM")}</p>
          </div>
        </div>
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
            { label: "Question Progress", icon: CheckCircle, s: "question_progress" as Screen, desc: "Syllabus Evaluation" },
            { label: "Fee Status", icon: FileText, s: "student_fees" as Screen, desc: "Invoices & Receipts" },
            { label: "Attendance", icon: CheckSquare, s: "parent_attendance" as Screen, desc: "View full record" },
            { label: "Results", icon: Award, s: "marksheet" as Screen, desc: "Digital marksheet" },
            { label: "Homework", icon: BookOpen, s: "homework" as Screen, desc: "Pending tasks" },
            { label: "Timetable", icon: Clock, s: "timetable" as Screen, desc: "Class schedule" },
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
  const s = students[0];
  const days = [{ date: "04 Aug", d: "Mon", s: "present" }, { date: "03 Aug", d: "Sun", s: "holiday" }, { date: "02 Aug", d: "Sat", s: "present" }, { date: "01 Aug", d: "Fri", s: "absent" }, { date: "31 Jul", d: "Thu", s: "present" }, { date: "30 Jul", d: "Wed", s: "present" }, { date: "29 Jul", d: "Tue", s: "late" }];
  return (
    <div className="absolute inset-0 flex flex-col bg-background">
      <AppBar title="Attendance Record" onBack={onBack} />
      <div className="flex-1 overflow-y-auto px-4 pt-4 pb-6 space-y-4">
        <div className="bg-card rounded-2xl p-4 shadow-sm border border-border flex items-center gap-4">
          <div className="relative w-24 h-24 flex-shrink-0">
            <PieChart width={96} height={96}>
              <Pie data={[{ value: s.attendance }, { value: 100 - s.attendance }]} cx={44} cy={44} innerRadius={28} outerRadius={44} dataKey="value" strokeWidth={0}>
                <Cell fill="#0D6B4E" /><Cell fill="#EEF1EC" />
              </Pie>
            </PieChart>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-base font-black text-primary">{s.attendance}%</span>
              <span className="text-[8px] text-muted-foreground">Present</span>
            </div>
          </div>
          <div className="flex-1 space-y-2">
            {[["Present Days", "32", "text-emerald-600"], ["Absent Days", "4", "text-red-500"], ["Late", "1", "text-amber-600"], ["Holidays", "3", "text-blue-600"]].map(([l, v, c]) => (
              <div key={l} className="flex justify-between items-center">
                <span className="text-xs text-muted-foreground">{l}</span>
                <span className={`text-sm font-bold ${c}`}>{v}</span>
              </div>
            ))}
          </div>
        </div>
        <div>
          <SectionHeader title="Recent Attendance" />
          <div className="space-y-2">
            {days.map((d, i) => (
              <div key={i} className="bg-card rounded-xl px-4 py-3 flex items-center gap-3 border border-border">
                <div className="w-10 text-center">
                  <p className="text-xs font-bold text-foreground">{d.date.split(" ")[0]}</p>
                  <p className="text-[10px] text-muted-foreground">{d.date.split(" ")[1]}</p>
                </div>
                <div className="w-px h-8 bg-border" />
                <span className="text-xs text-muted-foreground flex-1">{d.d}</span>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full capitalize ${d.s === "present" ? "bg-emerald-50 text-emerald-700" : d.s === "absent" ? "bg-red-50 text-red-600" : d.s === "late" ? "bg-amber-50 text-amber-700" : "bg-blue-50 text-blue-700"}`}>{d.s}</span>
              </div>
            ))}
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

function SettingsScreen({ onBack, onLogout, darkMode, setDarkMode }: { onBack: () => void; onLogout: () => void; darkMode: boolean; setDarkMode: (v: boolean) => void }) {
  const { language, setLanguage, t } = useLanguage();
  const [langModalOpen, setLangModalOpen] = useState(false);

  const groups = [
    { label: t("account"), items: [
      { icon: User, label: t("editProfile"), right: <ChevronRight size={16} className="text-muted-foreground" /> },
      { icon: Lock, label: t("changePassword"), right: <ChevronRight size={16} className="text-muted-foreground" /> },
      { icon: Phone, label: t("updatePhone"), right: <ChevronRight size={16} className="text-muted-foreground" /> }
    ]},
    { label: t("preferences"), items: [
      { icon: darkMode ? Moon : Sun, label: t("darkMode"), right: <Toggle on={darkMode} onToggle={() => setDarkMode(!darkMode)} /> },
      { icon: Bell, label: t("pushNotifications"), right: <Toggle on={true} onToggle={() => {}} /> },
      { icon: MessageCircle, label: t("smsAlerts"), right: <Toggle on={false} onToggle={() => {}} /> },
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
      { icon: Shield, label: t("privacySecurity"), right: <ChevronRight size={16} className="text-muted-foreground" /> },
      { icon: Info, label: t("aboutMarkaz"), right: <span className="text-xs text-muted-foreground">v2.0</span> },
      { icon: Star, label: t("rateApp"), right: <ChevronRight size={16} className="text-muted-foreground" /> }
    ]},
  ];
  return (
    <div className="absolute inset-0 flex flex-col bg-background">
      <AppBar title={t("settings")} onBack={onBack} />
      <div className="flex-1 overflow-y-auto pb-6">
        <div className="px-4 py-5">
          <div className="bg-card rounded-2xl p-4 border border-border flex items-center gap-4">
            <div className="w-14 h-14 bg-primary rounded-2xl flex items-center justify-center flex-shrink-0"><span className="text-xl font-bold text-white">MS</span></div>
            <div className="flex-1">
              <p className="font-bold text-foreground">Mufti Salman</p>
              <p className="text-xs text-muted-foreground">Principal · Administrator</p>
              <p className="text-xs text-primary font-semibold mt-0.5">mufti.salman@markaz.digital</p>
            </div>
            <button className="p-2 rounded-full bg-muted"><Edit2 size={16} className="text-muted-foreground" /></button>
          </div>
        </div>
        {groups.map(g => (
          <div key={g.label} className="px-4 mb-5">
            <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-2 px-1">{g.label}</p>
            <div className="bg-card rounded-2xl border border-border overflow-hidden">
              {g.items.map((item, i, arr) => (
                <div key={item.label} className={`flex items-center gap-3 px-4 py-3.5 ${i < arr.length - 1 ? "border-b border-border/50" : ""}`}>
                  <div className="w-8 h-8 bg-secondary rounded-xl flex items-center justify-center flex-shrink-0"><item.icon size={16} className="text-primary" /></div>
                  <span className="text-sm font-medium text-foreground flex-1">{item.label}</span>
                  {item.right}
                </div>
              ))}
            </div>
          </div>
        ))}
        <div className="px-4">
          <button onClick={onLogout} className="w-full border border-red-200 bg-red-50 rounded-2xl py-3.5 text-sm font-semibold text-red-600 flex items-center justify-center gap-2"><LogOut size={16} />{t("signOut")}</button>
          <p className="text-center text-[10px] text-muted-foreground mt-4">Markaz Digital v2.0 · Made with ♡ for Islamic Education<br />Powered by Supabase · Flutter Material 3</p>
        </div>
      </div>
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
          {[["Name", "Markaz Digital Madrasa"], ["Principal", "Mufti Salman"], ["City", "New Delhi, India"], ["Established", "2010"], ["Students", "~350"], ["Teachers", "10"]].map(([k, v]) => (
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
          <h3 className="text-lg font-bold">Maktabah Markaz Digital</h3>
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
          The book has been issued to <strong>{selectedBorrower}</strong>. Due return date set to <strong>{dueDate}</strong>.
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

        <FormGroup label="Select Borrower (Student or Teacher)">
          <select value={selectedBorrower} onChange={e => setSelectedBorrower(e.target.value)} className="w-full bg-card border border-border rounded-xl px-3 py-2.5 text-sm font-medium text-foreground outline-none focus:border-primary">
            <optgroup label="Students">
              {students.map(s => <option key={s.id} value={s.name}>{s.name} ({s.roll})</option>)}
            </optgroup>
            <optgroup label="Teachers">
              {teachers.map(t => <option key={t.id} value={t.name}>{t.name} (Teacher)</option>)}
            </optgroup>
          </select>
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
                <button className="px-4 border border-border text-foreground text-xs font-semibold py-2.5 rounded-xl active:scale-95 transition-transform">
                  Renew
                </button>
              </div>
            </div>
          ))
        )}
      </div>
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
          <select className="w-full bg-card border border-border rounded-xl px-3 py-2.5 text-sm font-medium text-foreground outline-none focus:border-primary">
            <option>Quran & Tafseer</option>
            <option>Hadith</option>
            <option>Fiqh</option>
            <option>Seerah</option>
            <option>Arabic Language</option>
            <option>General Islamic Literature</option>
          </select>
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
  role = "teacher"
}: {
  onBack: () => void;
  onNav: (s: Screen) => void;
  role?: Role;
}) {
  const { t, language } = useLanguage();
  const [data, setData] = useState<StudentHifzKaifiyat[]>(initialHifzKaifiyatData);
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
      sabakAtkan: newSabakAtkan,
      sabkiPortion: newSabkiPortion,
      sabkiRating: ratingMap[newSabkiStars] || "Jayyid Jiddan",
      sabkiStars: newSabkiStars,
      sabkiMistakes: newSabkiMistakes,
      daurPortion: newDaurPortion,
      daurRating: ratingMap[newDaurStars] || "Mumtaz",
      daurStars: newDaurStars,
      daurMistakes: newDaurMistakes,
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
                              <span className="text-[9px] text-muted-foreground">{entry.sabakLines}L • {entry.sabakMistakes}M • {entry.sabakAtkan}A</span>
                            </div>
                          </td>
                          <td className="p-2.5">
                            <p className="font-semibold text-foreground text-[11px] truncate max-w-[130px]">{entry.sabkiPortion}</p>
                            <div className="flex items-center gap-1.5 mt-0.5">
                              <span className="text-[9px] bg-amber-100 text-amber-800 font-bold px-1.5 py-0.5 rounded">
                                {entry.sabkiRating} ({entry.sabkiStars}★)
                              </span>
                              <span className="text-[9px] text-muted-foreground">{entry.sabkiMistakes}M</span>
                            </div>
                          </td>
                          <td className="p-2.5">
                            <p className="font-semibold text-foreground text-[11px] truncate max-w-[130px]">{entry.daurPortion}</p>
                            <div className="flex items-center gap-1.5 mt-0.5">
                              <span className="text-[9px] bg-purple-100 text-purple-800 font-bold px-1.5 py-0.5 rounded">
                                {entry.daurRating} ({entry.daurStars}★)
                              </span>
                              <span className="text-[9px] text-muted-foreground">{entry.daurMistakes}M</span>
                            </div>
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

              <PrimaryBtn label={language === "gu" ? "ડાયરીમાં સાચવો" : "Save to Diary"} onClick={() => {}} icon={CheckCircle} />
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
                  <p className="text-[10px] text-muted-foreground">Markaz Digital · Madrasa Board</p>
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
                  <h4 className="font-black text-sm text-foreground mt-0.5">MARKAZ DIGITAL MADRASA</h4>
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

function FeeDashboardScreen({ onNav, onBack }: { onNav: (s: Screen) => void; onBack: () => void }) {
  const totalAmount = feeRecordsData.reduce((acc, f) => acc + f.amount, 0);
  const collected = feeRecordsData.filter(f => f.status === "Paid").reduce((acc, f) => acc + f.amount, 0);
  const pending = feeRecordsData.filter(f => f.status === "Pending").reduce((acc, f) => acc + f.amount, 0);
  const overdue = feeRecordsData.filter(f => f.status === "Overdue").reduce((acc, f) => acc + f.amount, 0);

  return (
    <div className="absolute inset-0 flex flex-col bg-background">
      <AppBar title="Fee Management" onBack={onBack} right={
        <button onClick={() => onNav("collect_fee")} className="p-1.5 rounded-full bg-primary/10 text-primary active:scale-90"><Plus size={18} /></button>
      } />

      <div className="flex-1 overflow-y-auto px-4 pt-3 pb-24 space-y-4">
        {/* Banner */}
        <div className="bg-primary rounded-2xl p-4 text-white shadow-md relative overflow-hidden">
          <div className="flex justify-between items-center mb-1">
            <span className="text-xs text-white/70 font-medium">August 2026 Collection</span>
            <span className="bg-white/20 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">Monthly Fees</span>
          </div>
          <h2 className="text-2xl font-black text-amber-300">₹{collected.toLocaleString()}</h2>
          <p className="text-xs text-white/70 mt-0.5">Collected out of ₹{totalAmount.toLocaleString()} Expected</p>

          <div className="mt-3">
            <div className="w-full bg-white/20 rounded-full h-2 overflow-hidden">
              <div className="bg-amber-400 h-full rounded-full" style={{ width: `${Math.round(collected / totalAmount * 100)}%` }} />
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-3 gap-2.5">
          <div className="bg-card rounded-2xl p-3 text-center border border-border shadow-sm">
            <p className="text-lg font-black text-emerald-600">₹{collected}</p>
            <p className="text-[10px] font-bold text-foreground">Collected</p>
            <p className="text-[9px] text-muted-foreground">3 Paid</p>
          </div>
          <div className="bg-card rounded-2xl p-3 text-center border border-border shadow-sm">
            <p className="text-lg font-black text-amber-600">₹{pending}</p>
            <p className="text-[10px] font-bold text-foreground">Pending</p>
            <p className="text-[9px] text-muted-foreground">2 Due</p>
          </div>
          <div className="bg-card rounded-2xl p-3 text-center border border-border shadow-sm">
            <p className="text-lg font-black text-rose-600">₹{overdue}</p>
            <p className="text-[10px] font-bold text-foreground">Overdue</p>
            <p className="text-[9px] text-muted-foreground">2 Defaulters</p>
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
            {feeRecordsData.filter(f => f.status === "Paid").map(f => (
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

function CollectFeeScreen({ onBack }: { onBack: () => void }) {
  const [selectedStudent, setSelectedStudent] = useState(students[0].name);
  const [amount, setAmount] = useState("1200");
  const [month, setMonth] = useState("August 2026");
  const [method, setMethod] = useState("Cash");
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
        <h2 className="text-xl font-bold text-foreground">Fee Payment Recorded!</h2>
        <div className="bg-card rounded-2xl p-4 border border-border w-full text-left space-y-2 text-xs">
          <div className="flex justify-between border-b border-border/50 pb-2">
            <span className="text-muted-foreground">Receipt No:</span>
            <span className="font-mono font-bold text-foreground">REC-9945</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Student Name:</span>
            <span className="font-bold text-foreground">{selectedStudent}</span>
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
      <AppBar title="Record Fee Payment" onBack={onBack} />
      <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-4 space-y-4">
        <FormGroup label="Select Student">
          <select value={selectedStudent} onChange={e => setSelectedStudent(e.target.value)} className="w-full bg-card border border-border rounded-xl px-3 py-2.5 text-sm font-medium text-foreground outline-none focus:border-primary">
            {students.map(s => (
              <option key={s.id} value={s.name}>{s.name} ({s.roll} - {s.class})</option>
            ))}
          </select>
        </FormGroup>

        <FormGroup label="Fee Month">
          <select value={month} onChange={e => setMonth(e.target.value)} className="w-full bg-card border border-border rounded-xl px-3 py-2.5 text-sm font-medium text-foreground outline-none focus:border-primary">
            <option>August 2026</option>
            <option>September 2026</option>
            <option>October 2026</option>
          </select>
        </FormGroup>

        <FormGroup label="Fee Amount (₹)">
          <input type="number" value={amount} onChange={e => setAmount(e.target.value)} required className="w-full bg-card border border-border rounded-xl px-3 py-2.5 text-sm font-medium text-foreground outline-none focus:border-primary" />
        </FormGroup>

        <FormGroup label="Payment Method">
          <div className="grid grid-cols-3 gap-2">
            {["Cash", "UPI / PhonePe", "Bank Transfer"].map(m => (
              <button type="button" key={m} onClick={() => setMethod(m)} className={`p-2.5 rounded-xl text-xs font-bold border transition-all ${method === m ? "bg-primary text-white border-primary" : "bg-card text-foreground border-border"}`}>
                {m}
              </button>
            ))}
          </div>
        </FormGroup>

        <div className="pt-4">
          <PrimaryBtn label="Record Payment & Issue Receipt" type="submit" icon={CheckCircle} />
        </div>
      </form>
    </div>
  );
}

function StudentFeesScreen({ onBack }: { onBack: () => void }) {
  const [filter, setFilter] = useState("All");
  const [sentReminderId, setSentReminderId] = useState<number | null>(null);

  const filtered = feeRecordsData.filter(f => filter === "All" || f.status === filter);

  const handleReminder = (id: number) => {
    setSentReminderId(id);
    setTimeout(() => setSentReminderId(null), 1500);
  };

  return (
    <div className="absolute inset-0 flex flex-col bg-background">
      <AppBar title="Student Fee Records" onBack={onBack} />
      <div className="flex gap-2 p-4 bg-background border-b border-border flex-shrink-0">
        {["All", "Paid", "Pending", "Overdue"].map(f => (
          <Chip key={f} label={f} active={filter === f} onClick={() => setFilter(f)} />
        ))}
      </div>
      <div className="flex-1 overflow-y-auto p-4 space-y-3 pb-20">
        {filtered.map(f => (
          <div key={f.id} className="bg-card rounded-2xl p-4 border border-border shadow-sm space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-bold text-foreground text-sm">{f.name}</h4>
                <p className="text-xs text-muted-foreground">{f.roll} • {f.class}</p>
              </div>
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${f.status === "Paid" ? "bg-emerald-100 text-emerald-700" : f.status === "Pending" ? "bg-amber-100 text-amber-700" : "bg-rose-100 text-rose-700"}`}>
                {f.status}
              </span>
            </div>

            <div className="flex items-center justify-between text-xs py-2 border-t border-b border-border/40">
              <span className="text-muted-foreground">August 2026 Fee:</span>
              <strong className="text-foreground">₹{f.amount}</strong>
            </div>

            <div className="flex items-center justify-between">
              {f.status === "Paid" ? (
                <span className="text-[10px] font-mono text-muted-foreground">Receipt: {f.receiptNo}</span>
              ) : (
                <button onClick={() => handleReminder(f.id)} className="bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200 text-xs font-semibold px-3 py-1.5 rounded-xl active:scale-95 transition-transform flex items-center gap-1.5">
                  <Send size={13} /> {sentReminderId === f.id ? "WhatsApp Sent!" : "Send Reminder"}
                </button>
              )}

              {f.status === "Paid" && (
                <button className="text-xs text-primary font-semibold flex items-center gap-1">
                  <Printer size={13} /> View Receipt
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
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
    ["Exam Dashboard", "exam_dashboard"], ["Question Progress", "question_progress"], ["Academic Calendar", "academic_calendar"], ["Marks Entry", "marks_entry"], ["Marksheet", "marksheet"],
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
    ["Teacher Dashboard", "teacher_dashboard"], ["Hifz 3-Term Kaifiyat", "hifz_kaifiyat"], ["Academic Calendar", "academic_calendar"], ["Question Progress", "question_progress"], ["Mark Attendance", "teacher_attendance"],
    ["Homework", "teacher_homework"], ["Leave Request", "leave_request"],
    ["— PARENT —", null],
    ["Parent Dashboard", "parent_dashboard"], ["Hifz 3-Term Kaifiyat", "hifz_kaifiyat"], ["Academic Calendar", "academic_calendar"], ["Question Progress", "question_progress"], ["My Attendance", "parent_attendance"],
    ["Progress Analytics", "progress_analytics"], ["Timetable", "timetable"],
    ["— UTILITY —", null],
    ["Notifications", "notifications"], ["Settings", "settings"],
    ["Skeleton Loading", "loading_skeleton"], ["Error State", "error_state"],
  ];

  return (
    <div className="size-full flex items-start justify-center gap-6 bg-[#F0EDE8] dark:bg-gray-900 p-6 overflow-auto" style={{ fontFamily: language === "gu" ? "'Noto Sans Gujarati', 'Poppins', sans-serif" : "'Poppins', sans-serif" }}>
      <GujaratiDomObserver />
      {/* Phone */}
      <div id="phone-screen-container" key={language} className="relative w-[390px] h-[844px] bg-background rounded-[48px] shadow-2xl overflow-hidden border-[6px] border-gray-800 dark:border-gray-700 flex-shrink-0 my-auto">
        <StatusBar light={["splash", "welcome"].includes(screen) || screen.includes("qr_scan")} />
        <div className="absolute inset-0 pt-10">
          <AnimatePresence mode="wait">
            <motion.div key={screen} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.12 }} className="absolute inset-0">
              {screen === "splash" && <SplashScreen onDone={() => setScreen("onboarding")} />}
              {screen === "onboarding" && <OnboardingScreen onDone={() => setScreen("welcome")} />}
              {screen === "welcome" && <WelcomeScreen onLogin={() => setScreen("login")} onRole={setRole} />}
              {screen === "login" && <LoginScreen role={role} onSuccess={() => { setHistory([]); setScreen(dash()); }} onBack={() => setScreen("welcome")} onForgot={() => go("forgot_password")} />}
              {screen === "forgot_password" && <ForgotPasswordScreen onBack={back} onNext={() => go("otp_verify")} />}
              {screen === "otp_verify" && <OTPScreen onBack={back} onSuccess={() => go("reset_success")} />}
              {screen === "reset_success" && <ResetSuccessScreen onDone={() => setScreen("welcome")} />}
              {screen === "admin_dashboard" && <AdminDashboard onNav={go} onDrawer={() => setDrawer(true)} />}
              {screen === "student_list" && <StudentListScreen onNav={go} onBack={back} />}
              {screen === "add_student" && <AddStudentScreen onBack={back} />}
              {screen === "edit_student" && <AddStudentScreen onBack={back} />}
              {screen === "student_profile" && <StudentProfileScreen onBack={back} onNav={go} />}
              {screen === "teacher_list" && <TeacherListScreen onNav={go} onBack={back} />}
              {screen === "add_teacher" && <AddStudentScreen onBack={back} />}
              {screen === "teacher_profile" && (
                <div className="absolute inset-0 flex flex-col bg-background">
                  <div className="bg-primary px-4 pt-2 pb-8">
                    <div className="flex items-center justify-between mb-4"><button onClick={back} className="p-2 rounded-full bg-white/10 active:scale-90"><ChevronLeft size={20} className="text-white" /></button><span className="text-white font-semibold">Teacher Profile</span><button className="p-2 rounded-full bg-white/10"><Edit2 size={17} className="text-white" /></button></div>
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center border-2 border-white/30"><span className="text-2xl font-bold text-white">QS</span></div>
                      <div><h2 className="text-white text-xl font-bold">{teachers[0].name}</h2><p className="text-white/60 text-xs">{teachers[0].subject}</p><p className="text-white/40 text-xs mt-0.5">{teachers[0].experience} · {teachers[0].shift}</p></div>
                    </div>
                  </div>
                  <div className="flex-1 overflow-y-auto px-4 pt-4 pb-6 space-y-4">
                    <div className="grid grid-cols-3 gap-3">{[["Attend.", `${teachers[0].attendance}%`], ["Classes", "2 Daily"], ["Students", "80"]].map(([k, v]) => <div key={k} className="bg-card rounded-2xl p-3 text-center border border-border shadow-sm"><p className="text-xl font-bold text-primary">{v}</p><p className="text-[10px] text-muted-foreground">{k}</p></div>)}</div>
                    <div className="bg-card rounded-2xl p-4 border border-border shadow-sm space-y-3">{[["Phone", teachers[0].phone], ["Subject", teachers[0].subject], ["Class", teachers[0].class], ["Shift", teachers[0].shift], ["Salary", teachers[0].salary], ["Join Date", "01 Jan 2018"]].map(([k, v]) => <div key={k} className="flex justify-between py-2 border-b border-border/50 last:border-0"><span className="text-xs text-muted-foreground">{k}</span><span className="text-xs font-semibold text-foreground">{v}</span></div>)}</div>
                    <div className="flex gap-2"><button className="flex-1 bg-secondary text-primary rounded-2xl py-3 text-sm font-semibold flex items-center justify-center gap-2"><Phone size={15} />Call</button><button className="flex-1 border border-border bg-card rounded-2xl py-3 text-sm font-semibold flex items-center justify-center gap-2"><MessageCircle size={15} />Message</button></div>
                  </div>
                </div>
              )}
              {screen === "class_management" && <ClassManagementScreen onBack={back} />}
              {screen === "batch_management" && <ClassManagementScreen onBack={back} />}
              {screen === "attendance_dashboard" && <AttendanceDashboard onNav={go} onBack={back} />}
              {screen === "student_attendance" && <TeacherAttendanceScreen onBack={back} />}
              {screen === "teacher_attendance_admin" && <TeacherAttendanceScreen onBack={back} />}
              {screen === "qr_generator" && <QRGeneratorScreen onBack={back} onScanSuccess={() => go("qr_success")} />}
              {screen === "qr_scan" && <QRScanScreen onBack={back} onSuccess={() => go("qr_success")} onError={() => go("qr_error")} />}
              {screen === "qr_success" && <QRSuccessScreen onBack={() => setScreen(dash())} />}
              {screen === "qr_error" && <QRErrorScreen onBack={back} onRetry={() => go("qr_scan")} />}
              {screen === "exam_dashboard" && <ExamDashboard onNav={go} onBack={back} />}
              {screen === "create_exam" && <AddStudentScreen onBack={back} />}
              {screen === "subject_management" && <ClassManagementScreen onBack={back} />}
              {screen === "marks_entry" && <MarksEntryScreen onBack={back} onNav={go} />}
              {screen === "marksheet" && <MarksheetScreen onBack={back} onNav={go} />}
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
              {screen === "hifz_kaifiyat" && <HifzKaifiyatScreen onBack={back} onNav={go} role={role} />}
              {screen === "fee_dashboard" && <FeeDashboardScreen onNav={go} onBack={back} />}
              {screen === "collect_fee" && <CollectFeeScreen onBack={back} />}
              {screen === "student_fees" && <StudentFeesScreen onBack={back} />}
              {screen === "question_progress" && <QuestionProgressScreen onBack={back} onNav={go} />}
              {screen === "academic_calendar" && <AcademicCalendarScreen onBack={back} onNav={go} />}
              {screen === "teacher_dashboard" && <TeacherDashboard onNav={go} />}
              {screen === "teacher_attendance" && <TeacherAttendanceScreen onBack={back} />}
              {screen === "teacher_homework" && <TeacherHomeworkScreen onBack={back} />}
              {screen === "homework_detail" && <TeacherHomeworkScreen onBack={back} />}
              {screen === "leave_request" && <LeaveRequestScreen onBack={back} />}
              {screen === "teacher_profile_screen" && <SettingsScreen onBack={back} onLogout={() => { setRole(null); setScreen("welcome"); }} darkMode={darkMode} setDarkMode={setDarkMode} />}
              {screen === "parent_dashboard" && <ParentDashboard onNav={go} />}
              {screen === "parent_attendance" && <ParentAttendanceScreen onBack={back} />}
              {screen === "homework" && <TeacherHomeworkScreen onBack={back} />}
              {screen === "homework_detail_parent" && <TeacherHomeworkScreen onBack={back} />}
              {screen === "timetable" && <TimetableScreen onBack={back} />}
              {screen === "progress_analytics" && <ProgressAnalyticsScreen onBack={back} />}
              {screen === "student_profile_parent" && <StudentProfileScreen onBack={back} onNav={go} />}
              {screen === "settings" && <SettingsScreen onBack={back} onLogout={() => { setRole(null); setScreen("welcome"); }} darkMode={darkMode} setDarkMode={setDarkMode} />}
              {screen === "profile" && <SettingsScreen onBack={back} onLogout={() => { setRole(null); setScreen("welcome"); }} darkMode={darkMode} setDarkMode={setDarkMode} />}
              {screen === "notifications" && <NotificationsScreen onBack={back} />}
              {screen === "loading_skeleton" && <SkeletonListScreen onBack={back} title="Loading..." />}
              {screen === "error_state" && <ErrorStateScreen onBack={back} onRetry={() => setScreen("admin_dashboard")} />}
            </motion.div>
          </AnimatePresence>
        </div>
        {(role === "admin" || role === "principal") && <NavDrawer open={drawer} onClose={() => setDrawer(false)} onNav={go} role={role} />}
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
              if (["login", "forgot_password", "otp_verify", "library_dashboard", "library_books", "issue_book", "return_book", "borrowers_list", "add_book", "fee_dashboard", "collect_fee", "student_fees", "admin_quran_progress", "question_progress", "academic_calendar"].includes(s) && !role) setRole("admin");
              if (["teacher_dashboard", "teacher_attendance", "teacher_homework", "leave_request", "quran_sabak_entry", "today_quran_teacher"].includes(s)) setRole("teacher");
              if (["parent_dashboard", "parent_attendance", "progress_analytics", "student_profile_parent", "homework_detail_parent", "quran_progress"].includes(s)) setRole("parent");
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
  );
}

