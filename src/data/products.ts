import type { CategoryId } from './categories';

import satinDressImg from '../assets/images/product_satin_dress_1796544765101.jpg';
import ribbedCropImg from '../assets/images/product_ribbed_crop_1796544765338.jpg';
import pleatedSkirtImg from '../assets/images/product_pleated_skirt_1796544767030.jpg';
import silkSleepwearImg from '../assets/images/product_silk_sleepwear_1796544765103.jpg';
import floralSundressImg from '../assets/images/product_floral_sundress_1796544766941.jpg';
import satinCropSvg from '../assets/images/product_satin_crop.svg';
import linenSkirtSvg from '../assets/images/product_linen_skirt.svg';
import cottonPajamaSvg from '../assets/images/product_cotton_pajama.svg';
import silkScrunchieSvg from '../assets/images/product_silk_scrunchie.svg';

export interface ProductVariant {
  id: string;
  label: string;
  colorName: string;
  colorHex: string;
  optionGroupLabel: string;
  optionValue: string;
  price: number;
  originalPrice?: number;
  stock: number;
  image: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductFaq {
  question: string;
  answer: string;
}

export interface Product {
  id: string;
  title: string;
  englishModel: string;
  brandName: string;
  categoryId: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  image: string;
  gallery: string[];
  hasVariants: boolean;
  variants: ProductVariant[];
  shortDescription: string;
  fullDescription: string;
  specs: ProductSpec[];
  faqs: ProductFaq[];
  isSpecialOffer?: boolean;
  specialBadge?: string;
  bestSellerRank?: number;
}

export const PRODUCTS: Product[] = [
  {
    id: 'luma-satin-wrap-dress',
    title: 'پیراهن میدی چپ‌و‌راست لینن-ساتن مدل آوا',
    englishModel: 'Luma Ava Wrap Midi Dress',
    brandName: 'Luma Shop',
    categoryId: 'dresses',
    categoryLabel: 'پیراهن زنانه و دخترانه',
    image: satinDressImg,
    gallery: [satinDressImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'پیشنهاد ویژه',
    bestSellerRank: 1,
    shortDescription:
      'پیراهن میدی چپ‌و‌راست با آستین کلوش ظریف، کمربند هم‌جنس و دوخت لطیف برای مهمانی و استایل روزمره.',
    fullDescription:
      'مدل آوا یک پیراهن نمونه برای نمایش انتخاب رنگ و سایز پوشاک زنانه در فروشگاه لوما شاپ است. یقه هفت متعادل و کمربند قابل تنظیم در قسمت کمر، فرم طبیعی و راحتی برای استفاده روزانه و دورهمی‌های عصرانه فراهم می‌کند. اطلاعات و موجودی این صفحه به‌صورت نمونه درج شده است.',
    variants: [
      {
        id: 'ava-rose-s',
        label: 'رز خاکی · سایز S (۳۶ تا ۳۸)',
        colorName: 'رز خاکی',
        colorHex: '#C6847E',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز S (۳۶-۳۸)',
        price: 1680000,
        originalPrice: 1950000,
        stock: 8,
        image: satinDressImg,
      },
      {
        id: 'ava-rose-m',
        label: 'رز خاکی · سایز M (۳۸ تا ۴۰)',
        colorName: 'رز خاکی',
        colorHex: '#C6847E',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز M (۳۸-۴۰)',
        price: 1680000,
        originalPrice: 1950000,
        stock: 5,
        image: satinDressImg,
      },
      {
        id: 'ava-sand-l',
        label: 'بژ شنی · سایز L (۴۰ تا ۴۲)',
        colorName: 'بژ شنی',
        colorHex: '#C9B39F',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز L (۴۰-۴۲)',
        price: 1720000,
        stock: 0,
        image: satinDressImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'ترکیب ویسکوز نرم و لینن خنک بدون آبرفت' },
      { label: 'تن‌خور', value: 'کمر جمع‌شونده با بند و دامن کلوش آزاد' },
      { label: 'قد پیراهن', value: 'حدود ۱۱۵ سانتی‌متر (میدی)' },
      { label: 'مدل آستین', value: 'آستین کوتاه پروانه‌ای' },
      { label: 'نحوه شست‌وشو', value: 'شست‌وشوی ملایم با آب سرد و بدون سفیدکننده' },
    ],
    faqs: [
      {
        question: 'آیا کمربند پیراهن قابلیت تنظیم اندازه در ناحیه کمر را دارد؟',
        answer: 'بله، در این مدل نمونه طراحی چپ‌و‌راست و بند کمر اجازه می‌دهد فیت لباس را دقیقاً متناسب با فرم بدن تنظیم کنید.',
      },
      {
        question: 'چطور سایز مناسب خود را انتخاب کنم؟',
        answer: 'سایز S برای سایزهای ۳۶ تا ۳۸، سایز M برای ۳۸ تا ۴۰ و سایز L برای ۴۰ تا ۴۲ در نظر گرفته شده است.',
      },
    ],
  },
  {
    id: 'luma-ribbed-crop-top',
    title: 'کراپ آستین‌بلند کبریتی یقه مربعی مدل صبا',
    englishModel: 'Luma Saba Ribbed Crop',
    brandName: 'Luma Shop',
    categoryId: 'crops',
    categoryLabel: 'کراپ و تاپ',
    image: ribbedCropImg,
    gallery: [ribbedCropImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 2,
    shortDescription:
      'کراپ کبریتی نرم و کشسان با یقه مربعی ظریف، مناسب ست کردن با دامن‌های میدی و شلوارهای فاق‌بلند.',
    fullDescription:
      'کراپ مدل صبا با بافت کبریتی لطیف و انعطاف‌پذیر، گزینه‌ای کاربردی برای استایل مینیمال روزانه دخترانه و زنانه است. برش تمیز یقه مربعی و آستین بلند جذب باعث می‌شود به‌تنهایی یا زیر کت‌های سبک به‌خوبی بنشیند.',
    variants: [
      {
        id: 'saba-ivory-s',
        label: 'شیری استخوانی · سایز S',
        colorName: 'شیری استخوانی',
        colorHex: '#EFE9DD',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز S (۳۶-۳۸)',
        price: 780000,
        originalPrice: 920000,
        stock: 14,
        image: ribbedCropImg,
      },
      {
        id: 'saba-ivory-m',
        label: 'شیری استخوانی · سایز M',
        colorName: 'شیری استخوانی',
        colorHex: '#EFE9DD',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز M (۳۸-۴۰)',
        price: 780000,
        originalPrice: 920000,
        stock: 9,
        image: ribbedCropImg,
      },
      {
        id: 'saba-mocha-m',
        label: 'موکا ملایم · سایز M',
        colorName: 'موکا ملایم',
        colorHex: '#8E6D62',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز M (۳۸-۴۰)',
        price: 810000,
        stock: 6,
        image: ribbedCropImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'نخ پنبه کبریتی دارای ۵٪ الیاف کشسان' },
      { label: 'مدل یقه', value: 'مربعی باز و ظریف' },
      { label: 'قد کراپ', value: 'حدود ۴۳ سانتی‌متر' },
      { label: 'نحوه شست‌وشو', value: 'شست‌وشو با دست یا دور ملایم لباس‌شویی در ۳۰ درجه' },
    ],
    faqs: [
      {
        question: 'آیا پارچه رنگ شیری بدن‌نما است؟',
        answer: 'بافت کبریتی این مدل نمونه با تراکم مناسب طراحی شده تا زیر نور روز پوشش مطلوبی داشته باشد.',
      },
    ],
  },
  {
    id: 'luma-pleated-midi-skirt',
    title: 'دامن میدی پلیسه حریر آستردار مدل آیلین',
    englishModel: 'Luma Aylin Pleated Skirt',
    brandName: 'Luma Shop',
    categoryId: 'skirts',
    categoryLabel: 'دامن',
    image: pleatedSkirtImg,
    gallery: [pleatedSkirtImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 3,
    shortDescription:
      'دامن میدی پلیسه ریز با حریر سبک، کمر کش پهن راحت و آستر لطیف برای حرکت روان و شیک.',
    fullDescription:
      'دامن پلیسه مدل آیلین با ریزش نرم پارچه حریر و پلیسه منظم، استایلی زنانه و آرامش‌بخش برای قرارهای روزانه، کافه و مهمانی می‌سازد. ترکیب آن با کراپ‌های کبریتی یا شومیزهای ساده بسیار چشم‌نواز است.',
    variants: [
      {
        id: 'aylin-champagne-sm',
        label: 'شامپاینی · سایز S-M (۳۶ تا ۴۰)',
        colorName: 'شامپاینی',
        colorHex: '#D6B997',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز S-M (۳۶-۴۰)',
        price: 1290000,
        originalPrice: 1490000,
        stock: 11,
        image: pleatedSkirtImg,
      },
      {
        id: 'aylin-rose-ml',
        label: 'رز پودری · سایز M-L (۴۰ تا ۴۴)',
        colorName: 'رز پودری',
        colorHex: '#C99893',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز M-L (۴۰-۴۴)',
        price: 1290000,
        stock: 7,
        image: pleatedSkirtImg,
      },
    ],
    specs: [
      { label: 'جنس رویه و آستر (نمونه)', value: 'حریر کرپ سبک به همراه آستر ویسکوز ضدتعریق' },
      { label: 'فرم کمر', value: 'کمرکش ظریف و راحت' },
      { label: 'قد دامن', value: 'حدود ۸۴ سانتی‌متر' },
      { label: 'نگهداری', value: 'آویزان روی چوب‌لباسی بدون نیاز به اتوی مستقیم روی پلیسه' },
    ],
    faqs: [
      {
        question: 'آیا دامن آستر کامل دارد؟',
        answer: 'بله، این مدل نمونه دارای آستر هم‌رنگ و نرم است تا بدون دید و با راحتی کامل پوشیده شود.',
      },
    ],
  },
  {
    id: 'luma-satin-sleep-set',
    title: 'ست لباس خواب دو‌تکه ساتن ابریشمی مدل رویا',
    englishModel: 'Luma Roya Satin Sleep Set',
    brandName: 'Luma Shop',
    categoryId: 'sleepwear',
    categoryLabel: 'لباس خواب و راحتی',
    image: silkSleepwearImg,
    gallery: [silkSleepwearImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'محبوب منزل',
    bestSellerRank: 4,
    shortDescription:
      'ست پیراهن یقه انگلیسی و شلوارک راحت از ساتن نرم با مغزی‌دوزی شیری برای استراحت شبانه.',
    fullDescription:
      'ست خواب دو‌تکه رویا با درخشش ملایم ساتن لطیف و نوار‌دوزی ظریف یقه و آستین، حس سبکی و خنکی دلپذیری در منزل ایجاد می‌کند. شلوارک کمرکش بنددار این ست برای آزادی حرکت و خواب راحت طراحی شده است.',
    variants: [
      {
        id: 'roya-mauve-s',
        label: 'یاسی رز · سایز S (۳۶-۳۸)',
        colorName: 'یاسی رز',
        colorHex: '#B78893',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز S (۳۶-۳۸)',
        price: 1150000,
        originalPrice: 1380000,
        stock: 15,
        image: silkSleepwearImg,
      },
      {
        id: 'roya-mauve-m',
        label: 'یاسی رز · سایز M (۳۸-۴۰)',
        colorName: 'یاسی رز',
        colorHex: '#B78893',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز M (۳۸-۴۰)',
        price: 1150000,
        originalPrice: 1380000,
        stock: 10,
        image: silkSleepwearImg,
      },
      {
        id: 'roya-ivory-l',
        label: 'شیری صدفی · سایز L (۴۰-۴۲)',
        colorName: 'شیری صدفی',
        colorHex: '#E9DFD5',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز L (۴۰-۴۲)',
        price: 1190000,
        stock: 4,
        image: silkSleepwearImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'ساتن مات ابریشمی لطیف و خنک' },
      { label: 'اقلام ست', value: 'تاپ دکمه‌دار آستین‌کوتاه + شلوارک جیب‌دار' },
      { label: 'جزئیات دوخت', value: 'مغزی‌دوزی هم‌راستا در یقه، جیب و لبه آستین' },
      { label: 'نحوه شست‌وشو', value: 'شست‌وشوی ملایم با آب سرد و خشک‌کردن روی رخت‌آویز' },
    ],
    faqs: [
      {
        question: 'آیا پارچه ساتن این ست پرز یا الکتریسیته ساکن ایجاد می‌کند؟',
        answer: 'در این مدل نمونه از ساتن نرم با ترکیب الیاف سبک استفاده شده تا روی پوست لطیف و خنک باقی بماند.',
      },
    ],
  },
  {
    id: 'luma-floral-sundress',
    title: 'پیراهن نخی-لینن گلدار بندپاپیونی مدل بهار',
    englishModel: 'Luma Bahar Floral Dress',
    brandName: 'Luma Shop',
    categoryId: 'dresses',
    categoryLabel: 'پیراهن زنانه و دخترانه',
    image: floralSundressImg,
    gallery: [floralSundressImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 5,
    shortDescription:
      'پیراهن دخترانه و زنانه بندپاپیونی با طرح گل‌ریز بهاری، دکمه‌های تزیینی جلو و دامن طبقه‌ای خنک.',
    fullDescription:
      'مدل بهار با سرشانه‌های پاپیونی قابل گره‌زدن و برش دامن سه‌طبقه، استایلی شاداب و لطیف برای روزهای گرم و سفر می‌سازد. پارچه نخی تنفس‌پذیر آن راحتی کامل در طول روز را تضمین می‌کند.',
    variants: [
      {
        id: 'bahar-sage-s',
        label: 'سبز مریم‌گلی گلدار · سایز S',
        colorName: 'سبز مریم‌گلی',
        colorHex: '#93A28E',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز S (۳۶-۳۸)',
        price: 1450000,
        originalPrice: 1690000,
        stock: 9,
        image: floralSundressImg,
      },
      {
        id: 'bahar-sage-m',
        label: 'سبز مریم‌گلی گلدار · سایز M',
        colorName: 'سبز مریم‌گلی',
        colorHex: '#93A28E',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز M (۳۸-۴۰)',
        price: 1450000,
        originalPrice: 1690000,
        stock: 6,
        image: floralSundressImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'نخ‌پنبه و لینن چاپ دیجیتال با لطافت بالا' },
      { label: 'بند سرشانه', value: 'پاپیونی با قابلیت تنظیم ارتفاع بالاتنه' },
      { label: 'قد پیراهن', value: 'حدود ۱۲۰ سانتی‌متر' },
    ],
    faqs: [
      {
        question: 'آیا بندهای سرشانه قابل باز و بسته شدن هستند؟',
        answer: 'بله، بندهای سرشانه به‌صورت پاپیون بسته می‌شوند و امکان تنظیم قد بالاتنه را می‌دهند.',
      },
    ],
  },
  {
    id: 'luma-satin-lace-crop',
    title: 'کراپ بنداسپاگتی ساتن یقه آبشاری مدل نرگس',
    englishModel: 'Luma Narges Satin Crop',
    brandName: 'Luma Shop',
    categoryId: 'crops',
    categoryLabel: 'کراپ و تاپ',
    image: satinCropSvg,
    gallery: [satinCropSvg],
    hasVariants: true,
    bestSellerRank: 6,
    shortDescription:
      'کراپ ساتن سبک با بندهای ظریف قابل تنظیم و ریزش یقه نرم، مناسب استایل زیر کت و مهمانی.',
    fullDescription:
      'کراپ مدل نرگس با بافت براق ملایم ساتن و بندهای نازک قابل تنظیم، گزینه‌ای شیک برای ست کردن با دامن میدی یا شلوار کتان است.',
    variants: [
      {
        id: 'narges-rose-s',
        label: 'گلبهی رز · سایز S',
        colorName: 'گلبهی رز',
        colorHex: '#C97E78',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز S (۳۶-۳۸)',
        price: 690000,
        originalPrice: 820000,
        stock: 12,
        image: satinCropSvg,
      },
      {
        id: 'narges-pearl-m',
        label: 'صدفی روشن · سایز M',
        colorName: 'صدفی روشن',
        colorHex: '#EAE2DA',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز M (۳۸-۴۰)',
        price: 690000,
        stock: 7,
        image: satinCropSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'ساتن ال‌ایکس سبک دو لایه در قسمت بالاتنه' },
      { label: 'بند', value: 'بند اسپاگتی دارای رگلاژ تنظیم طول' },
      { label: 'قد کار', value: 'حدود ۳۸ سانتی‌متر بدون احتساب بند' },
    ],
    faqs: [],
  },
  {
    id: 'luma-linen-button-skirt',
    title: 'دامن دکمه‌دار لینن کمرکش مدل گندم',
    englishModel: 'Luma Gandom Linen Skirt',
    brandName: 'Luma Shop',
    categoryId: 'skirts',
    categoryLabel: 'دامن',
    image: linenSkirtSvg,
    gallery: [linenSkirtSvg],
    hasVariants: true,
    bestSellerRank: 7,
    shortDescription:
      'دامن میدی فون با ردیف دکمه‌های صدفی در جلو، جیب مخفی کناری و پارچه لینن خنک.',
    fullDescription:
      'دامن مدل گندم با تن‌خور راسته-فون و دکمه‌های تزیینی چوبی و صدفی، انتخابی مینیمال برای استفاده روزمره در فصل‌های بهار و تابستان است.',
    variants: [
      {
        id: 'gandom-camel-m',
        label: 'کرم کاراملی · سایز M',
        colorName: 'کرم کاراملی',
        colorHex: '#D5B8A3',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز M (۳۸-۴۰)',
        price: 1080000,
        originalPrice: 1240000,
        stock: 8,
        image: linenSkirtSvg,
      },
      {
        id: 'gandom-taupe-l',
        label: 'نسکافه‌ای روشن · سایز L',
        colorName: 'نسکافه‌ای روشن',
        colorHex: '#A68772',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز L (۴۰-۴۲)',
        price: 1080000,
        stock: 5,
        image: linenSkirtSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'لینن نخی تنفس‌پذیر با شست نرم‌شده' },
      { label: 'قد دامن', value: 'حدود ۸۰ سانتی‌متر' },
      { label: 'جیب', value: 'دارای دو جیب کاربردی در درزهای کناری' },
    ],
    faqs: [],
  },
  {
    id: 'luma-cotton-lounge-shirt',
    title: 'پیراهن خواب نخی دکمه‌دار مدل آرامش',
    englishModel: 'Luma Aramesh Lounge Dress',
    brandName: 'Luma Shop',
    categoryId: 'sleepwear',
    categoryLabel: 'لباس خواب و راحتی',
    image: cottonPajamaSvg,
    gallery: [cottonPajamaSvg],
    hasVariants: false,
    isSpecialOffer: true,
    bestSellerRank: 8,
    shortDescription:
      'پیراهن خواب و خانگی گشاد از نخ پنبه خالص با یقه مردانه نرم و جیب سینه.',
    fullDescription:
      'پیراهن راحتی مدل آرامش برای ساعت‌های استراحت در منزل طراحی شده است؛ پارچه نخ پنبه خالص آن جریان هوا را عبور می‌دهد و روی پوست کاملاً سبک است.',
    variants: [
      {
        id: 'aramesh-sage-free',
        label: 'سبز مریم‌گلی · فری‌سایز (۳۶ تا ۴۲)',
        colorName: 'سبز مریم‌گلی',
        colorHex: '#8FA28C',
        optionGroupLabel: 'سایز',
        optionValue: 'فری‌سایز (۳۶ تا ۴۲)',
        price: 940000,
        originalPrice: 1120000,
        stock: 16,
        image: cottonPajamaSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: '۱۰۰٪ نخ پنبه سوپرملایم' },
      { label: 'فرم دوخت', value: 'آزاد (Oversized Comfort)' },
      { label: 'قد پیراهن', value: 'حدود ۹۵ سانتی‌متر' },
    ],
    faqs: [
      {
        question: 'فری‌سایز این مدل تا چه سایزی مناسب است؟',
        answer: 'قواره آزاد این مدل نمونه برای سایزهای ۳۶ تا ۴۲ به‌راحتی قابل استفاده است.',
      },
    ],
  },
  {
    id: 'luma-satin-scrunchie-duo',
    title: 'ست دوتایی کش‌مو اسکرانچی ساتن لوما',
    englishModel: 'Luma Satin Scrunchie Duo',
    brandName: 'Luma Shop',
    categoryId: 'accessories',
    categoryLabel: 'اکسسوری استایل',
    image: silkScrunchieSvg,
    gallery: [silkScrunchieSvg],
    hasVariants: false,
    bestSellerRank: 9,
    shortDescription:
      'بسته دو‌عددی کش‌مو از ساتن ابریشمی ضدگره و ضدشکستگی مو در رنگ‌های رز خاکی و شامپاینی.',
    fullDescription:
      'ست اسکرانچی لوما با دوخت مخفی و پارچه ساتن لطیف، بدون کشیدگی و ایجاد خط روی مو، هماهنگی جذابی با پیراهن‌ها و لباس‌های خواب مجموعه می‌سازد.',
    variants: [
      {
        id: 'scrunchie-duo-std',
        label: 'پک دو‌تایی رز خاکی و شامپاینی',
        colorName: 'رز و شامپاینی',
        colorHex: '#A35D58',
        optionGroupLabel: 'بسته‌بندی',
        optionValue: 'ست دو عددی استاندارد',
        price: 240000,
        originalPrice: 290000,
        stock: 30,
        image: silkScrunchieSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'ساتن براق لطیف با کش داخلی نرم' },
      { label: 'تعداد در بسته', value: '۲ عدد (رز خاکی + شامپاینی روشن)' },
      { label: 'کاربرد', value: 'محافظت از تار مو در استایل روزانه و خواب' },
    ],
    faqs: [],
  },
  {
    id: 'luma-minimal-slip-dress',
    title: 'پیراهن بلند ساتن بندتنظیم مدل ماهور',
    englishModel: 'Luma Mahoor Slip Dress',
    brandName: 'Luma Shop',
    categoryId: 'dresses',
    categoryLabel: 'پیراهن زنانه و دخترانه',
    image: satinDressImg,
    gallery: [satinDressImg],
    hasVariants: true,
    shortDescription:
      'پیراهن راسته-کلوش با برش ظریف و پارچه نرم، مناسب مهمانی‌های عصرانه و لایه‌پوشی با کت.',
    fullDescription:
      'مدل ماهور با سادگی و خطوط تمیز طراحی شده تا هم در مهمانی‌های صمیمی و هم در استایل‌های لایه‌ای با کاردیگان یا کت کوتاه بدرخشد.',
    variants: [
      {
        id: 'mahoor-rose-s',
        label: 'رز خاکی · سایز S',
        colorName: 'رز خاکی',
        colorHex: '#B67772',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز S (۳۶-۳۸)',
        price: 1590000,
        originalPrice: 1850000,
        stock: 6,
        image: satinDressImg,
      },
      {
        id: 'mahoor-taupe-m',
        label: 'بژ گرم · سایز M',
        colorName: 'بژ گرم',
        colorHex: '#B89E8C',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'سایز M (۳۸-۴۰)',
        price: 1590000,
        stock: 4,
        image: satinDressImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'کرپ ساتن نرم با ریزش طبیعی' },
      { label: 'تن‌خور', value: 'میدی ظریف و آزاد' },
      { label: 'نحوه نگهداری', value: 'اتوکشی با بخار ملایم از پشت کار' },
    ],
    faqs: [],
  },
];

export function getProductById(id: string | undefined): Product | undefined {
  if (!id) return undefined;
  return PRODUCTS.find((item) => item.id === id);
}
