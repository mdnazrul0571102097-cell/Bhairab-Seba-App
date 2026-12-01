export interface TrainScheduleItem {
  name: string;
  departure: string;
  departureNote?: string;
  arrival: string;
  offDay?: string;
}

export interface TrainRouteSection {
  id: string;
  title: string;
  trains: TrainScheduleItem[];
}

export interface BusRouteItem {
  name: string;
  destination?: string;
}

export interface BusRouteSection {
  id: string;
  title: string;
  buses: BusRouteItem[];
}

export const TRAIN_WARNING_TEXT =
  'দয়া করে মনে রাখবেন, দুর্যোগ বা জরুরি কারণে ট্রেনের সময়সূচি পরিবর্তন বা বন্ধও থাকতে পারে। তাই যাত্রার আগে নিশ্চিত হয়ে নিন এবং নির্ধারিত সময়ের ৩০ মিনিট আগে স্টেশনে পৌঁছান।';

export const BUS_INFO_TEXT =
  'ভৈরব বাস স্ট্যান্ড থেকে ঢাকার উদ্দেশ্যে প্রায় ৩০ মিনিট পর পর বাস ছেড়ে যায় এবং অনেক সময় নির্ভর করে যাত্রীদের ওপর।';

export const RENT_A_CAR_WARNING_TEXT =
  'গাড়ি ভাড়া করার আগে অবশ্যই ভাড়া, গন্তব্য, সময় এবং এসি/নন-এসি সম্পর্কে ফোনে কথা বলে নিশ্চিত হয়ে নিন। অগ্রিম টাকা পাঠানোর আগে ভালোভাবে যাচাই করে নিন। কোনো সমস্যা হলে ভৈরব সেবা কর্তৃপক্ষ দায়ী থাকবে না।';

export const TRAIN_ROUTE_SECTIONS: TrainRouteSection[] = [
  {
    id: 'bhairab-to-dhaka',
    title: 'ভৈরব থেকে ঢাকার উদ্দেশ্যে ছেড়ে যাওয়া ট্রেনের সময়সূচি',
    trains: [
      {
        name: 'তূর্ণা এক্সপ্রেস (৭৪১)',
        departure: 'ভোর ৩:৩৩',
        arrival: 'ভোর ৫:১০',
      },
      {
        name: 'উপবন এক্সপ্রেস (৭৪০)',
        departure: 'ভোর ৪:০৬',
        arrival: 'ভোর ৫:৪০',
        offDay: 'বুধবার (বৃহস্পতিবার ভোর)',
      },
      {
        name: 'ঢাকা মেইল (১ আপ)',
        departure: 'ভোর ৪:৩১',
        arrival: 'সকাল ৭:০০',
      },
      {
        name: 'তিতাস কমিউটার (৩৩)',
        departure: 'ভোর ৫:৫২',
        arrival: 'সকাল ৮:৩৫',
      },
      {
        name: 'নরসিংদী কমিউটার (১)',
        departure: 'সকাল ৬:৪৫',
        arrival: 'সকাল ৯:০৫',
      },
      {
        name: 'এগারো সিন্ধুর প্রভাতী (৭৩৮)',
        departure: 'সকাল ৮:২০',
        arrival: 'সকাল ১০:৩৫',
      },
      {
        name: 'চট্টলা এক্সপ্রেস (৮০১)',
        departure: 'সকাল ১০:৫৩',
        arrival: 'দুপুর ১২:৪০',
        offDay: 'মঙ্গলবার',
      },
      {
        name: 'কালনি এক্সপ্রেস (৭৭৪)',
        departure: 'সকাল ১১:১৩',
        arrival: 'দুপুর ১২:৫৫',
        offDay: 'শুক্রবার',
      },
      {
        name: 'তিতাস কমিউটার (৩৫)',
        departure: 'দুপুর ১:৩৬',
        arrival: 'বিকাল ৩:৩০',
      },
      {
        name: 'এগারো সিন্ধুর গোধূলি (৭৫০)',
        departure: 'বিকাল ৩:০০',
        arrival: 'বিকাল ৪:৪৫',
        offDay: 'বুধবার',
      },
      {
        name: 'কর্ণফুলী কমিউটার (৩ আপ)',
        departure: 'বিকাল ৩:৩৫',
        arrival: 'সন্ধ্যা ৬:২০',
      },
      {
        name: 'মহানগর এক্সপ্রেস (৭২১)',
        departure: 'বিকাল ৫:৫৭',
        arrival: 'সন্ধ্যা ৬:৪০',
        offDay: 'রবিবার',
      },
      {
        name: 'কিশোরগঞ্জ এক্সপ্রেস (৭৮২)',
        departure: 'বিকাল ৫:৪৮',
        arrival: 'রাত ৮:০০',
        offDay: 'মঙ্গলবার',
      },
      {
        name: 'মহানগর গোধূলি (৭০৩)',
        departure: 'সন্ধ্যা ৭:০৮',
        arrival: 'রাত ৮:৪৫',
      },
      {
        name: 'পারাবত এক্সপ্রেস (৭১০)',
        departure: 'রাত ৮:৫৮',
        arrival: 'রাত ১০:৪০',
        offDay: 'সোমবার',
      },
    ],
  },
  {
    id: 'dhaka-to-bhairab',
    title: 'ঢাকা কমলাপুর থেকে ভৈরবের উদ্দেশ্যে ছেড়ে আসা ট্রেনের সময়সূচি',
    trains: [
      {
        name: 'পারাবত এক্সপ্রেস (৭০৯)',
        departure: 'সকাল ৬:৩০',
        arrival: 'সকাল ৮:০৩',
        offDay: 'সোমবার',
      },
      {
        name: 'এগারো সিন্ধুর প্রভাতী (৭৩৭)',
        departure: 'সকাল ৭:১৫',
        arrival: 'সকাল ৮:৫৩',
        offDay: 'বুধবার',
      },
      {
        name: 'মহানগর প্রভাতী (৭০৪)',
        departure: 'সকাল ৭:৪৫',
        arrival: 'সকাল ৯:১৬',
      },
      {
        name: 'কর্ণফুলী কমিউটার (৪)',
        departure: 'সকাল ৮:৪৫',
        arrival: 'সকাল ১১:৪৫',
      },
      {
        name: 'তিতাস কমিউটার (৩৪)',
        departure: 'সকাল ৯:৪৫',
        arrival: 'সকাল ১১:৫৬',
      },
      {
        name: 'কিশোরগঞ্জ এক্সপ্রেস (৭৮১)',
        departure: 'সকাল ১০:৩০',
        arrival: 'দুপুর ১২:১৫',
        offDay: 'মঙ্গলবার',
      },
      {
        name: 'চট্টলা এক্সপ্রেস (৮০২)',
        departure: 'দুপুর ২:১৫',
        arrival: 'বিকাল ৩:৫৭',
        offDay: 'শুক্রবার',
      },
      {
        name: 'উপকূল এক্সপ্রেস (৭১২)',
        departure: 'বিকাল ৩:১০',
        arrival: 'বিকাল ৪:৫০',
        offDay: 'বুধবার',
      },
      {
        name: 'তিতাস কমিউটার (৩৬)',
        departure: 'বিকাল ৫:৪৫',
        arrival: 'রাত ৮:১৮',
      },
      {
        name: 'নরসিংদী কমিউটার (৪)',
        departure: 'সন্ধ্যা ৬:৩০',
        arrival: 'রাত ৯:১০',
      },
      {
        name: 'এগারো সিন্ধুর গোধূলি (৭৪৯)',
        departure: 'সন্ধ্যা ৬:৪৫',
        arrival: 'রাত ৮:৩০',
      },
      {
        name: 'মহানগর এক্সপ্রেস (৭২২)',
        departure: 'রাত ৯:২০',
        arrival: 'রাত ১১:০০',
        offDay: 'রবিবার',
      },
      {
        name: 'উপবন এক্সপ্রেস (৭৩৯)',
        departure: 'রাত ১০:০০',
        arrival: 'রাত ১১:৪০',
        offDay: 'বুধবার',
      },
      {
        name: 'তূর্ণা এক্সপ্রেস (৭৪২)',
        departure: 'রাত ১১:১৫',
        arrival: 'রাত ১২:৪৯',
      },
      {
        name: 'চট্টগ্রাম মেইল (২)',
        departure: 'রাত ১১:৪৫',
        arrival: 'রাত ১:৪০',
      },
    ],
  },
  {
    id: 'bhairab-to-kishoreganj',
    title: 'ভৈরব ➔ কিশোরগঞ্জ',
    trains: [
      {
        name: 'এগারসিন্দুর প্রভাতী (৭৩৭)',
        departure: 'সকাল ৯:১৩',
        arrival: 'সকাল ১১:১০',
        offDay: 'বুধবার',
      },
      {
        name: 'কিশোরগঞ্জ এক্সপ্রেস (৭৮১)',
        departure: 'দুপুর ১২:৩৫',
        arrival: 'দুপুর ২:১০',
        offDay: 'মঙ্গলবার',
      },
      {
        name: 'এগারসিন্দুর গোধূলি (৭৪৯)',
        departure: 'রাত ৮:৫০',
        arrival: 'রাত ১০:৪০',
      },
    ],
  },
  {
    id: 'bhairab-to-sylhet',
    title: 'ভৈরব ➔ সিলেট',
    trains: [
      {
        name: 'পারাবত এক্সপ্রেস (৭০৯)',
        departure: 'সকাল ৮:০৩',
        departureNote: 'ঢাকা ছাড়ে ৬:৩০',
        arrival: 'দুপুর ১:০০',
        offDay: 'সোমবার',
      },
      {
        name: 'জয়ন্তিকা এক্সপ্রেস (৭১৭)',
        departure: 'দুপুর ১২:৪৫*',
        departureNote: 'ঢাকা ছাড়ে ১১:১৫',
        arrival: 'সন্ধ্যা ৭:০০',
        offDay: 'মঙ্গলবার',
      },
      {
        name: 'কালনী এক্সপ্রেস (৭৭৩)',
        departure: 'বিকাল ৪:২০*',
        departureNote: 'ঢাকা ছাড়ে ২:৫৫',
        arrival: 'রাত ৯:৩০',
        offDay: 'শুক্রবার',
      },
      {
        name: 'উপবন এক্সপ্রেস (৭৩৯)',
        departure: 'রাত ১১:৪৩',
        arrival: 'ভোর ৫:০০',
        offDay: 'বুধবার',
      },
    ],
  },
  {
    id: 'bhairab-to-chattogram',
    title: 'ভৈরব ➔ চট্টগ্রাম',
    trains: [
      {
        name: 'মহানগর প্রভাতী (৭০৪)',
        departure: 'সকাল ৯:১৬',
        arrival: 'দুপুর ১:৩৫',
      },
      {
        name: 'কর্ণফুলী কমিউটার (৪)',
        departure: 'সকাল ১১:৪৫',
        arrival: 'সন্ধ্যা ৬:৩০*',
      },
      {
        name: 'চট্টলা এক্সপ্রেস (৮০২)',
        departure: 'বিকাল ৩:৫৭',
        arrival: 'রাত ৮:৩০',
        offDay: 'শুক্রবার',
      },
      {
        name: 'মহানগর এক্সপ্রেস (৭২২)',
        departure: 'রাত ১০:১১',
        arrival: 'রাত ২:৪০',
        offDay: 'রবিবার',
      },
      {
        name: 'তূর্ণা এক্সপ্রেস (৭৪২)',
        departure: 'রাত ১২:৪৯',
        arrival: 'ভোর ৫:১৫',
      },
      {
        name: 'চট্টগ্রাম মেইল (২)',
        departure: 'রাত ১:৪০',
        arrival: 'সকাল ৭:৩০*',
      },
    ],
  },
  {
    id: 'bhairab-to-coxsbazar',
    title: 'ভৈরব ➔ কক্সবাজার এবং ফিরতি ট্রেনের সময়সূচি',
    trains: [
      {
        name: 'মহানগর এক্সপ্রেস (৭২২) — ভৈরব ➔ কক্সবাজার',
        departure: 'রাত ১০:১১',
        arrival: 'ভোর ৬:০০',
        offDay: 'রবিবার',
      },
      {
        name: 'মহানগর এক্সপ্রেস (৭২১) — কক্সবাজার ➔ ভৈরব',
        departure: 'সকাল ৯:০০',
        arrival: 'বিকাল ৪:৫৭',
        offDay: 'রবিবার',
      },
    ],
  },
];

export const BUS_ROUTE_SECTIONS: BusRouteSection[] = [
  {
    id: 'bus-bhairab-to-dhaka',
    title: 'ভৈরব থেকে ঢাকা',
    buses: [
      {
        name: 'চলনবিল পরিবহন',
        destination: 'ভৈরব থেকে মহাখালী',
      },
      {
        name: 'যাতায়াত পরিবহন',
        destination: 'ভৈরব থেকে মহাখালী / সায়েদাবাদ / গোলাপবাগ',
      },
      {
        name: 'বিআরটিসি',
        destination: 'ভৈরব থেকে মহাখালী',
      },
      {
        name: 'অনন্যা সুপার / ক্লাসিক',
        destination: 'ভৈরব থেকে সায়েদাবাদ / গোলাপবাগ',
      },
      {
        name: 'তিতাস, ইকোনো, রয়েল কোচ, তিশা',
        destination: 'ব্রাহ্মণবাড়িয়া থেকে এসে ভৈরব হয়ে সায়েদাবাদ / মহাখালী',
      },
      {
        name: 'এনা, হানিফ, শ্যামলী, ইউনিক',
        destination: 'সিলেট থেকে এসে ভৈরব হয়ে সায়েদাবাদ / মহাখালী',
      },
    ],
  },
  {
    id: 'bus-bhairab-to-kishoreganj',
    title: 'ভৈরব থেকে কিশোরগঞ্জ',
    buses: [
      {name: 'যাতায়াত পরিবহন'},
      {name: 'অনন্যা সুপার / শ্যামল ছায়া'},
      {name: 'লোকাল বাস ও সিএনজি'},
    ],
  },
  {
    id: 'bus-bhairab-to-brahmanbaria',
    title: 'ভৈরব থেকে ব্রাহ্মণবাড়িয়া',
    buses: [{name: 'তিতাস ট্রান্সপোর্ট / ইকোনো / রয়েল কোচ / তিশা'}],
  },
  {
    id: 'bus-bhairab-to-sylhet',
    title: 'ভৈরব থেকে সিলেট',
    buses: [
      {
        name: 'এনা পরিবহন / হানিফ এন্টারপ্রাইজ / ইউনিক পরিবহন / শ্যামলী পরিবহন / গ্রীন লাইন',
      },
    ],
  },
];
