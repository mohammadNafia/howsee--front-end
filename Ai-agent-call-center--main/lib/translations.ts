export type Language = "en" | "ar"

export type Dictionary = {
  nav: {
    home: string
    pricing: string
    signIn: string
    dashboards: string
  }
  common: {
    learnMore: string
    signOut: string
    menuToggle: string
    subscribe: string
    viewDashboard: string
    seePricing: string
    bookMeeting: string
    contactViaChatbot: string
    arabic: string
    english: string
    languageToggleLabel: string
  }
  footer: {
    tagline: string
    contact: string
    quickLinks: string
    about: string
    since: string
    rights: string
    location: string
  }
  home: {
    heroKicker: string
    heroHeadline: string
    heroDescription: string
    learnMore: string
    scrollLabel: string
  }
  pricing: {
    heading: string
    subheading: string
  }
  authFlow: {
    kicker: string
    heading: string
    subheading: string
    description: string
    tabs: {
      signIn: string
      signUp: string
    }
    labels: {
      email: string
      password: string
      displayName: string
    }
    actions: {
      signIn: string
      signUp: string
    }
    states: {
      signingIn: string
      signingUp: string
      signInSuccess: string
      signUpSuccess: string
    }
    helpers: {
      needAccount: string
      haveAccount: string
    }
    errors: {
      requiredFields: string
      passwordShort: string
      invalidCredentials: string
      accountExists: string
    }
  }
}

export type TranslationTree = Dictionary

const english: Dictionary = {
  nav: {
    home: "Home",
    pricing: "Pricing",
    signIn: "Sign In",
    dashboards: "Dashboards",
  },
  common: {
    learnMore: "Learn More",
    signOut: "Sign Out",
    menuToggle: "Toggle menu",
    subscribe: "Subscribe",
    viewDashboard: "View Dashboard",
    seePricing: "See Pricing",
    bookMeeting: "Book Meeting",
    contactViaChatbot: "Contact via Chatbot",
    arabic: "العربية",
    english: "English",
    languageToggleLabel: "Toggle language",
  },
  footer: {
    tagline: "Transform real estate with immersive 3D virtual tours",
    contact: "Contact",
    quickLinks: "Quick Links",
    about: "About",
    since: "Since 2026",
    rights: "© 2026 HOWSEE. All rights reserved.",
    location: "Baghdad, Iraq",
  },
  home: {
    heroKicker: "3D Virtual Tours",
    heroHeadline: "Transform Real Estate",
    heroDescription: "Create immersive property experiences that engage buyers, increase views, and generate more leads.",
    learnMore: "Learn More",
    scrollLabel: "Scroll to learn more",
  },
  pricing: {
    heading: "Pricing Plans",
    subheading: "Choose the perfect plan for your business needs.",
  },
  authFlow: {
    kicker: "Authentication",
    heading: "Welcome to HOWSEE",
    subheading: "Sign in to your account or create a new one to get started.",
    description: "Access your dashboard and manage your properties.",
    tabs: {
      signIn: "Sign In",
      signUp: "Sign Up",
    },
    labels: {
      email: "Email",
      password: "Password",
      displayName: "Display Name",
    },
    actions: {
      signIn: "Sign In",
      signUp: "Sign Up",
    },
    states: {
      signingIn: "Signing in...",
      signingUp: "Creating account...",
      signInSuccess: "Signed in successfully!",
      signUpSuccess: "Account created successfully!",
    },
    helpers: {
      needAccount: "Don't have an account?",
      haveAccount: "Already have an account?",
    },
    errors: {
      requiredFields: "Please fill in all required fields.",
      passwordShort: "Password must be at least 6 characters.",
      invalidCredentials: "Invalid email or password.",
      accountExists: "An account with this email already exists.",
    },
  },
}

const arabic: Dictionary = {
  nav: {
    home: "الرئيسية",
    pricing: "الأسعار",
    signIn: "تسجيل الدخول",
    dashboards: "لوحات التحكم",
  },
  common: {
    learnMore: "اعرف المزيد",
    signOut: "تسجيل الخروج",
    menuToggle: "تبديل القائمة",
    subscribe: "اشترك",
    viewDashboard: "عرض لوحة التحكم",
    seePricing: "عرض الأسعار",
    bookMeeting: "حجز اجتماع",
    contactViaChatbot: "اتصل عبر المساعد",
    arabic: "العربية",
    english: "English",
    languageToggleLabel: "تبديل اللغة",
  },
  footer: {
    tagline: "حول العقارات بجولات ثلاثية الأبعاد غامرة",
    contact: "اتصل بنا",
    quickLinks: "روابط سريعة",
    about: "حول",
    since: "منذ 2026",
    rights: "© 2026 HOWSEE. جميع الحقوق محفوظة.",
    location: "بغداد، العراق",
  },
  home: {
    heroKicker: "جولات ثلاثية الأبعاد",
    heroHeadline: "حول العقارات",
    heroDescription: "أنشئ تجارب عقارية غامرة تجذب المشترين وتزيد المشاهدات وتولد المزيد من العملاء المحتملين.",
    learnMore: "اعرف المزيد",
    scrollLabel: "انتقل لمعرفة المزيد",
  },
  pricing: {
    heading: "خطط الأسعار",
    subheading: "اختر الخطة المثالية لاحتياجات عملك.",
  },
  authFlow: {
    kicker: "المصادقة",
    heading: "مرحباً بك في HOWSEE",
    subheading: "سجل الدخول إلى حسابك أو أنشئ حساباً جديداً للبدء.",
    description: "الوصول إلى لوحة التحكم وإدارة عقاراتك.",
    tabs: {
      signIn: "تسجيل الدخول",
      signUp: "إنشاء حساب",
    },
    labels: {
      email: "البريد الإلكتروني",
      password: "كلمة المرور",
      displayName: "اسم العرض",
    },
    actions: {
      signIn: "تسجيل الدخول",
      signUp: "إنشاء حساب",
    },
    states: {
      signingIn: "جاري تسجيل الدخول...",
      signingUp: "جاري إنشاء الحساب...",
      signInSuccess: "تم تسجيل الدخول بنجاح!",
      signUpSuccess: "تم إنشاء الحساب بنجاح!",
    },
    helpers: {
      needAccount: "ليس لديك حساب؟",
      haveAccount: "لديك حساب بالفعل؟",
    },
    errors: {
      requiredFields: "يرجى ملء جميع الحقول المطلوبة.",
      passwordShort: "يجب أن تكون كلمة المرور 6 أحرف على الأقل.",
      invalidCredentials: "البريد الإلكتروني أو كلمة المرور غير صحيحة.",
      accountExists: "يوجد بالفعل حساب بهذا البريد الإلكتروني.",
    },
  },
}

export const translations: Record<Language, TranslationTree> = {
  en: english,
  ar: arabic,
}
