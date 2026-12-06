export interface BrandPalette {
  primary: string;
  primaryHover: string;
  primarySoft: string;
  secondary: string;
  background: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  muted: string;
  border: string;
  dark: string;
  darkElevated: string;
}

export interface BrandConfig {
  id: string;
  persianName: string;
  latinName: string;
  domainTitle: string;
  slogan: string;
  description: string;
  previewNotice: string;
  logoUrl?: string;
  palette: BrandPalette;
  searchKeywords: string[];
}

export const BRAND: BrandConfig = {
  id: 'lumashop',
  persianName: 'لوما شاپ',
  latinName: 'Luma Shop',
  domainTitle: 'پوشاک زنانه و دخترانه',
  slogan: 'ظرافت، لطافت و استایل در کنار هم',
  description:
    'فروشگاه اینترنتی لوما شاپ ویژه بانوان و دختران خوش‌سلیقه برای انتخاب پیراهن، کراپ، دامن و لباس خواب‌های لطیف و شیک برای استفاده روزمره و منزل.',
  previewNotice: 'پیش‌نمایش طراحی؛ مدل‌ها، قیمت‌ها و موجودی نمایش‌شده صرفاً نمونه هستند.',
  logoUrl: `${import.meta.env.BASE_URL}assets/aistudio/541733737_17842357020572417_8109890391767616842_n_d45a29ea.jpg`,
  palette: {
    primary: '#9e5954',
    primaryHover: '#834541',
    primarySoft: 'rgba(158, 89, 84, 0.12)',
    secondary: '#7a423f',
    background: '#faf5f3',
    surface: '#ffffff',
    surfaceAlt: '#f4e9e6',
    text: '#3b2020',
    muted: '#7b5c5a',
    border: '#ebdad6',
    dark: '#6f3a37',
    darkElevated: '#854844',
  },
  searchKeywords: [
    'پیراهن میدی ساتن',
    'کراپ کبریتی',
    'دامن پلیسه حریر',
    'لباس خواب ساتن',
    'پیراهن گلدار نخی',
    'ست راحتی منزل',
  ],
};

export function getBrandStorageKey(key: string): string {
  return `${BRAND.id}_${key}`;
}

export function applyBrandCssVariables(palette: BrandPalette = BRAND.palette): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.style.setProperty('--brand-primary', palette.primary);
  root.style.setProperty('--brand-primary-hover', palette.primaryHover);
  root.style.setProperty('--brand-primary-soft', palette.primarySoft);
  root.style.setProperty('--brand-secondary', palette.secondary);
  root.style.setProperty('--brand-background', palette.background);
  root.style.setProperty('--brand-surface', palette.surface);
  root.style.setProperty('--brand-surface-alt', palette.surfaceAlt);
  root.style.setProperty('--brand-text', palette.text);
  root.style.setProperty('--brand-muted', palette.muted);
  root.style.setProperty('--brand-border', palette.border);
  root.style.setProperty('--brand-dark', palette.dark);
  root.style.setProperty('--brand-dark-elevated', palette.darkElevated);
}
