import type { CategoryId } from './categories';

export type StoryIconKey =
  | 'sparkles'
  | 'shirt'
  | 'moon'
  | 'sun'
  | 'heart'
  | 'feather'
  | 'crown'
  | 'ribbon';

export interface StorySlide {
  id: string;
  headline: string;
  caption: string;
  accentLabel: string;
  targetProductId: string;
  targetCategory?: CategoryId;
  gradientClass: string;
}

export interface StoryItem {
  id: string;
  title: string;
  icon: StoryIconKey;
  badge?: string;
  slides: StorySlide[];
}

export const STORIES: StoryItem[] = [
  {
    id: 'story-wrap-dress',
    title: 'پیراهن آوا',
    icon: 'sparkles',
    badge: 'جدید',
    slides: [
      {
        id: 'st-1-1',
        headline: 'پیراهن میدی چپ‌و‌راست مدل آوا',
        caption: 'پارچه لینن-ساتن خنک با کمربند قابل تنظیم و رنگ‌بندی رز خاکی و بژ شنی.',
        accentLabel: 'کالکشن پیراهن',
        targetProductId: 'luma-satin-wrap-dress',
        gradientClass: 'from-[#6F3A37] via-[#8E4F4B] to-[#B0706B]',
      },
      {
        id: 'st-1-2',
        headline: 'تنوع سایز S تا L با نمایش موجودی',
        caption: 'امکان بررسی دقیق سایز و رنگ دلخواه در صفحه جزئیات پیش از افزودن به سبد.',
        accentLabel: 'انتخاب سایز',
        targetProductId: 'luma-satin-wrap-dress',
        gradientClass: 'from-[#7A423F] via-[#985752] to-[#B87A74]',
      },
    ],
  },
  {
    id: 'story-sleep-set',
    title: 'لباس خواب',
    icon: 'moon',
    badge: 'ویژه',
    slides: [
      {
        id: 'st-2-1',
        headline: 'آرامش شبانه با ست ساتن مدل رویا',
        caption: 'تاپ دکمه‌دار و شلوارک راحت از ساتن نرم با مغزی‌دوزی ظریف شیری.',
        accentLabel: 'راحتی منزل',
        targetProductId: 'luma-satin-sleep-set',
        gradientClass: 'from-[#6A3634] via-[#884A46] to-[#A86A65]',
      },
    ],
  },
  {
    id: 'story-ribbed-crop',
    title: 'کراپ کبریتی',
    icon: 'shirt',
    slides: [
      {
        id: 'st-3-1',
        headline: 'کراپ یقه مربعی مدل صبا',
        caption: 'بافت کبریتی نرم و کشسان؛ گزینه‌ای ایده‌آل برای ست با دامن و شلوار فاق‌بلند.',
        accentLabel: 'کراپ و تاپ',
        targetProductId: 'luma-ribbed-crop-top',
        gradientClass: 'from-[#78403D] via-[#965752] to-[#B57772]',
      },
    ],
  },
  {
    id: 'story-pleated-skirt',
    title: 'دامن پلیسه',
    icon: 'feather',
    badge: 'جدید',
    slides: [
      {
        id: 'st-4-1',
        headline: 'دامن میدی پلیسه حریر مدل آیلین',
        caption: 'ریزش روان، آستر کامل و کمرکش راحت در رنگ‌های شامپاینی و رز پودری.',
        accentLabel: 'کالکشن دامن',
        targetProductId: 'luma-pleated-midi-skirt',
        gradientClass: 'from-[#723C39] via-[#92544F] to-[#B67872]',
      },
    ],
  },
  {
    id: 'story-floral-dress',
    title: 'پیراهن گلدار',
    icon: 'sun',
    slides: [
      {
        id: 'st-5-1',
        headline: 'طراوت روزهای گرم با پیراهن بهار',
        caption: 'نخ و لینن چاپ گل‌ریز با سرشانه‌های پاپیونی قابل گره‌زدن.',
        accentLabel: 'استایل بهاری',
        targetProductId: 'luma-floral-sundress',
        gradientClass: 'from-[#6B3835] via-[#8C4D49] to-[#AC6D68]',
      },
    ],
  },
  {
    id: 'story-satin-crop',
    title: 'کراپ ساتن',
    icon: 'crown',
    slides: [
      {
        id: 'st-6-1',
        headline: 'درخشش ملایم با کراپ نرگس',
        caption: 'بند اسپاگتی قابل تنظیم و دوخت دو لایه در بالاتنه برای استایل عصرانه.',
        accentLabel: 'مهمانی و کت',
        targetProductId: 'luma-satin-lace-crop',
        gradientClass: 'from-[#7A413E] via-[#9B5A55] to-[#BC7D77]',
      },
    ],
  },
  {
    id: 'story-cotton-lounge',
    title: 'پیراهن منزل',
    icon: 'heart',
    slides: [
      {
        id: 'st-7-1',
        headline: 'پیراهن خواب نخی مدل آرامش',
        caption: 'نخ پنبه ۱۰۰٪ تنفس‌پذیر با قواره آزاد برای ساعت‌های استراحت در خانه.',
        accentLabel: 'نخ پنبه خالص',
        targetProductId: 'luma-cotton-lounge-shirt',
        gradientClass: 'from-[#6E3936] via-[#8F514C] to-[#B0716C]',
      },
    ],
  },
  {
    id: 'story-scrunchie',
    title: 'اسکرانچی',
    icon: 'ribbon',
    slides: [
      {
        id: 'st-8-1',
        headline: 'کش‌موهای ساتن ضدگره لوما',
        caption: 'ست دو‌تایی رز خاکی و شامپاینی؛ ملایم با تار مو و هماهنگ با استایل شما.',
        accentLabel: 'اکسسوری مو',
        targetProductId: 'luma-satin-scrunchie-duo',
        gradientClass: 'from-[#663432] via-[#884945] to-[#A96863]',
      },
    ],
  },
];
