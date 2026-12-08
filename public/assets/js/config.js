/* ==========================================================
   FBI Portal — الإعدادات المركزية
   كل ما تحتاج تعدله (الأدمن، الرتب، فايربيس، الخريطة) هنا
   ========================================================== */
window.FTD_CONFIG = {
  /* ---------- الهوية ---------- */
  BRAND: 'F.B.I',
  BRAND_FULL: 'FEDERAL BUREAU OF INVESTIGATION',
  EMAIL_DOMAIN: '@fbi.gov',
  /* دومينات قديمة تبقى شغالة عشان حسابات الموظفين الحاليين ما تضيع */
  LEGACY_DOMAINS: ['@ftd.gov'],
  MOTTO: ['FIDELITY', 'BRAVERY', 'INTEGRITY'],

  /* ---------- حساب الأدمن (غيّرهم قبل النشر لو بتفتح الموقع للعامة) ---------- */
  ADMIN: {
    email: '11@fbi.gov',
    password: '11',
    name: 'System Administrator',
    rank: 'Director'
  },

  /* ---------- الرتب (من الأعلى للأدنى) ---------- */
  RANKS: [
    'Director',
    'Deputy Director',
    'Associate Deputy Director',
    'Executive Assistant Director',
    'Assistant Director',
    'Deputy Assistant Director',
    'Special Agent in Charge (SAC)',
    'Assistant Special Agent in Charge (ASAC)',
    'Supervisory Special Agent (SSA)',
    'Senior Special Agent',
    'Special Agent'
  ],

  /* الرتب اللي عندها صلاحيات كاملة (حذف / إدارة الموظفين) */
  COMMAND_RANKS: [
    'Director',
    'Deputy Director',
    'Associate Deputy Director',
    'Executive Assistant Director'
  ],

  /* ---------- أسماء مجموعات Firestore ---------- */
  COLLECTIONS: {
    users: 'police_users',
    cases: 'police_cases',
    wanted: 'police_wanted',
    civilians: 'police_civilians',
    duty: 'police_duty',
    markers: 'police_markers',
    nodes: 'police_nodes',
    links: 'police_links',
    logs: 'police_logs',
    applications: 'police_applications'
  },

  /* ---------- Firebase (استبدل القيم بمشروعك) ----------
     إذا تركتها YOUR_... يشتغل الموقع بوضع تجريبي محلي (localStorage) */
  FIREBASE: {
    apiKey: 'YOUR_API_KEY',
    authDomain: 'YOUR_PROJECT_ID.firebaseapp.com',
    projectId: 'YOUR_PROJECT_ID',
    storageBucket: 'YOUR_PROJECT_ID.firebasestorage.app',
    messagingSenderId: 'YOUR_SENDER_ID',
    appId: 'YOUR_APP_ID'
  },

  /* ---------- الأقسام اللي تظهر في صفحة التقديم (status: OPEN / REVIEW / CLOSED) ---------- */
  DIVISIONS: [
    { name: 'Hostage Rescue Team — Elite Entry', status: 'OPEN' },
    { name: 'Special Agent — General Entry', status: 'OPEN' },
    { name: 'Criminal Investigative Division', status: 'REVIEW' },
    { name: 'Cyber & Counterintelligence', status: 'CLOSED' }
  ],
  BRIEFING: 'Joint field exercise completed. All units moved through the perimeter in full coordination. Next mandatory training session is scheduled for Friday.',
  TRAINING_LABEL: 'FRI 7PM',

  /* ---------- الشعار ----------
     ضع شعار القطاع الحقيقي في assets/img/logo.png وهو يظهر تلقائياً،
     وإذا ما وُجد يستخدم ftd_seal.svg */
  LOGO_PRIMARY: 'assets/img/logo.png',
  LOGO_FALLBACK: 'assets/img/ftd_seal.svg',

  /* ---------- الخريطة (تجرب بالترتيب) ----------
     روابط ديسكورد تنتهي صلاحيتها، الأفضل ترفع الصورة في assets/img/map.jpg */
  MAP_URLS: [
    'assets/img/map.jpg',
    'assets/img/map.png'
  ],

  /* ---------- المطور ---------- */
  DEV: { by: 'Dev By SaadEx', discord: '0j.e' }
};
