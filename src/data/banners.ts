import type { CategoryId } from './categories';

import heroDressesImg from '../assets/images/hero_luma_dresses_1796544765673.jpg';
import satinDressImg from '../assets/images/product_satin_dress_1796544765101.jpg';
import ribbedCropImg from '../assets/images/product_ribbed_crop_1796544765338.jpg';
import pleatedSkirtImg from '../assets/images/product_pleated_skirt_1796544767030.jpg';
import silkSleepwearImg from '../assets/images/product_silk_sleepwear_1796544765103.jpg';
import floralSundressImg from '../assets/images/product_floral_sundress_1796544766941.jpg';

export interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  targetProductId?: string;
  targetCategory?: CategoryId;
  image: string;
  gradientBg: string;
}

export interface PromoQuadCard {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
  surfaceGradient: string;
}

export interface PartnerBrand {
  id: string;
  name: string;
  subtitle: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-dresses',
    eyebrow: 'کالکشن جدید پیراهن لوما شاپ',
    title: 'ظرافت و لطافت در استایل روزانه',
    subtitle: 'پیراهن‌های میدی و گلدار با دوخت تمیز و پارچه‌های سبک برای بانوان و دختران خوش‌سلیقه',
    ctaLabel: 'مشاهده پیراهن آوا',
    targetProductId: 'luma-satin-wrap-dress',
    image: heroDressesImg,
    gradientBg: 'from-[#6F3A37] via-[#8E4F4A] to-[#B0706B]',
  },
  {
    id: 'slide-skirts',
    eyebrow: 'ست‌های دخترانه و زنانه',
    title: 'کراپ و دامن‌های پلیسه بهاری',
    subtitle: 'ترکیب کراپ‌های کبریتی یقه مربعی با دامن‌های حریر میدی برای استایلی شیک و راحت',
    ctaLabel: 'مشاهده دامن‌ها',
    targetCategory: 'skirts',
    image: pleatedSkirtImg,
    gradientBg: 'from-[#78403D] via-[#985752] to-[#B97B75]',
  },
  {
    id: 'slide-sleepwear',
    eyebrow: 'آرامش و زیبایی در منزل',
    title: 'لباس خواب‌های ساتن و نخی لطیف',
    subtitle: 'ست‌های دو‌تکه ساتن ابریشمی با مغزی‌دوزی ظریف برای خوابی آرام و دلنشین',
    ctaLabel: 'مشاهده لباس خواب‌ها',
    targetCategory: 'sleepwear',
    image: silkSleepwearImg,
    gradientBg: 'from-[#6A3634] via-[#8A4A46] to-[#AD6D68]',
  },
];

export const QUAD_BANNERS: PromoQuadCard[] = [
  {
    id: 'quad-dresses',
    tag: 'پیراهن زنانه و دخترانه',
    title: 'پیراهن‌های میدی و کلوش',
    subtitle: 'مناسب مهمانی و استفاده روزمره',
    categoryId: 'dresses',
    image: satinDressImg,
    surfaceGradient: 'from-[#6F3A37] via-[#8E4F4B] to-[#AE6F6A]',
  },
  {
    id: 'quad-crops',
    tag: 'کراپ و تاپ',
    title: 'کراپ‌های کبریتی و ساتن',
    subtitle: 'فرم زیبا برای ست‌های روزانه',
    categoryId: 'crops',
    image: ribbedCropImg,
    surfaceGradient: 'from-[#7B4340] via-[#9B5C57] to-[#BC7E78]',
  },
  {
    id: 'quad-skirts',
    tag: 'دامن‌های لطیف',
    title: 'دامن پلیسه و لینن',
    subtitle: 'ریزش روان با آستر راحت',
    categoryId: 'skirts',
    image: pleatedSkirtImg,
    surfaceGradient: 'from-[#733D3A] via-[#91524E] to-[#B3736E]',
  },
  {
    id: 'quad-sleepwear',
    tag: 'راحتی در منزل',
    title: 'ست لباس خواب ساتن',
    subtitle: 'پارچه نرم و خنک شبانه',
    categoryId: 'sleepwear',
    image: silkSleepwearImg,
    surfaceGradient: 'from-[#663432] via-[#864744] to-[#A66560]',
  },
];

export const PARTNER_BRANDS_ROW_1: PartnerBrand[] = [
  { id: 'c-satin', name: 'Luma Satin', subtitle: 'ساتن مات و لطیف شبانه' },
  { id: 'c-linen', name: 'Luma Linen', subtitle: 'الیاف طبیعی و خنک روزمره' },
  { id: 'c-ribbed', name: 'Luma Ribbed', subtitle: 'بافت کبریتی نرم و کشسان' },
  { id: 'c-pastel', name: 'Luma Pastel', subtitle: 'طیف رنگ‌های ملایم زنانه' },
  { id: 'c-home', name: 'Luma Home', subtitle: 'پوشاک راحت و زیبای منزل' },
  { id: 'c-floral', name: 'Luma Floral', subtitle: 'طرح‌های گلدار بهاری' },
];

export const PARTNER_BRANDS_ROW_2: PartnerBrand[] = [
  { id: 'c-chiffon', name: 'Luma Chiffon', subtitle: 'حریر پلیسه و سبک' },
  { id: 'c-cotton', name: 'Luma Cotton', subtitle: 'نخ پنبه تنفس‌پذیر' },
  { id: 'c-midi', name: 'Luma Midi', subtitle: 'پیراهن و دامن‌های میدی' },
  { id: 'c-evening', name: 'Luma Evening', subtitle: 'استایل عصرانه و دورهمی' },
  { id: 'c-casual', name: 'Luma Casual', subtitle: 'ساده و کاربردی روزانه' },
  { id: 'c-silk', name: 'Luma Touch', subtitle: 'دوخت تمیز و ظریف' },
];

export const CATEGORY_SPOTLIGHT_BANNERS: {
  id: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
}[] = [
  {
    id: 'spot-dresses',
    title: 'پیراهن‌های روزمره و بهاری',
    subtitle: 'از برش‌های چپ‌و‌راست تا مدل‌های گلدار بندپاپیونی',
    categoryId: 'dresses',
    image: floralSundressImg,
  },
  {
    id: 'spot-sleepwear',
    title: 'ست‌های لباس خواب و راحتی',
    subtitle: 'ساتن لطیف و نخ‌پنبه خنک برای استراحت باکیفیت',
    categoryId: 'sleepwear',
    image: silkSleepwearImg,
  },
];
