/**
 * ভৈরব সেবা (Bhairab Seba) — ১০০% অফলাইন যোগাযোগ ডেটা ফাইল
 * ============================================================================
 * নতুন নম্বর যোগ বা সম্পাদনা করার নিয়ম (How to Add or Edit Contacts):
 *
 * ১. নিচের `BHAIRAB_CONTACTS` অ্যারেতে নতুন একটি অবজেক্ট যোগ করুন:
 *    {
 *      id: 'unique-id-here',                  // প্রতিটি এন্ট্রির জন্য আলাদা আইডি
 *      category: 'police',                    // ক্যাটাগরি আইডি: 'police' | 'fire' | 'ambulance' | 'hospital' | 'electricity' | 'other'
 *      name: 'সেবা বা প্রতিষ্ঠানের নাম',         // বাংলায় নাম
 *      phone: '01700000000',                  // ফোন নম্বর অবশ্যই ইংরেজি ডিজিটে (0-9) লিখবেন
 *      purposeOrIssue: 'কোন সমস্যায় কল করবেন', // কী ধরনের জরুরি প্রয়োজনে কল করবেন তার স্পষ্ট বাংলা বিবরণ
 *      area: 'ভৈরব বাজার',                     // (ঐচ্ছিক) ভৈরবের নির্দিষ্ট এলাকার নাম বাংলায়
 *    }
 *
 * ২. `phone` ফিল্ডে নম্বর থাকলে অ্যাপে স্বয়ংক্রিয়ভাবে লাল "কল করুন" বাটন (tel:)
 *    এবং "কপি" বাটন দেখাবে।
 * ৩. প্রকাশের আগে স্থানীয় কিছু মোবাইল নম্বর (যেমন ওসি, অ্যাম্বুলেন্স, ক্লিনিক)
 *    প্রয়োজন অনুযায়ী যাচাই করে আপডেট করে নিন।
 * ============================================================================
 */

export type CategoryId =
  | 'police'
  | 'fire'
  | 'ambulance'
  | 'hospital'
  | 'electricity'
  | 'municipality'
  | 'transport'
  | 'blood'
  | 'other';

export interface ServiceCategory {
  id: CategoryId;
  title: string;
  shortNote: string;
}

export interface ContactPhoneItem {
  /** Optional designation / label in Bengali (e.g., অফিসার ইনচার্জ (ওসি)) */
  label?: string;
  /** Phone number strictly in English digits (0-9) without hyphens */
  number: string;
  /** Optional short description for this specific phone number */
  note?: string;
}

export interface ContactEntry {
  id: string;
  category: CategoryId;
  name: string;
  /** Primary phone number strictly in English digits (0-9) without hyphens */
  phone: string;
  /** Optional second phone number strictly in English digits (0-9) without hyphens */
  secondaryPhone?: string;
  /** Optional list of labeled phone numbers (used when an entry has multiple role-specific numbers) */
  phones?: ContactPhoneItem[];
  /** Optional sub-group ID for categories with horizontal sub-tabs (e.g., 'pourashava' | 'upazila' | 'bhumi') */
  subGroup?: 'pourashava' | 'upazila' | 'bhumi';
  /** Optional "কোন সমস্যায় কল করবেন" / বিবরণ in clear Bengali */
  purposeOrIssue?: string;
  /** Optional area name in Bhairab in Bengali */
  area?: string;
}

/**
 * হোম স্ক্রিনের মূল ক্যাটাগরি (ব্যবহারকারীর নির্দিষ্ট ক্রমানুসারে)
 */
export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: 'fire',
    title: 'ফায়ার সার্ভিস',
    shortNote: 'আগুন, দুর্ঘটনা ও উদ্ধার সহায়তা',
  },
  {
    id: 'police',
    title: 'থানা ও পুলিশ',
    shortNote: 'জরুরি প্রয়োজনে থানার সাথে যোগাযোগ',
  },
  {
    id: 'hospital',
    title: 'হাসপাতাল ও ক্লিনিক',
    shortNote: 'চিকিৎসা ও জরুরি স্বাস্থ্যসেবা',
  },
  {
    id: 'ambulance',
    title: 'অ্যাম্বুলেন্স',
    shortNote: 'জরুরি রোগী পরিবহন সেবা',
  },
  {
    id: 'electricity',
    title: 'বিদ্যুৎ ও গ্যাস',
    shortNote: 'বিদ্যুৎ বিভ্রাট, গ্যাস ও জরুরি অভিযোগ',
  },
  {
    id: 'municipality',
    title: 'পৌরসভা ও উপজেলা সেবা',
    shortNote: 'পৌরসভা, উপজেলা ও ভূমি সেবা যোগাযোগ',
  },
  {
    id: 'transport',
    title: 'যাতায়াত',
    shortNote: 'ট্রেন সময়সূচি, বাস ও প্রাইভেট কার সেবা',
  },
  {
    id: 'blood',
    title: 'রক্তদান',
    shortNote: 'জরুরি রক্তের প্রয়োজনে যোগাযোগ',
  },
  {
    id: 'other',
    title: 'সরকারি হটলাইন',
    shortNote: 'জাতীয় ও সরকারি জরুরি হেল্পলাইন',
  },
];

/**
 * ভৈরব উপজেলা, কিশোরগঞ্জের যাচাইকৃত জরুরি যোগাযোগের তালিকা
 * (বর্তমানে শুধু সরকারিভাবে নিশ্চিত জাতীয় হেল্পলাইনসমূহ রাখা হয়েছে;
 * ভৈরবের স্থানীয় নম্বরগুলো যাচাই করে নিচের সংশ্লিষ্ট বিভাগে যুক্ত করা হবে।)
 */
export const BHAIRAB_CONTACTS: ContactEntry[] = [
  // ==========================================================================
  // ১. থানা ও পুলিশ (police) — ৫টি যাচাইকৃত আইনশৃঙ্খলা প্রতিষ্ঠান ও নম্বর
  // ==========================================================================
  {
    id: 'police-bhairab-model-thana',
    category: 'police',
    name: 'ভৈরব মডেল থানা',
    area: 'ভৈরব পৌরসভা ও উপজেলা, কিশোরগঞ্জ',
    purposeOrIssue:
      'সাধারণ ও জরুরি পুলিশি সহায়তা, আইনশৃঙ্খলা নিয়ন্ত্রণ, চুরি-ছিনতাই প্রতিরোধ ও অভিযোগ গ্রহণ। ২৪ ঘণ্টা সেবা।',
    phone: '01320095599',
    phones: [
      {label: 'অফিসার ইনচার্জ (ওসি)', number: '01320095599'},
      {label: 'অফিস ফোন (ওসি)', number: '029470496'},
      {label: 'ইন্সপেক্টর (তদন্ত)', number: '01320095600'},
      {label: 'ডিউটি অফিসার (থানা)', number: '01320095602'},
    ],
  },
  {
    id: 'police-bhairab-railway-grp',
    category: 'police',
    name: 'ভৈরব রেলওয়ে থানা (GRP)',
    area: 'ভৈরব রেলওয়ে জংশন, ভৈরব',
    purposeOrIssue:
      'ট্রেন ও রেলস্টেশন এলাকায় জরুরি আইনশৃঙ্খলা ও নিরাপত্তা সেবা। ২৪ ঘণ্টা সেবা।',
    phone: '01320178667',
    phones: [
      {label: 'ওসি, ভৈরব রেলওয়ে থানা', number: '01320178667'},
      {label: 'ইন্সপেক্টর (তদন্ত) / ডিউটি ডেস্ক', number: '01320178668'},
    ],
  },
  {
    id: 'police-bhairab-river-police',
    category: 'police',
    name: 'ভৈরব নৌ পুলিশ ফাঁড়ি',
    area: 'মেঘনা নদী ও লঞ্চঘাট এলাকা, ভৈরব',
    purposeOrIssue:
      'নদীপথ, ঘাট ও নৌযানে জরুরি আইনশৃঙ্খলা ও নিরাপত্তা সেবা। ২৪ ঘণ্টা সেবা।',
    phone: '01320165544',
    phones: [
      {label: 'ডিউটি অফিসার, ভৈরব নৌ পুলিশ', number: '01320165544'},
      {label: 'ইনচার্জ, ভৈরব নৌ পুলিশ ফাঁড়ি', number: '01320165540'},
    ],
  },
  {
    id: 'police-bhairab-highway-thana',
    category: 'police',
    name: 'ভৈরব হাইওয়ে থানা',
    area: 'ঢাকা-সিলেট মহাসড়ক (ভৈরব অংশ)',
    purposeOrIssue:
      'মহাসড়কে দুর্ঘটনা, যানজট নিরসন ও জরুরি নিরাপত্তা সেবা। ২৪ ঘণ্টা সেবা।',
    phone: '01320184621',
    phones: [
      {label: 'ওসি, ভৈরব হাইওয়ে থানা', number: '01320184621'},
      {label: 'ইন্সপেক্টর (তদন্ত)', number: '01320184622'},
    ],
  },
  {
    id: 'police-rab-14-bhairab-camp',
    category: 'police',
    name: 'র‍্যাব-১৪, ভৈরব ক্যাম্প (CPC-2)',
    area: 'ভৈরব, কিশোরগঞ্জ',
    purposeOrIssue:
      'বিশেষ আইনশৃঙ্খলা, অপরাধ দমন ও জরুরি নিরাপত্তা সেবা। ২৪ ঘণ্টা সেবা।',
    phone: '01777711422',
    phones: [{label: 'কোম্পানি কমান্ডার (CPC-2)', number: '01777711422'}],
  },

  // ==========================================================================
  // ২. ফায়ার সার্ভিস (fire) — ভৈরবের ২টি ফায়ার স্টেশন ও জাতীয় হটলাইন
  // ==========================================================================
  {
    id: 'fire-bhairab-bazar-station',
    category: 'fire',
    name: 'ভৈরব বাজার ফায়ার স্টেশন',
    area: 'ভৈরব বাজার ও আশপাশের এলাকা, ভৈরব',
    purposeOrIssue:
      'বাজার, আবাসিক এলাকা বা স্থলভাগে অগ্নিকাণ্ড ও জরুরি উদ্ধার সহায়তায় ২৪ ঘণ্টা সেবা।',
    phone: '01901021082',
    phones: [{label: 'জরুরি যোগাযোগ নম্বর', number: '01901021082'}],
  },
  {
    id: 'fire-bhairab-river-station',
    category: 'fire',
    name: 'ভৈরব নদী ফায়ার স্টেশন',
    area: 'মেঘনা নদী ও ঘাট এলাকা, ভৈরব',
    purposeOrIssue:
      'নদী, ঘাট বা নৌযান-সংক্রান্ত অগ্নিকাণ্ড ও জরুরি উদ্ধার সহায়তায় ২৪ ঘণ্টা সেবা।',
    phone: '01901021084',
    phones: [
      {label: 'জরুরি যোগাযোগ নম্বর', number: '01901021084'},
      {
        label: 'অফিস ল্যান্ডলাইন',
        number: '0942471222',
        note: 'স্টেশনের স্থায়ী টেলিফোন নম্বর',
      },
    ],
  },
  {
    id: 'fire-national-102',
    category: 'fire',
    name: 'ফায়ার সার্ভিস ও সিভিল ডিফেন্স জাতীয় জরুরি হটলাইন',
    phone: '102',
    purposeOrIssue:
      'আগুন লাগলে, যেকোনো দুর্ঘটনা বা জরুরি উদ্ধার কাজের প্রয়োজনে ২৪ ঘণ্টা টোল-ফ্রি কল করুন।',
    area: '২৪ ঘণ্টা জাতীয় সেবা (টোল-ফ্রি)',
  },

  // ==========================================================================
  // ৩. অ্যাম্বুলেন্স (ambulance) — ৬টি যাচাইকৃত অ্যাম্বুলেন্স সার্ভিস ও নম্বর
  // ==========================================================================
  {
    id: 'amb-bhairab-upazila-health',
    category: 'ambulance',
    name: 'ভৈরব উপজেলা স্বাস্থ্য কমপ্লেক্স',
    area: 'ভৈরব',
    purposeOrIssue:
      'সরকারি হাসপাতালের জরুরি অ্যাম্বুলেন্স সেবার জন্য যোগাযোগ করুন।',
    phone: '01701248505',
    phones: [{label: 'জরুরি নম্বর', number: '01701248505'}],
  },
  {
    id: 'amb-bhairab-badsha',
    category: 'ambulance',
    name: 'ভৈরব বাদশা অ্যাম্বুলেন্স সার্ভিস',
    area: 'ভৈরব',
    purposeOrIssue:
      'মালিকানাধীন (ভাড়া ও প্রাপ্যতা সরাসরি কথা বলে নিশ্চিত করুন)',
    phone: '01887520455',
    phones: [
      {label: 'যোগাযোগ নম্বর ১', number: '01887520455'},
      {label: 'যোগাযোগ নম্বর ২', number: '01327373065'},
    ],
  },
  {
    id: 'amb-ramisha',
    category: 'ambulance',
    name: 'রামিছা অ্যাম্বুলেন্স সার্ভিস',
    area: 'ভৈরব',
    purposeOrIssue:
      'মালিকানাধীন (ভাড়া ও প্রাপ্যতা সরাসরি কথা বলে নিশ্চিত করুন)',
    phone: '01721982529',
    phones: [
      {label: 'যোগাযোগ নম্বর ১', number: '01721982529'},
      {label: 'যোগাযোগ নম্বর ২', number: '01903700744'},
    ],
  },
  {
    id: 'amb-bhairab-joy',
    category: 'ambulance',
    name: 'ভৈরব জয় অ্যাম্বুলেন্স',
    area: 'ভৈরব',
    purposeOrIssue:
      'মালিকানাধীন (ভাড়া ও প্রাপ্যতা সরাসরি কথা বলে নিশ্চিত করুন)',
    phone: '01761899306',
    phones: [
      {label: 'অ্যাম্বুলেন্স নম্বর ১', number: '01761899306'},
      {label: 'অ্যাম্বুলেন্স নম্বর ২', number: '01316119735'},
    ],
  },
  {
    id: 'amb-ramis',
    category: 'ambulance',
    name: 'রামিস অ্যাম্বুলেন্স সার্ভিস',
    area: 'ভৈরব',
    purposeOrIssue:
      'মালিকানাধীন (ভাড়া ও প্রাপ্যতা সরাসরি কথা বলে নিশ্চিত করুন)',
    phone: '01759593184',
    phones: [
      {label: 'যোগাযোগ নম্বর ১', number: '01759593184'},
      {label: 'যোগাযোগ নম্বর ২', number: '01969774587'},
    ],
  },
  {
    id: 'amb-bhairab-service',
    category: 'ambulance',
    name: 'ভৈরব অ্যাম্বুলেন্স সার্ভিস',
    area: 'ভৈরব',
    purposeOrIssue:
      'মালিকানাধীন (ভাড়া ও প্রাপ্যতা সরাসরি কথা বলে নিশ্চিত করুন)',
    phone: '01779633833',
    phones: [
      {label: 'যোগাযোগ নম্বর ১', number: '01779633833'},
      {label: 'যোগাযোগ নম্বর ২', number: '01745441683'},
    ],
  },

  // ==========================================================================
  // ৪. হাসপাতাল ও ক্লিনিক (hospital) — ১৯টি যাচাইকৃত তালিকা ও নম্বর
  // ==========================================================================
  {
    id: 'hosp-bhairab-upazila-health',
    category: 'hospital',
    name: 'ভৈরব উপজেলা স্বাস্থ্য কমপ্লেক্স (সরকারি)',
    area: 'চন্ডিবের, ভৈরব',
    purposeOrIssue: 'সরকারি হাসপাতাল (জরুরি চিকিৎসা ও ভর্তি সেবা)',
    phone: '01701248505',
    secondaryPhone: '01730324495',
  },
  {
    id: 'hosp-dr-israt-jahan',
    category: 'hospital',
    name: 'ডা. ইসরাত জাহান স্পেশালাইজড হাসপাতাল',
    area: 'ভৈরবপুর উত্তরপাড়া, ভৈরব',
    phone: '01877334477',
    secondaryPhone: '09614999777',
  },
  {
    id: 'hosp-ma-o-shishu',
    category: 'hospital',
    name: 'মা ও শিশু জেনারেল হাসপাতাল',
    area: 'কমলপুর বাসস্ট্যান্ড, ভৈরব',
    phone: '01774945918',
    secondaryPhone: '01768961643',
  },
  {
    id: 'hosp-abedin',
    category: 'hospital',
    name: 'আবেদিন হাসপাতাল (প্রাঃ) লিমিটেড',
    area: 'লক্ষ্মীপুর, ভৈরব',
    phone: '01711264265',
  },
  {
    id: 'hosp-bhairab-labaid',
    category: 'hospital',
    name: 'ভৈরব ল্যাব এইড হাসপাতাল',
    area: 'লক্ষীপুর, ভৈরব',
    phone: '01349038866',
    secondaryPhone: '01338224411',
  },
  {
    id: 'hosp-anowara',
    category: 'hospital',
    name: 'আনোয়ারা জেনারেল হাসপাতাল',
    area: 'বঙ্গবন্ধু সরণি, ভৈরব',
    phone: '01878100633',
    secondaryPhone: '01878100603',
  },
  {
    id: 'hosp-central-bhairab',
    category: 'hospital',
    name: 'সেন্ট্রাল হাসপাতাল ভৈরব',
    area: 'কমলপুর বাসস্ট্যান্ড, ভৈরব',
    phone: '01718167646',
  },
  {
    id: 'hosp-grameen',
    category: 'hospital',
    name: 'গ্রামীণ জেনারেল হাসপাতাল',
    area: 'নিউ টাউন, ভৈরব',
    phone: '01912320639',
    secondaryPhone: '01902502673',
  },
  {
    id: 'hosp-national-diabetic',
    category: 'hospital',
    name: 'ন্যাশনাল জেনারেল হাসপাতাল এন্ড ডায়াবেটিক কেয়ার',
    area: 'কমলপুর, ভৈরব',
    purposeOrIssue: 'জেনারেল হাসপাতাল ও ডায়াবেটিস কেয়ার',
    phone: '01338293839',
  },
  {
    id: 'hosp-padma',
    category: 'hospital',
    name: 'পদ্মা জেনারেল হাসপাতাল',
    area: 'নিউ টাউন, ভৈরব',
    phone: '01729385720',
    secondaryPhone: '01315898086',
  },
  {
    id: 'hosp-united-orthopedic',
    category: 'hospital',
    name: 'ভৈরব ইউনাইটেড হাসপাতাল এন্ড অর্থোপেডিক সেন্টার',
    area: 'কমলপুর ঈদগাহ রোড, ভৈরব',
    purposeOrIssue: 'হাড়-জোড়া, অর্থোপেডিক ও চর্মরোগ',
    phone: '01719723400',
    secondaryPhone: '01639409130',
  },
  {
    id: 'hosp-sajeda-alal',
    category: 'hospital',
    name: 'সাজেদা আলাল মেডিকেল সেন্টার',
    area: 'স্টেডিয়াম মোড়, ভৈরব',
    phone: '01783111183',
    secondaryPhone: '01783222283',
  },
  {
    id: 'hosp-meghna',
    category: 'hospital',
    name: 'মেঘনা জেনারেল হাসপাতাল',
    area: 'নিউ টাউন, ভৈরব',
    phone: '01996633394',
    secondaryPhone: '01404022791',
  },
  {
    id: 'hosp-swadesh',
    category: 'hospital',
    name: 'স্বদেশ হাসপাতাল (প্রাঃ)',
    area: 'কমলপুর, ভৈরব',
    phone: '01764110066',
    secondaryPhone: '01714709240',
  },
  {
    id: 'hosp-bhairab-care',
    category: 'hospital',
    name: 'ভৈরব কেয়ার জেনারেল হাসপাতাল (প্রাঃ)',
    area: 'কমলপুর বাসস্ট্যান্ড, ভৈরব',
    phone: '01987675757',
    secondaryPhone: '01973080030',
  },
  {
    id: 'hosp-probashi',
    category: 'hospital',
    name: 'প্রবাসী স্পেশালাইজড হাসপাতাল',
    area: 'গাছতলা ঘাট, ভৈরব',
    phone: '01329758800',
    secondaryPhone: '01329758811',
  },
  {
    id: 'hosp-matrika',
    category: 'hospital',
    name: 'মাতৃকা জেনারেল হাসপাতাল',
    area: 'কমলপুর, ভৈরব',
    phone: '01716818366',
    secondaryPhone: '01720044473',
  },
  {
    id: 'hosp-dr-habib',
    category: 'hospital',
    name: 'ডাঃ হাবিব — শিশু রোগ বিশেষজ্ঞ',
    area: 'ভৈরব বাজার, ভৈরব',
    purposeOrIssue: 'শিশু রোগ বিশেষজ্ঞ',
    phone: '01717781591',
  },
  {
    id: 'hosp-dr-jahidul-islam',
    category: 'hospital',
    name: 'ডাঃ জাহিদুল ইসলাম — শিশু রোগ বিশেষজ্ঞ',
    area: 'নিউটাউন মোড়, ভৈরব',
    purposeOrIssue: 'শিশু রোগ বিশেষজ্ঞ',
    phone: '01707785144',
    secondaryPhone: '01330148827',
  },

  // ==========================================================================
  // ৫. বিদ্যুৎ ও গ্যাস জরুরি সেবা (electricity)
  // ==========================================================================
  {
    id: 'elec-bhairab-bpdb-pourashava',
    category: 'electricity',
    name: 'বিদ্যুৎ অফিস / BPDB (ভৈরব পৌরসভা)',
    area: 'ভৈরব পৌরসভা (পিডিবি আওতাভুক্ত এলাকা)',
    phone: '01792074600',
    phones: [
      {
        label: 'অভিযোগ কেন্দ্র (মোবাইল)',
        number: '01792074600',
        note: 'বিদ্যুৎ চলে গেলে বা জরুরি অভিযোগ জানাতে কল করুন।',
      },
      {
        label: 'অভিযোগ কেন্দ্র (ফোন)',
        number: '02997761710',
        note: 'ভৈরব বিপিডিবি অভিযোগ কেন্দ্রে যোগাযোগ করতে কল করুন।',
      },
    ],
  },
  {
    id: 'elec-bpdb-helpline-16116',
    category: 'electricity',
    name: 'বিদ্যুৎ জরুরি হেল্পলাইন (BPDB)',
    area: '২৪ ঘণ্টা কেন্দ্রীয় হেল্পলাইন',
    purposeOrIssue:
      'দিন-রাত ২৪ ঘণ্টা বিদ্যুৎ বিভ্রাট বা জরুরি অভিযোগ জানাতে কেন্দ্রীয় হেল্পলাইনে কল করুন।',
    phone: '16116',
  },
  {
    id: 'elec-titas-gas-bhairab-manager',
    category: 'electricity',
    name: 'তিতাস গ্যাস — ব্যবস্থাপক (ভৈরব কার্যালয়)',
    area: 'ভৈরব কার্যালয়, ভৈরব',
    purposeOrIssue:
      'তিতাস গ্যাস ভৈরব কার্যালয়ের ব্যবস্থাপক (Manager)-এর সরকারি নম্বর। ভৈরব এলাকায় গ্যাস সরবরাহ-সংক্রান্ত জরুরি ও দাপ্তরিক প্রয়োজনে কল করুন।',
    phone: '01952277351',
    phones: [
      {
        label: 'ব্যবস্থাপক (ভৈরব কার্যালয়)',
        number: '01952277351',
      },
    ],
  },
  {
    id: 'elec-titas-gas',
    category: 'electricity',
    name: 'তিতাস গ্যাস জরুরি অভিযোগ কেন্দ্র',
    phone: '16496',
    purposeOrIssue:
      'গ্যাস লাইন লিকেজ, গ্যাসের গন্ধ ছড়ানো বা পাইপলাইনে আগুন লাগার ঝুঁকি দেখা দিলে তাৎক্ষণিক কল করুন।',
    area: '২৪ ঘণ্টা জরুরি সেবা',
  },

  // ==========================================================================
  // ৫.১ পৌরসভা ও উপজেলা সেবা (municipality) — পৌরসভা, উপজেলা ও ভূমি সেবা
  // ==========================================================================
  {
    id: 'muni-pourashava-office',
    category: 'municipality',
    subGroup: 'pourashava',
    name: 'পৌরসভা অফিস (অফিস চলাকালীন)',
    area: 'ভৈরব পৌরসভা, ভৈরব',
    purposeOrIssue:
      'জন্ম নিবন্ধন, ট্রেড লাইসেন্স, হোল্ডিং ট্যাক্স ও নাগরিক সনদের তথ্যের জন্য কল করুন।',
    phone: '0222446800',
    phones: [{label: 'অফিস ফোন', number: '0222446800'}],
  },
  {
    id: 'muni-pourashava-admin-officer',
    category: 'municipality',
    subGroup: 'pourashava',
    name: 'প্রশাসনিক কর্মকর্তা',
    area: 'ভৈরব পৌরসভা, ভৈরব',
    purposeOrIssue:
      'রাস্তা, ড্রেন, সড়কবাতি, ময়লা ও পানি সমস্যার অভিযোগের জন্য কল করুন।',
    phone: '01747402840',
    phones: [{label: 'মোবাইল নম্বর', number: '01747402840'}],
  },
  {
    id: 'muni-pourashava-executive-officer',
    category: 'municipality',
    subGroup: 'pourashava',
    name: 'পৌর নির্বাহী কর্মকর্তা',
    area: 'ভৈরব পৌরসভা, ভৈরব',
    purposeOrIssue:
      'অভিযোগের পর অফিস থেকে সমাধান না পেলে বা জরুরি প্রশাসনিক প্রয়োজনে কল করুন।',
    phone: '01711275694',
    phones: [{label: 'মোবাইল নম্বর', number: '01711275694'}],
  },
  {
    id: 'muni-upazila-uno-office',
    category: 'municipality',
    subGroup: 'upazila',
    name: 'উপজেলা নির্বাহী অফিসার (ইউএনও) অফিস',
    area: 'ভৈরব উপজেলা পরিষদ, ভৈরব',
    purposeOrIssue:
      'উপজেলার কোনো সরকারি কাজ আটকে গেলে, পৌরসভা বা ইউনিয়ন থেকে সমাধান না পেলে, বা উপজেলা পর্যায়ে কোনো অভিযোগ জানাতে কল করুন।',
    phone: '02224467002',
    phones: [{label: 'অফিস ফোন', number: '02224467002'}],
  },
  {
    id: 'muni-upazila-uno-mobile',
    category: 'municipality',
    subGroup: 'upazila',
    name: 'উপজেলা নির্বাহী অফিসার (ইউএনও) - অফিসিয়াল মোবাইল',
    area: 'ভৈরব উপজেলা, কিশোরগঞ্জ',
    purposeOrIssue:
      'অফিস থেকে সমাধান না পেলে, জরুরি অভিযোগ বা সরাসরি ইউএনও-কে জানাতে কল করুন।',
    phone: '01332857135',
    phones: [{label: 'অফিসিয়াল মোবাইল', number: '01332857135'}],
  },
  {
    id: 'muni-bhumi-office',
    category: 'municipality',
    subGroup: 'bhumi',
    name: 'ভূমি অফিস',
    area: 'উপজেলা ভূমি অফিস, ভৈরব',
    purposeOrIssue:
      'নামজারি, খাজনা ও ভূমি সংক্রান্ত সাধারণ তথ্যের জন্য অফিস সময়ে কল করুন।',
    phone: '02224467009',
    phones: [{label: 'অফিস ফোন', number: '02224467009'}],
  },
  {
    id: 'muni-bhumi-acland',
    category: 'municipality',
    subGroup: 'bhumi',
    name: 'সহকারী কমিশনার (ভূমি)',
    area: 'উপজেলা ভূমি অফিস, ভৈরব',
    purposeOrIssue:
      'নামজারির শুনানি, জরুরি ভূমি সমস্যা বা অফিস থেকে সমাধান না পেলে এই নম্বরে অভিযোগ করুন।',
    phone: '01332857136',
    phones: [{label: 'মোবাইল নম্বর', number: '01332857136'}],
  },

  // ==========================================================================
  // ৫.২ যাতায়াত — প্রাইভেট কার / রেন্ট-এ-কার (transport)
  // ==========================================================================
  {
    id: 'trans-car-furkan',
    category: 'transport',
    name: 'ফুরকান রেন্ট এ কার',
    area: 'ভৈরব',
    phone: '01759240330',
    secondaryPhone: '01959240149',
    phones: [
      {label: 'যোগাযোগ নম্বর ১', number: '01759240330'},
      {label: 'যোগাযোগ নম্বর ২', number: '01959240149'},
    ],
  },
  {
    id: 'trans-car-priyojon',
    category: 'transport',
    name: 'প্রিয়জন রেন্ট-এ-কার',
    area: 'ভৈরব',
    phone: '01750834500',
    secondaryPhone: '01876677687',
    phones: [
      {label: 'যোগাযোগ নম্বর ১', number: '01750834500'},
      {label: 'যোগাযোগ নম্বর ২', number: '01876677687'},
    ],
  },
  {
    id: 'trans-car-sharif',
    category: 'transport',
    name: 'শরীফ রেন্ট-এ কার',
    area: 'ভৈরব',
    phone: '01980368263',
    secondaryPhone: '01815109785',
    phones: [
      {label: 'যোগাযোগ নম্বর ১', number: '01980368263'},
      {label: 'যোগাযোগ নম্বর ২', number: '01815109785'},
    ],
  },
  {
    id: 'trans-car-bismillah',
    category: 'transport',
    name: 'বিসমিল্লাহ রেন্ট-এ কার',
    area: 'ভৈরব',
    phone: '01639492619',
    secondaryPhone: '01302739319',
    phones: [
      {label: 'যোগাযোগ নম্বর ১', number: '01639492619'},
      {label: 'যোগাযোগ নম্বর ২', number: '01302739319'},
    ],
  },
  {
    id: 'trans-car-bhromon-bilash',
    category: 'transport',
    name: 'ভ্রমণ বিলাস রেন্ট এ কার',
    area: 'ভৈরব',
    phone: '01308867970',
    secondaryPhone: '01643851121',
    phones: [
      {label: 'যোগাযোগ নম্বর ১', number: '01308867970'},
      {label: 'যোগাযোগ নম্বর ২', number: '01643851121'},
    ],
  },
  {
    id: 'trans-car-mahid',
    category: 'transport',
    name: 'মাহিদ রেন্ট এ-কার',
    area: 'ভৈরব',
    phone: '01711271057',
    phones: [{label: 'যোগাযোগ নম্বর', number: '01711271057'}],
  },
  {
    id: 'trans-car-bhai-bhai',
    category: 'transport',
    name: 'ভাই ভাই রেন্ট-এ কার',
    area: 'ভৈরব',
    phone: '01749208054',
    secondaryPhone: '01933691072',
    phones: [
      {label: 'যোগাযোগ নম্বর ১', number: '01749208054'},
      {label: 'যোগাযোগ নম্বর ২', number: '01933691072'},
    ],
  },
  {
    id: 'trans-car-bhairab-rent-a-car',
    category: 'transport',
    name: 'ভৈরব রেন্ট-এ-কার',
    area: 'ভৈরব',
    phone: '01328392410',
    secondaryPhone: '01733964170',
    phones: [
      {label: 'যোগাযোগ নম্বর ১', number: '01328392410'},
      {label: 'যোগাযোগ নম্বর ২', number: '01733964170'},
    ],
  },
  {
    id: 'trans-car-bhairab-rent-car',
    category: 'transport',
    name: 'ভৈরব রেন্ট কার',
    area: 'ভৈরব',
    phone: '01729759098',
    phones: [{label: 'যোগাযোগ নম্বর', number: '01729759098'}],
  },

  // ==========================================================================
  // ৬. সরকারি হটলাইন (other) — ১১টি যাচাইকৃত জাতীয় ও সরকারি হটলাইন
  // ==========================================================================
  {
    id: 'gov-national-emergency-999',
    category: 'other',
    name: 'জাতীয় জরুরি সেবা',
    area: '২৪ ঘণ্টা জাতীয় সরকারি সেবা',
    purposeOrIssue:
      'তাৎক্ষণিক পুলিশ, অ্যাম্বুলেন্স বা ফায়ার সার্ভিসের জরুরি সহায়তার প্রয়োজনে কল করুন।',
    phone: '999',
    phones: [{label: 'হটলাইন নম্বর', number: '999'}],
  },
  {
    id: 'gov-consumer-rights-16121',
    category: 'other',
    name: 'জাতীয় ভোক্তা-অধিকার সংরক্ষণ অধিদপ্তর',
    area: '২৪ ঘণ্টা জাতীয় সরকারি সেবা',
    purposeOrIssue:
      'দোকানে পণ্যের অতিরিক্ত দাম রাখা, মেয়াদোত্তীর্ণ পণ্য বিক্রি, ওজনে কম দেওয়া বা ভেজাল সংক্রান্ত অভিযোগ জানাতে কল করুন।',
    phone: '16121',
    phones: [{label: 'হটলাইন নম্বর', number: '16121'}],
  },
  {
    id: 'gov-women-child-109',
    category: 'other',
    name: 'নারী ও শিশু নির্যাতন প্রতিরোধ হটলাইন',
    area: '২৪ ঘণ্টা জাতীয় সরকারি সেবা',
    purposeOrIssue:
      'নারী ও শিশু নির্যাতন, বাল্যবিবাহ বা সহিংসতার ঝুঁকিতে দ্রুত আইনি ও জরুরি সহায়তা পেতে কল করুন।',
    phone: '109',
    phones: [{label: 'হটলাইন নম্বর', number: '109'}],
  },
  {
    id: 'gov-acc-dudok-106',
    category: 'other',
    name: 'দুদক (দুর্নীতি দমন কমিশন) হটলাইন',
    area: 'জাতীয় সরকারি সেবা',
    purposeOrIssue:
      'সরকারি বা সংশ্লিষ্ট দপ্তরে ঘুষ, দুর্নীতি বা অনিয়মের অভিযোগ জানাতে কল করুন।',
    phone: '106',
    phones: [{label: 'হটলাইন নম্বর', number: '106'}],
  },
  {
    id: 'gov-disaster-warning-1090',
    category: 'other',
    name: 'দুর্যোগের আগাম বার্তা হটলাইন',
    area: 'জাতীয় সরকারি সেবা',
    purposeOrIssue:
      'বন্যা, ঘূর্ণিঝড় বা প্রাকৃতিক দুর্যোগের আগাম সতর্কবার্তা ও দুর্যোগকালীন তথ্য জানতে কল করুন।',
    phone: '1090',
    phones: [{label: 'হটলাইন নম্বর', number: '1090'}],
  },
  {
    id: 'gov-child-helpline-1098',
    category: 'other',
    name: 'শিশু সহায়তা লাইন',
    area: '২৪ ঘণ্টা জাতীয় সরকারি সেবা',
    purposeOrIssue:
      'ঝুঁকিতে থাকা শিশুদের সুরক্ষা, নির্যাতন বা জরুরি সহায়তার প্রয়োজনে কল করুন।',
    phone: '1098',
    phones: [{label: 'হটলাইন নম্বর', number: '1098'}],
  },
  {
    id: 'gov-narcotics-control',
    category: 'other',
    name: 'মাদকদ্রব্য নিয়ন্ত্রণ হটলাইন',
    area: 'জাতীয় সরকারি সেবা',
    purposeOrIssue:
      'মাদক কেনাবেচা, সেবন বা মাদক-সংক্রান্ত অপরাধ ও সহায়তার তথ্য জানাতে কল করুন।',
    phone: '01908888888',
    phones: [{label: 'হটলাইন নম্বর', number: '01908888888'}],
  },
  {
    id: 'gov-passport-batayon-16445',
    category: 'other',
    name: 'পাসপোর্ট বাতায়ন হটলাইন',
    area: 'জাতীয় সরকারি সেবা',
    purposeOrIssue:
      'পাসপোর্ট আবেদন, ফি, পুলিশ ভেরিফিকেশন বা ডেলিভারি সংক্রান্ত তথ্য ও সহায়তা পেতে কল করুন।',
    phone: '16445',
    phones: [{label: 'হটলাইন নম্বর', number: '16445'}],
  },
  {
    id: 'gov-probashi-call-center-16135',
    category: 'other',
    name: 'প্রবাসী কল সেন্টার',
    area: 'জাতীয় সরকারি সেবা',
    purposeOrIssue:
      'প্রবাসীদের অভিযোগ, ভিসা/কাগজপত্র সংক্রান্ত সহায়তা ও কল্যাণমূলক তথ্যের জন্য কল করুন।',
    phone: '16135',
    phones: [{label: 'হটলাইন নম্বর', number: '16135'}],
  },
  {
    id: 'gov-power-division-16999',
    category: 'other',
    name: 'বিদ্যুৎ বিভাগ সেবা সংক্রান্ত হটলাইন',
    area: 'জাতীয় সরকারি সেবা',
    purposeOrIssue:
      'বিদ্যুৎ খাত ও সেবা-সংক্রান্ত কেন্দ্রীয় তথ্য বা অভিযোগ নিবন্ধনের প্রয়োজনে কল করুন।',
    phone: '16999',
    phones: [{label: 'হটলাইন নম্বর', number: '16999'}],
  },
  {
    id: 'gov-labour-helpline-16357',
    category: 'other',
    name: 'শ্রমিক হেল্পলাইন',
    area: 'জাতীয় সরকারি সেবা',
    purposeOrIssue:
      'শ্রম অধিকার, কর্মক্ষেত্রের অভিযোগ বা শ্রমিক-সংক্রান্ত তথ্য ও সহায়তা পেতে কল করুন।',
    phone: '16357',
    phones: [{label: 'হটলাইন নম্বর', number: '16357'}],
  },
];

/**
 * ভৈরব পরিচিতি (About Bhairab) — প্রাকৃতিক বাংলায় সংক্ষিপ্ত ও তথ্যবহুল পরিচিতি
 */
export const ABOUT_BHAIRAB = {
  title: 'ভৈরব পরিচিতি',
  homeSubtitle: 'মেঘনার পাড়ের প্রাণের শহর',
  pageHeaderTitle: 'ভৈরব পরিচিতি ও অ্যাপ সম্পর্কে',
  subtitle:
    'কিশোরগঞ্জের প্রাণকেন্দ্র মেঘনা নদীর তীরে গড়ে ওঠা বাণিজ্যিক ও যোগাযোগের গুরুত্বপূর্ণ শহর।',
  keyFactsTitle: 'মূল তথ্যসমূহ',
  highlights: [
    {
      label: 'জেলা ও বিভাগ',
      value: 'কিশোরগঞ্জ জেলা, ঢাকা বিভাগ',
    },
    {
      label: 'প্রশাসনিক কাঠামো',
      value: '১টি পৌরসভা ও ৭টি ইউনিয়ন নিয়ে ভৈরব উপজেলা গঠিত',
    },
    {
      label: 'প্রধান নদী',
      value: 'মেঘনা নদী ও পুরাতন ব্রহ্মপুত্র নদ — ভৈরব এই দুই নদীর মিলনস্থলে অবস্থিত',
    },
    {
      label: 'ভৌগোলিক ও যোগাযোগ গুরুত্ব',
      value:
        'দেশের পূর্বাঞ্চল ও উত্তর-পূর্বাঞ্চলের অন্যতম প্রবেশদ্বার; সড়ক, রেল ও নৌপথের মিলনস্থল হওয়ায় যাতায়াত ও পণ্য পরিবহনে বিশেষভাবে গুরুত্বপূর্ণ',
    },
    {
      label: 'ভৈরব কেন বিখ্যাত',
      value:
        'মেঘনা নদীর পাড়ে বাংলাদেশের অন্যতম বড় নদীবন্দর ও রেলওয়ে জংশন। জুতা শিল্প, মাছের আড়ত ও পাইকারি হাট-বাজারের জন্য সারা দেশে পরিচিত',
    },
  ],
  landmarksTitle: 'পরিচিত স্থাপনা',
  landmarks: [
    'সৈয়দ নজরুল ইসলাম সেতু (মেঘনা সেতু)',
    'ভৈরব রেলওয়ে সেতু',
    'ভৈরব জংশন রেলওয়ে স্টেশন',
    'ভৈরব নদীবন্দর',
  ],
  appNoteTitle: 'অ্যাপ সম্পর্কে',
  appNoteBody:
    'ভৈরব সেবা অ্যাপ সম্পূর্ণ অফলাইন ও নাগরিক জরুরি যোগাযোগ অ্যাপ। বিপদের সময় ইন্টারনেট ছাড়াই যেন পুলিশ, ফায়ার সার্ভিস, অ্যাম্বুলেন্স, হাসপাতাল, বিদ্যুৎ ও অন্যান্য জরুরি নম্বরে এক ক্লিকেই কল করে সমস্যা সমাধান করতে পারে, এই উদ্দেশ্যেই ভৈরব সেবা তৈরি করা হয়েছে।',
  whatsappUrl: 'https://wa.me/8801733414031',
};

export const CONTACT_SUPPORT = {
  buttonLabel: 'যোগাযোগ',
  pageTitle: 'যোগাযোগ',
  pageSubtitle: 'তথ্য আপডেট ও পরামর্শ',
  questionTitle: 'আমাদের কেন মেসেজ করবেন?',
  reasons: [
    'কোনো নম্বর ভুল বা বন্ধ থাকলে',
    'নতুন কোনো জরুরি নম্বর বা সেবা যোগ করতে চাইলে',
    'অ্যাপে কোনো ভুল তথ্য থাকলে',
    'এবং আপনার মূল্যবান মতামত জানাতে',
  ],
  whatsappButtonLabel: 'হোয়াটসঅ্যাপে মেসেজ করুন',
  whatsappUrl: 'https://wa.me/8801733414031',
};

export const BLOOD_DONOR_INFO = {
  title: 'আপনি কি রক্ত দিতে চান?',
  body: 'ভৈরবে কারো রক্ত লাগলে আপনার এক ফোঁটা রক্ত কারো জীবন বাঁচাতে পারে।',
  actionNote:
    'রক্তদাতা হিসেবে নাম যুক্ত করতে হোমপেজের উপরে যোগাযোগ বাটনে ক্লিক করে আমাদের হোয়াটসঅ্যাপে মেসেজ করুন।',
};

/**
 * ইংরেজি সংখ্যাকে বাংলা অঙ্কে রূপান্তর (শুধু UI গণনার জন্য; ফোন নম্বর সবসময় ইংরেজি ডিজিটে থাকবে)
 */
const BENGALI_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];

export function toBengaliCount(num: number): string {
  return String(num).replace(/\d/g, (d) => BENGALI_DIGITS[Number(d)] ?? d);
}

/**
 * সার্চের সময় বাংলা ডিজিট (০-৯), সাধারণ বানান ভেদ (হাসপাতাল/হসপিটাল, ডা./ডাঃ, লক্ষ্মীপুর/লক্ষীপুর)
 * ও যতিচিহ্ন মিলিয়ে দ্রুত ফলাফল বের করার ফাংশন
 */
export function normalizeForSearch(text: string): string {
  return text
    .normalize('NFC')
    .toLowerCase()
    .replace(/[\u200C\u200D]/g, '')
    .replace(/[০-৯]/g, (ch) => String(BENGALI_DIGITS.indexOf(ch)))
    .replace(/য়/g, 'য়')
    .replace(/ড়/g, 'ড়')
    .replace(/ঢ়/g, 'ঢ়')
    .replace(/হসপিটাল/g, 'হাসপাতাল')
    .replace(/লক্ষ্মীপুর/g, 'লক্ষীপুর')
    .replace(/ডাঃ|ডা\./g, 'ডা')
    .replace(/[\s\-—–+().,:/]+/g, ' ')
    .trim();
}

/**
 * একটি কন্টাক্ট সার্চ কোয়েরির সাথে মিলছে কিনা তা যাচাই করে (স্পেসসহ ও স্পেসছাড়া উভয়ভাবে)
 */
export function matchesContactQuery(
  contact: ContactEntry,
  rawQuery: string,
  categoryTitle = '',
): boolean {
  const q = normalizeForSearch(rawQuery);
  if (!q) return true;

  const extraPhones = (contact.phones ?? [])
    .map((p) => `${p.label ?? ''} ${p.number} ${p.note ?? ''}`)
    .join(' ');

  const haystack = normalizeForSearch(
    `${contact.name} ${contact.purposeOrIssue ?? ''} ${contact.area ?? ''} ${contact.phone} ${contact.secondaryPhone ?? ''} ${extraPhones} ${categoryTitle}`,
  );

  if (haystack.includes(q)) return true;

  const compactQuery = q.replace(/\s+/g, '');
  const compactHaystack = haystack.replace(/\s+/g, '');
  return compactHaystack.includes(compactQuery);
}

/**
 * tel: লিঙ্কের জন্য পরিষ্কার ইংরেজি ডিজিট (0-9) নিশ্চিত করা
 */
export function sanitizePhoneForDial(phone: string): string {
  return phone.replace(/[^0-9+*#]/g, '');
}
