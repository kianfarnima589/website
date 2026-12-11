import {
  BadgeCheck,
  BellRing,
  FileCheck,
  Forward,
  ListChecks,
  ScrollText,
  ShieldCheck,
  type LucideIcon,
} from 'lucide-react'

export const navItems = [
  { href: '#employees', label: 'کارمندها' },
  { href: '#how-it-works', label: 'نحوه کار' },
  { href: '#control', label: 'کنترل و امنیت' },
  { href: '#pricing', label: 'قیمت‌ها' },
  { href: '#faq', label: 'پرسش‌ها' },
] as const

export interface HowItWorksStep {
  label: string
  title: string
  description: string
  icon: LucideIcon
}

export const howItWorksSteps: HowItWorksStep[] = [
  {
    label: 'گام ۱',
    title: 'نقش را استخدام کنید',
    description:
      'منشی پیام، حسابدار پیامکی یا پیگیر سفارش را انتخاب کنید. پیشکار از روی چند پست محصول یا عکس لیست قیمت، کاتالوگ شما را می‌سازد.',
    icon: ListChecks,
  },
  {
    label: 'گام ۲',
    title: 'با فوروارد وصل کنید',
    description:
      'پیام مشتری، پیامک بانک یا عکس سفارش را به کارمند فوروارد کنید. کار با همین فوروارد شروع می‌شود و نیازی به تنظیمات فنی نیست.',
    icon: Forward,
  },
  {
    label: 'گام ۳',
    title: 'با یک دکمه تأیید کنید',
    description:
      'هر پیش‌نویس را با دکمه تأیید، ویرایش یا رد کنید. کارهای حساس فقط با تأیید شما انجام می‌شوند.',
    icon: BadgeCheck,
  },
]

export type EmployeePhase = 1 | 2 | 3

export const employeePhaseLabels: Record<EmployeePhase, string> = {
  1: 'آماده برای استخدام',
  2: 'مرحله ۲',
  3: 'مرحله ۳',
}

export interface Employee {
  name: string
  task: string
  connection: string
  result: string
  phase: EmployeePhase
  avatar: string
}

const avatarPath = (index: number) => `/iranian-characters/character-${String(index).padStart(2, '0')}.webp`

export const employees: Employee[] = [
  {
    name: 'منشی پیام',
    task: 'پاسخ به پرسش قیمت و موجودی از روی کاتالوگ شما، از جمله پیام‌های صوتی مشتری.',
    connection: 'فوروارد متن و صوت',
    result: 'پرسشی که بدون دخالت شما پاسخ داده شد',
    phase: 1,
    avatar: avatarPath(1),
  },
  {
    name: 'حسابدار پیامکی',
    task: 'ثبت واریز و برداشت از پیامک بانک، تطبیق با سفارش‌ها و جلوگیری از ثبت تکراری.',
    connection: 'فوروارد پیامک بانک',
    result: 'تراکنشی که ثبت و تطبیق شد',
    phase: 1,
    avatar: avatarPath(2),
  },
  {
    name: 'پیگیر سفارش',
    task: 'ارسال لینک سفارش و رسید، یادآوری پرداخت و کد رهگیری برای هر سفارش.',
    connection: 'لینک سفارش پیشکار',
    result: 'سفارشی که تا تحویل پیگیری شد',
    phase: 1,
    avatar: avatarPath(3),
  },
  {
    name: 'گزارشگر شبانه',
    task: 'خلاصه هر روز شامل پاسخ‌های داده‌شده، فروش، دریافتی‌ها و بدهی‌های مانده.',
    connection: 'داده‌های سه کارمند بالا',
    result: 'گزارش صبحگاهی و صف تأیید امروز',
    phase: 1,
    avatar: avatarPath(4),
  },
  {
    name: 'نویسنده محتوا',
    task: 'کپشن، پاسخ به کامنت و ایده پست از روی عکس محصول. فقط محتوای تأییدشده منتشر می‌شود.',
    connection: 'فوروارد عکس',
    result: 'محتوای تأییدشده',
    phase: 2,
    avatar: avatarPath(5),
  },
  {
    name: 'وصول‌کننده طلب',
    task: 'یادآوری مؤدبانه بدهی و چک بر اساس فهرست بدهکاران شما.',
    connection: 'فهرست بدهکاران',
    result: 'بدهی وصول‌شده',
    phase: 2,
    avatar: avatarPath(6),
  },
  {
    name: 'منشی نوبت',
    task: 'رزرو و یادآوری نوبت برای آرایشگاه و کلینیک، همراه با لینک نوبت.',
    connection: 'لینک نوبت',
    result: 'نوبت قطعی‌شده',
    phase: 2,
    avatar: avatarPath(7),
  },
  {
    name: 'فاکتورنویس فریلنسر',
    task: 'پیش‌فاکتور به تومان یا تتر و پیگیری پرداخت از روی گفتگو.',
    connection: 'فوروارد مکالمه',
    result: 'فاکتور پرداخت‌شده',
    phase: 3,
    avatar: avatarPath(8),
  },
  {
    name: 'جمع‌کننده نظر',
    task: 'درخواست نظر پس از تحویل سفارش و جمع‌آوری نظرها در یک صفحه.',
    connection: 'لینک پس از سفارش',
    result: 'نظر ثبت‌شده',
    phase: 3,
    avatar: avatarPath(9),
  },
]

export interface AutonomyLevel {
  label: string
  title: string
  description: string
}

export const autonomyLevels: AutonomyLevel[] = [
  {
    label: 'سطح ۱',
    title: 'پیش‌نویس و تأیید',
    description: 'هر پاسخ قبل از رسیدن به مشتری، منتظر تأیید یا ویرایش شماست.',
  },
  {
    label: 'سطح ۲',
    title: 'ارسال خودکار پرسش‌های تکراری',
    description: 'پرسش‌های تکراری خودکار ارسال می‌شوند و بقیه در صف بازبینی شما می‌مانند.',
  },
  {
    label: 'سطح ۳',
    title: 'خودکار کامل',
    description: 'فقط بعد از ۳۰ تأیید بی‌خطا در دسترس قرار می‌گیرد.',
  },
]

export interface ControlPrinciple {
  title: string
  description: string
  icon: LucideIcon
}

export const controlPrinciples: ControlPrinciple[] = [
  {
    title: 'قیمت و سیاست فقط از کاتالوگ تأییدشده',
    description:
      'اگر پرسشی خارج از کاتالوگ باشد، پیشکار پاسخی نمی‌سازد و به شما هشدار می‌دهد.',
    icon: FileCheck,
  },
  {
    title: 'دفتر رویداد برای هر پیام',
    description:
      'ثبت می‌شود که هر پیام ارسال‌شده از کدام نسخه کاتالوگ آمده است. اگر اشتباهی رخ داد، پیام اصلاحی بفرستید.',
    icon: ScrollText,
  },
  {
    title: 'صف صبحگاهی و گزارش هفتگی',
    description:
      'هر صبح صف تأیید را می‌بینید و هر هفته گزارش ساعت صرفه‌جویی‌شده و مبلغ دریافت‌شده را.',
    icon: BellRing,
  },
]

export interface Plan {
  name: string
  price: string
  unit?: string
  tasks: string
  features: string[]
  badge?: string
  highlighted?: boolean
}

export const plans: Plan[] = [
  {
    name: 'رایگان',
    price: 'رایگان',
    tasks: '۳۰ کار در ماه',
    features: ['۱ کارمند', 'گزارش هفتگی'],
  },
  {
    name: 'شروع',
    price: '۳۹۰',
    unit: 'هزار تومان در ماه',
    tasks: '۲۵۰ کار در ماه',
    features: ['۳ کارمند', 'گزارش شبانه'],
    badge: 'برای شروع',
    highlighted: true,
  },
  {
    name: 'رشد',
    price: '۸۹۰',
    unit: 'هزار تومان در ماه',
    tasks: '۸۰۰ کار در ماه',
    features: ['همه کارمندها', 'اتصال عمیق', '۲ کاربر'],
  },
  {
    name: 'تیم',
    price: '۱٬۹۰۰',
    unit: 'هزار تومان در ماه',
    tasks: '۲٬۵۰۰ کار در ماه',
    features: ['۵ کاربر', 'مهارت‌های بازار', 'پشتیبانی اولویت‌دار'],
  },
]

export const extraTaskRates = [
  { label: 'کار ساده', detail: 'ثبت پیامک یا یادآوری', price: '۳۰۰ تومان' },
  { label: 'کار گفتگو', detail: 'پاسخ تأییدشده به مشتری', price: '۱٬۵۰۰ تومان' },
  { label: 'کار سنگین', detail: 'صوت، فاکتور یا تحلیل', price: '۳٬۰۰۰ تومان' },
] as const

export interface FaqItem {
  question: string
  answer: string
}

export const faqItems: FaqItem[] = [
  {
    question: 'آیا پیشکار بدون اجازه من به مشتری پیام می‌دهد؟',
    answer:
      'در سطح پیش‌نویس، هیچ پیامی بدون تأیید شما ارسال نمی‌شود. ارسال خودکار فقط برای پرسش‌های تکراری است و فقط وقتی خودتان آن را برای کارمند فعال کنید.',
  },
  {
    question: 'پیشکار جواب قیمت‌ها را از کجا می‌گیرد؟',
    answer:
      'فقط از کاتالوگ تأییدشده شما. اگر پاسخ در کاتالوگ نباشد، پیشکار چیزی نمی‌سازد و از شما می‌پرسد.',
  },
  {
    question: 'پیامک بانک را چطور ثبت می‌کند؟',
    answer:
      'پیامک واریز یا برداشت را به حسابدار پیامکی فوروارد می‌کنید. پیشکار آن را می‌خواند، ثبت می‌کند و با سفارش‌ها تطبیق می‌دهد تا ثبت تکراری انجام نشود.',
  },
  {
    question: 'آیا با روبیکا هم کار می‌کند؟',
    answer:
      'فعلاً در ربات بله فعال است. پشتیبانی از روبیکا در مراحل بعدی اضافه می‌شود.',
  },
  {
    question: 'اگر کارهای ماهانه‌ام از سقف طرح بیشتر شد چه می‌شود؟',
    answer:
      'هر طرح تعداد کار مشخصی در ماه دارد. کار اضافه فقط برای کارهای موفق و با نرخ ثابت حساب می‌شود: ساده، گفتگو یا سنگین.',
  },
]
