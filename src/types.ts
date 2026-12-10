export type Lang = 'bn' | 'en';

export interface BiText {
  bn: string;
  en: string;
}

export type CourseCategory = 'all' | 'ai-content' | 'marketing-live' | 'coding-automation' | 'bundle';

export type ArtworkVariant =
  | 'ai-animation'
  | 'digital-marketing'
  | 'fb-monetization'
  | 'yt-monetization'
  | 'live-streaming'
  | 'cartoon-2d3d'
  | 'us-copyright'
  | 'web-coding'
  | 'game-dev'
  | 'n8n-automation'
  | 'master-bundle';

export interface CourseModuleClass {
  classCode: string;
  title: BiText;
  isBonus?: boolean;
  topics: BiText[];
}

export interface Course {
  id: string;
  slug: string;
  category: Exclude<CourseCategory, 'all'>;
  artwork: ArtworkVariant;
  badge: BiText;
  title: BiText;
  subtitle: BiText;
  instructor: BiText;
  instructorRole: BiText;
  price: number;
  originalPrice: number;
  enrolledCount: number;
  rating: number;
  duration: BiText;
  totalClasses: BiText;
  deliveryMode: 'online' | 'hybrid' | 'bundle';
  batchSchedule: BiText;
  highlights: BiText[];
  pdfOutlineUrl?: string;
  modules: CourseModuleClass[];
  featured?: boolean;
}

export interface Coupon {
  id: string;
  code: string;
  occasion: BiText;
  type: 'percent' | 'fixed';
  value: number;
  minAmount?: number;
  active: boolean;
}

export interface EnrollmentOrder {
  id: string;
  orderCode: string;
  studentSid: string;
  fullName: string;
  batchNo: string;
  phone: string;
  whatsapp: string;
  email: string;
  address: string;
  facebookUrl: string;
  courseIds: string[];
  subtotal: number;
  couponCode?: string;
  discount: number;
  total: number;
  paymentMethod: 'bKash' | 'Nagad' | 'Rocket' | 'MerchantGateway';
  senderNumber: string;
  trxId: string;
  status: 'pending' | 'approved' | 'rejected';
  syncedToGoogleSheet: boolean;
  createdAt: string;
}

export interface ExamMark {
  examId: string;
  examTitle: string;
  courseId: string;
  score: number;
  totalQuestions: number;
  completedAt: string;
}

export interface StudentAccount {
  id: string;
  sid: string;
  fullName: string;
  batchNo: string;
  phone: string;
  whatsapp: string;
  email: string;
  address: string;
  facebookUrl: string;
  password: string;
  approvedCourseIds: string[];
  marks: ExamMark[];
  certificateIssued?: boolean;
  createdAt: string;
}

export interface LiveChatItem {
  id: string;
  senderName: string;
  senderRole: 'student' | 'mentor';
  message: string;
  timestamp: string;
}

export interface LiveClassroomState {
  isLive: boolean;
  title: BiText;
  batchLabel: BiText;
  scheduleText: BiText;
  meetUrl: string;
  mentorName: BiText;
  announcement: BiText;
  chatMessages: LiveChatItem[];
}

export interface RecordedLesson {
  id: string;
  courseId: string;
  moduleNumber: string;
  title: BiText;
  duration: string;
  videoUrl: string;
  resourcesNote?: BiText;
}

export interface PublicVideoItem {
  id: string;
  title: BiText;
  studentOrTopic: BiText;
  metricBadge: BiText;
  youtubeUrl: string;
  thumbnailUrl?: string;
  category: 'success' | 'demo';
}

export interface NoticeItem {
  id: string;
  title: BiText;
  detail: BiText;
  date: string;
  important?: boolean;
}

export interface MCQQuestion {
  question: string;
  options: [string, string, string, string];
  correctIndex: number;
}

export interface MCQExam {
  id: string;
  courseId: string;
  title: string;
  durationMinutes: number;
  questions: MCQQuestion[];
}

export interface FreeClassBooking {
  id: string;
  fullName: string;
  phone: string;
  preferredTrack: string;
  mode: 'offline' | 'online';
  createdAt: string;
}

export interface SiteSettings {
  promoBanner: BiText;
  promoCouponHighlight: string;
  batchStatusNote: BiText;
  contactPhone: string;
  itInfoPhone: string;
  whatsappNumber: string;
  whatsappGroupUrl: string;
  incomeProofDriveUrl: string;
  contactEmail: string;
  websiteDomain: string;
  bkashNagadNumber: string;
  rocketNumber: string;
  paymentNumber: string;
  facebookPageUrl: string;
  youtubeChannelUrl: string;
  merchantGatewayEnabled: boolean;
  merchantGatewayLabel: string;
  googleFormWebhookUrl: string;
  supabaseUrl: string;
  supabaseAnonKey: string;
  stats: {
    students2026: string;
    totalModules: string;
    monthlyBatches: string;
    incomeTarget: string;
  };
}

export interface PlatformState {
  settings: SiteSettings;
  courses: Course[];
  coupons: Coupon[];
  students: StudentAccount[];
  orders: EnrollmentOrder[];
  liveClassroom: LiveClassroomState;
  recordedLessons: RecordedLesson[];
  publicVideos: PublicVideoItem[];
  notices: NoticeItem[];
  exams: MCQExam[];
  freeBookings: FreeClassBooking[];
  adminPin: string;
}

export type ActivePage =
  | 'home'
  | 'courses'
  | 'about'
  | 'success'
  | 'demo'
  | 'notices'
  | 'contact'
  | 'portal'
  | 'admin';
