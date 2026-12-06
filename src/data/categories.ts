export type CategoryId =
  | 'all'
  | 'dresses'
  | 'crops'
  | 'skirts'
  | 'sleepwear'
  | 'accessories';

export interface CategoryItem {
  id: CategoryId;
  title: string;
  shortTitle: string;
  description: string;
}

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'all',
    title: 'همه مدل‌ها',
    shortTitle: 'همه',
    description: 'نمایش تمام پوشاک و اکسسوری‌های منتخب در فروشگاه لوما شاپ',
  },
  {
    id: 'dresses',
    title: 'پیراهن زنانه و دخترانه',
    shortTitle: 'پیراهن',
    description: 'پیراهن‌های میدی، چپ‌و‌راست و نخی لطیف برای استایل روزمره و مهمانی',
  },
  {
    id: 'crops',
    title: 'کراپ و تاپ',
    shortTitle: 'کراپ',
    description: 'کراپ‌تاپ‌های کبریتی، نخی و ساتن برای ست کردن با دامن و شلوار',
  },
  {
    id: 'skirts',
    title: 'دامن',
    shortTitle: 'دامن',
    description: 'دامن‌های پلیسه حریر و دکمه‌دار لینن با تن‌خور آزاد و ظریف',
  },
  {
    id: 'sleepwear',
    title: 'لباس خواب و راحتی',
    shortTitle: 'لباس خواب',
    description: 'ست‌های دو‌تکه ساتن و پیراهن‌های نخی نرم مخصوص استراحت در منزل',
  },
  {
    id: 'accessories',
    title: 'اکسسوری استایل',
    shortTitle: 'اکسسوری',
    description: 'اکسسوری‌های پارچه‌ای ظریف برای تکمیل استایل روزانه و خانگی',
  },
];
